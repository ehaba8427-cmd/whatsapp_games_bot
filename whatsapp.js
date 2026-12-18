
const { default: makeWASocket, useMultiFileAuthState, DisconnectReason } = require("@whiskeysockets/baileys");
const P = require("pino");
const { handleCommand } = require("./commands"); 

async function startBot() {
  const { state, saveCreds } = await useMultiFileAuthState("./auth_info");

  const sock = makeWASocket({
    auth: state,
    logger: P({ level: "silent" }),
    printQRInTerminal: true
  });

  sock.ev.on("creds.update", saveCreds);

  sock.ev.on("messages.upsert", async ({ messages }) => {
    for (const msg of messages) {
      if (!msg.message || msg.key.fromMe) continue;

      const id = msg.key.participant || msg.key.remoteJid;
      const name = msg.pushName || "عضو";
      const text = msg.message.conversation ||
        msg.message.extendedTextMessage?.text || "";

      if (!text.startsWith("!")) continue;

      const parts = text.trim().split(/\s+/);
      const command = parts.shift();

      const reply = handleCommand(id, name, command, parts);

      await sock.sendMessage(msg.key.remoteJid, {
        text: String(reply)
      });
    }
  });

  sock.ev.on("connection.update", ({ connection }) => {
    if (connection === "open") {
      console.log("Sheba Bot connected!");
    }
  });
}

startBot().catch(console.error);

