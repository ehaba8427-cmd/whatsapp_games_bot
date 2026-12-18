const {
  default: makeWASocket,
  useMultiFileAuthState,
  DisconnectReason
} = require("@whiskeysockets/baileys");

const P = require("pino");
const qrcode = require("qrcode-terminal");
const http = require("http");
const { handleCommand } = require("./commands");

// سيرفر بسيط عشان Render يقدر يشغّل Web Service
const server = http.createServer((req, res) => {
  res.writeHead(200);
  res.end("Sheba Bot is running");
});

server.listen(process.env.PORT || 3000);

async function startBot() {
  const { state, saveCreds } =
    await useMultiFileAuthState("./auth_info");

  const sock = makeWASocket({
    auth: state,
    logger: P({ level: "silent" })
  });

  sock.ev.on("creds.update", saveCreds);

  sock.ev.on("connection.update", ({ connection, lastDisconnect, qr }) => {
    if (qr) {
      console.log("امسح رمز QR من واتساب:");
      qrcode.generate(qr, { small: true });
    }

    if (connection === "open") {
      console.log("Sheba Bot connected!");
    }

    if (connection === "close") {
      const statusCode =
        lastDisconnect?.error?.output?.statusCode;

      if (statusCode !== DisconnectReason.loggedOut) {
        console.log("إعادة محاولة الاتصال...");
        setTimeout(startBot, 5000);
      } else {
        console.log("تم تسجيل الخروج. يلزم ربط واتساب من جديد.");
      }
    }
  });

  sock.ev.on("messages.upsert", async ({ messages }) => {
    for (const msg of messages) {
      try {
        if (!msg.message || msg.key.fromMe) continue;

        const id = msg.key.participant || msg.key.remoteJid;
        const name = msg.pushName || "عضو";

        const messageText =
          msg.message.conversation ||
          msg.message.extendedTextMessage?.text ||
          "";

        if (!messageText.startsWith("!")) continue;

        const parts = messageText.trim().split(/\s+/);
        const command = parts.shift();

        const reply = handleCommand(id, name, command, parts);

        await sock.sendMessage(msg.key.remoteJid, {
          text: String(reply)
        });
      } catch (error) {
        console.error("خطأ في معالجة الرسالة:", error);
      }
    }
  });
}

startBot().catch(console.error);
