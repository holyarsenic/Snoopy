
<div align="center">

<pre>
███████╗███╗   ██╗ ██████╗  ██████╗ ██████╗ ██╗   ██╗
██╔════╝████╗  ██║██╔═══██╗██╔═══██╗██╔══██╗╚██╗ ██╔╝
███████╗██╔██╗ ██║██║   ██║██║   ██║██████╔╝ ╚████╔╝
╚════██║██║╚██╗██║██║   ██║██║   ██║██╔═══╝   ╚██╔╝
███████║██║ ╚████║╚██████╔╝╚██████╔╝██║        ██║
╚══════╝╚═╝  ╚═══╝ ╚═════╝  ╚═════╝ ╚═╝        ╚═╝
</pre>

<sub>✦ PERSONAL MESSAGING SYSTEM // EST. 2026 ✦</sub>

<br/>

<img src="https://readme-typing-svg.demolab.com?font=Space+Mono&size=18&pause=1000&color=FF69B4&center=true&vCenter=true&width=435&lines=YOU%27VE+GOT+A+MESSAGE!;LESS+TYPING.+MORE+LIVING.;YOUR+DIGITAL+ALTER+EGO." alt="Snoopy" />

<br/>

![Status](https://img.shields.io/badge/STATUS-IN_DEVELOPMENT-ff69b4?style=for-the-badge)
![Version](https://img.shields.io/badge/VERSION-1.0.0-c4a7e7?style=for-the-badge)
![License](https://img.shields.io/badge/LICENSE-MIT-ffffff?style=for-the-badge)

![Stars](https://img.shields.io/github/stars/holyarsenic/Snoopy?style=flat-square&color=ff69b4)
![Forks](https://img.shields.io/github/forks/holyarsenic/Snoopy?style=flat-square&color=c4a7e7)
![Issues](https://img.shields.io/github/issues/holyarsenic/Snoopy?style=flat-square&color=ff69b4)

<br/>

**`[ YOUR SOCIAL LIFE, NOW ON AUTOPILOT. ]`**

[ABOUT](#01--about) ·
[FEATURES](#02--features) ·
[INSTALLATION](#05--installation) ·
[CONTRIBUTE](#09--contributing)

</div>

---

## 01 // ABOUT

> incoming message...  
> snoopy.exe has entered the chat.

**Snoopy** is a personal AI-powered messaging assistant that
handles WhatsApp conversations on your behalf.

Built for the always-online generation, Snoopy combines
context-aware AI, customizable personalities, and automated
messaging to make digital conversations feel more natural.

No robotic replies. No generic chatbot energy.

Just your digital alter ego.

---

## 02 // FEATURES

| MODULE | DESCRIPTION |
| :--- | :--- |
| `SMART_REPLY` | AI-generated responses based on incoming messages. |
| `CONTEXT_MEMORY` | Maintains separate conversation history for each contact. |
| `PERSONA_ENGINE` | Customizable personality and texting style. |
| `MESSAGE_BATCH` | Combines consecutive messages before responding. |
| `HUMAN_MODE` | Simulates typing activity and response delays. |
| `ACCESS_CONTROL` | Restricts replies to selected phone numbers. |
| `SESSION_SAVE` | Persists WhatsApp authentication locally. |
| `QR_CONNECT` | Links an existing WhatsApp account using a QR code. |
| `BOT_SWITCH` | Enables or disables automatic replies through HTTP endpoints. |
| `PRIVATE_CHAT` | Ignores group conversations. |

---

## 03 // SYSTEM ARCHITECTURE

```mermaid
flowchart TD
    A[Incoming WhatsApp Message] --> B[Message Filter]
    B --> C{Bot Enabled and Sender Allowed?}
    C -->|No| D[Ignore Message]
    C -->|Yes| E[Message Queue]
    E --> F[4 Second Debounce]
    F --> G[Conversation History]
    G --> H[Persona Engine]
    H --> I[Groq API]
    I --> J[GPT-OSS 120B]
    J --> K[Generated Reply]
    K --> L[WhatsApp Response]

    style A fill:#ff69b4,color:#000
    style J fill:#c4a7e7,color:#000
    style L fill:#ff69b4,color:#000
```

Snoopy waits for a four-second gap between incoming
messages, combines them, displays typing activity,
and generates a contextual response.

---

## 04 // TECH STACK

<div align="center">

![TypeScript](https://img.shields.io/badge/TypeScript-000000?style=for-the-badge&logo=typescript&logoColor=3178C6)
![Node.js](https://img.shields.io/badge/Node.js-000000?style=for-the-badge&logo=nodedotjs&logoColor=5FA04E)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)
![WhatsApp](https://img.shields.io/badge/WhatsApp_Web.js-000000?style=for-the-badge&logo=whatsapp&logoColor=25D366)
![Groq](https://img.shields.io/badge/Groq-000000?style=for-the-badge&logoColor=F55036)
![OpenAI](https://img.shields.io/badge/OpenAI_SDK-000000?style=for-the-badge&logo=openai&logoColor=white)
![Puppeteer](https://img.shields.io/badge/Puppeteer-000000?style=for-the-badge&logo=puppeteer&logoColor=40B5A4)
![pnpm](https://img.shields.io/badge/pnpm-000000?style=for-the-badge&logo=pnpm&logoColor=F69220)

</div>

| COMPONENT | TECHNOLOGY |
| :--- | :--- |
| Runtime | Node.js |
| Language | TypeScript |
| HTTP Server | Express.js |
| Messaging | whatsapp-web.js |
| AI Provider | Groq |
| AI Model | GPT-OSS 120B |
| AI Client | OpenAI SDK |
| Authentication | WhatsApp LocalAuth |
| Package Manager | pnpm |

---

## 05 // INSTALLATION

> initializing snoopy.exe...

### `01` — Prerequisites

- Node.js
- pnpm
- An active WhatsApp account
- A [Groq API key](https://console.groq.com/keys)

### `02` — Clone the repository

```bash
git clone https://github.com/holyarsenic/Snoopy.git
cd Snoopy
```

### `03` — Install dependencies

```bash
pnpm install
```

### `04` — Configure environment variables

Create a `.env` file in the root directory.

```env
Snoopy_Bot=your_groq_api_key
PORT=3000
ALLOWED_PHONE_NUMBERS=919876543210
DATA_PATH=.wwebjs_auth
```

| VARIABLE | PURPOSE |
| :--- | :--- |
| `Snoopy_Bot` | Groq API authentication key. |
| `PORT` | HTTP server port. Defaults to `3000`. |
| `ALLOWED_PHONE_NUMBERS` | Comma-separated list of permitted phone numbers, including country codes. |
| `DATA_PATH` | Directory for persistent WhatsApp authentication. |

> [!IMPORTANT]
> Leaving `ALLOWED_PHONE_NUMBERS` empty allows Snoopy
> to respond to all eligible private conversations.
> Use an allowlist when testing.

### `05` — Launch Snoopy

```bash
pnpm dev
```

Alternatively:

```bash
pnpm start
```

To compile TypeScript:

```bash
pnpm build
```

### `06` — Link your WhatsApp account

1. Open WhatsApp on your phone.
2. Navigate to **Linked Devices**.
3. Select **Link a Device**.
4. Scan the QR code displayed in your terminal.
5. Wait for Snoopy to initialize.

```text
╔══════════════════════════════════╗
║       SNOOPY // SYSTEM LOG       ║
╠══════════════════════════════════╣
║  [ OK ] SERVER INITIALIZED       ║
║  [ OK ] WHATSAPP CONNECTED       ║
║  [ OK ] PERSONA LOADED           ║
║  [ OK ] SYSTEM ONLINE            ║
╚══════════════════════════════════╝
```

<sub>Illustrative startup sequence.</sub>

---

## 06 // CONTROL PANEL

Snoopy includes a lightweight HTTP interface for controlling
automatic replies.

| METHOD | ENDPOINT | ACTION |
| :--- | :--- | :--- |
| `GET` | `/` | Check current bot status. |
| `GET` | `/on` | Enable automatic replies. |
| `GET` | `/off` | Disable automatic replies. |

```bash
# Check status
curl http://localhost:3000/

# Enable Snoopy
curl http://localhost:3000/on

# Disable Snoopy
curl http://localhost:3000/off
```

### Self-testing

Send a message from your linked account beginning with:

```text
Snoopy hey, what's up?
```

The `Snoopy ` prefix allows your own outgoing messages
to enter the AI response pipeline for testing.

---

## 07 // PERSONALITY ENGINE

> why sound like a machine when you can sound like yourself?

Snoopy's personality is defined inside:

```text
src/config/persona.ts
```

Modify the `MY_PERSONA` configuration to customize:

- Texting style
- Vocabulary
- Humor and sarcasm
- Response length
- Conversational tone
- Personality traits

Conversation history is maintained separately for each sender
and stored in memory during runtime.

---

## 08 // FILE DIRECTORY

```text
Snoopy/
│
├── src/
│   ├── config/
│   │   └── persona.ts
│   ├── services/
│   │   └── ai.service.ts
│   └── index.ts
│
├── .env.example
├── .gitignore
├── nodemon.json
├── package.json
├── pnpm-lock.yaml
├── pnpm-workspace.yaml
├── tsconfig.json
├── LICENSE
└── README.md
```

---

## 09 // CONTRIBUTING

<div align="center">

`[ OPEN SOURCE IS THE INTERNET'S LOVE LANGUAGE. ]`

</div>

Contributions, suggestions, bug reports, and new ideas
are welcome.

```bash
# Fork and clone the repository

# Create a feature branch
git checkout -b feature/your-feature

# Commit your changes
git commit -m "feat: add your feature"

# Push your branch
git push origin feature/your-feature
```

Open a pull request describing your changes.

[Report a Bug](https://github.com/holyarsenic/Snoopy/issues) ·
[Request a Feature](https://github.com/holyarsenic/Snoopy/issues) ·
[Open a Pull Request](https://github.com/holyarsenic/Snoopy/pulls)

---

## 10 // FUTURE TRANSMISSIONS

> upcoming ideas // not yet implemented

- [ ] Desktop application
- [ ] Web-based control dashboard
- [ ] Multiple AI providers
- [ ] Persistent conversation memory
- [ ] Contact-specific personalities
- [ ] Voice message support
- [ ] Additional messaging platforms
- [ ] Advanced privacy controls

---

## 11 // PRIVACY & DISCLAIMER

Snoopy is an independent experimental project and is not
affiliated with WhatsApp, Meta, or Groq.

- Uses an unofficial WhatsApp Web integration.
- Automated messaging may be subject to WhatsApp's terms.
- Message content is transmitted to Groq for AI processing.
- Conversation history is stored in runtime memory.
- WhatsApp authentication data is stored locally.
- Message content may appear in terminal logs.
- Never commit API keys or authentication session files.
- HTTP control endpoints are currently unauthenticated.
  Do not expose them publicly without additional security.
- Use responsibly and inform contacts when appropriate.

---

## 12 // LICENSE

Distributed under the [MIT License](LICENSE).

Free to use, modify, and contribute to under its terms.

---

<div align="center">

### ✦ BUILT FOR THE INTERNET GENERATION ✦

<sub>DESIGNED & DEVELOPED BY</sub>

**[HOLYARSENIC](https://github.com/holyarsenic)**

[![GitHub](https://img.shields.io/badge/GITHUB-000000?style=for-the-badge&logo=github&logoColor=white)](https://github.com/holyarsenic)
[![Portfolio](https://img.shields.io/badge/PORTFOLIO-ff69b4?style=for-the-badge&logo=firefoxbrowser&logoColor=black)](https://holyarsenic.my.id)

<br/>

If Snoopy made your life a little easier, leave a ★.

<br/>

```text
┌────────────────────────────────────┐
│ CONNECTION STATUS : ONLINE         │
│ TRANSMISSION      : COMPLETE       │
│ SEE YOU IN CYBERSPACE...           │
└────────────────────────────────────┘
```

<sub>SNOOPY © 2026 // THE INTERNET NEVER SLEEPS.</sub>

</div>
