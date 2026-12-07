import { app, BrowserWindow } from "electron";
import path from "path";
import { pathToFileURL } from "url";
import http from "http";

function waitForServer(url, retries = 30) {
  return new Promise((resolve, reject) => {
    const check = (left) => {
      http
        .get(url, (res) => {
          res.resume();
          resolve();
        })
        .on("error", () => {
          if (left <= 0) return reject(new Error("Server failed to start"));
          setTimeout(() => check(left - 1), 300);
        });
    };
    check(retries);
  });
}

async function createWindow() {
  // Store WhatsApp session in OS userData folder when packaged
  process.env.DATA_PATH =
    process.env.DATA_PATH || path.join(app.getPath("userData"), "wwebjs_auth");

  // Start the compiled Express + WhatsApp bot backend
  const backendEntry = pathToFileURL(
    path.join(import.meta.dirname, "../dist/index.js")
  ).href;
  await import(backendEntry);

  const port = process.env.PORT || 3000;
  await waitForServer(`http://localhost:${port}/api/status`);

  const mainWindow = new BrowserWindow({
    width: 780,
    height: 760,
    title: "Snoopy Bot",
    autoHideMenuBar: true,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
    },
  });

  mainWindow.loadURL(`http://localhost:${port}`);
}

app.whenReady().then(createWindow);

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});
