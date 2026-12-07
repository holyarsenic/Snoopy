import express from "express";
import "dotenv/config";
import path from "path";
import pkg, { type Chat, type Message } from "whatsapp-web.js";
import qrcode from "qrcode-terminal";
import QRCode from "qrcode";
import { generateAIResponse } from "./services/ai.service.js";

const { Client, LocalAuth } = pkg;
const app = express();
const port = process.env.PORT || 3000;

// Toggle state for auto-reply
let isBotEnabled = true;
let botStatus: "starting" | "qr" | "ready" | "disconnected" = "starting";
let qrDataUrl: string | null = null;

// Load allowed phone numbers
const allowedNumbers = (process.env.ALLOWED_PHONE_NUMBERS || "").split(",").map((n) => n.trim()).filter(Boolean);

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const pendingReplies = new Map<
  string,
  {
    texts: string[];
    timer: NodeJS.Timeout;
    lastMsg: Message;
    chat: Chat;
  }
>();

// Serve UI & ON/OFF Control
app.use(express.static(path.resolve(import.meta.dirname, "../public")));

app.get("/api/status", (_req, res) => {
  res.json({ isBotEnabled, botStatus, qrDataUrl });
});

app.get("/on", (_req, res) => {
  isBotEnabled = true;
  console.log("Bot auto-reply turned ON");
  res.send("Bot auto-reply is now ON");
});

app.get("/off", (_req, res) => {
  isBotEnabled = false;
  console.log("Bot auto-reply turned OFF");
  res.send("Bot auto-reply is now OFF");
});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});

// WhatsApp Web Client

const client = new Client({
  authStrategy: new LocalAuth({
    dataPath: process.env.DATA_PATH || ".wwebjs_auth",
  }),
  puppeteer: {
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-dev-shm-usage"],
  },
});

client.on("qr", async (qr) => {
  botStatus = "qr";
  qrDataUrl = await QRCode.toDataURL(qr);
  console.log("\nScan this QR code in WhatsApp (Settings > Linked Devices):\n");
  qrcode.generate(qr, { small: true });
});

client.on("ready", () => {
  botStatus = "ready";
  qrDataUrl = null;
  console.log("\nPersonal AI Bot is ONLINE!");
  console.log(`Allowed numbers: ${allowedNumbers.join(", ") || "All"}\n`);
});

client.on("message_create", async (msg) => {
  try {
    // Allow your own messages only if they start with "Snoopy " (prevents infinite loop)
    const selfPrefix = "Snoopy ";
    const isSelfTest = msg.fromMe && msg.body.startsWith(selfPrefix);
    if (!isBotEnabled || !msg.body || (msg.fromMe && !isSelfTest)) return;

    const chat = await msg.getChat();
    if (chat.isGroup) return;

    let sender = msg.from.replace("@c.us", "");

    if (msg.from.endsWith("@lid")) {
      const [resolved] = await client.getContactLidAndPhone([msg.from]);
      if (resolved?.pn) {
        sender = resolved.pn.replace("@c.us", "");
      } else {
        const contact = await msg.getContact();
        sender = contact.number || msg.from;
      }
    }

    // Only reply to whitelisted numbers (self-test messages are always allowed)
    if (!isSelfTest && allowedNumbers.length > 0 && !allowedNumbers.includes(sender)) {
      console.log(`Ignored message from: ${sender}`);
      return;
    }

    const userText = isSelfTest ? msg.body.slice(selfPrefix.length).trim() : msg.body;
    if (!userText) return;

    console.log(`[${sender}] queued: "${userText}"`);

    const existing = pendingReplies.get(sender);
    if (existing) {
      clearTimeout(existing.timer);
      existing.texts.push(userText);
      existing.lastMsg = msg;
      existing.chat = chat;
    } else {
      pendingReplies.set(sender, {
        texts: [userText],
        lastMsg: msg,
        chat,
        timer: setTimeout(() => {}, 0),
      });
    }

    const entry = pendingReplies.get(sender)!;
    entry.timer = setTimeout(async () => {
      pendingReplies.delete(sender);
      try {
        const combinedText = entry.texts.join("\n");
        console.log(`[${sender}] processing batch:\n${combinedText}`);

        await entry.chat.sendStateTyping();
        await sleep(2000);

        const reply = await generateAIResponse(sender, combinedText);
        await entry.lastMsg.reply(reply);

        console.log(`[Replied to ${sender}]: "${reply}"`);
      } catch (err) {
        console.error("Failed to send batched reply:", err);
      }
    }, 4000);
  } catch (error) {
    console.error("Failed to handle message:", error);
  }
});

client.on("auth_failure", (msg) => {
  botStatus = "disconnected";
  console.error("WhatsApp auth failed:", msg);
});

client.on("disconnected", (reason) => {
  botStatus = "disconnected";
  console.warn("WhatsApp disconnected:", reason);
  client.initialize();
});

process.on("SIGINT", async () => {
  await client.destroy();
  process.exit(0);
});

process.on("SIGTERM", async () => {
  await client.destroy();
  process.exit(0);
});

client.initialize();
