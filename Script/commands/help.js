const fs = require("fs-extra");
const axios = require("axios");

module.exports.config = {
  name: "help",
  version: "6.1.0",
  hasPermssion: 0,
  credits: "乛 MR ཐི༏ཋྀ JU𝆠፝֟W𝆠፝֟ELꜛཐི༏ཋྀ࿐",
  description: "All commands in one serial list + command info",
  commandCategory: "system",
  usages: "[command name]",
  cooldowns: 5
};

// ── Mono Font ──
function toMono(text) {
  return Array.from(String(text)).map(c => {
    const code = c.codePointAt(0);

    if (code >= 65 && code <= 90)
      return String.fromCodePoint(0x1D670 + code - 65);

    if (code >= 97 && code <= 122)
      return String.fromCodePoint(0x1D68A + code - 97);

    if (code >= 48 && code <= 57)
      return String.fromCodePoint(0x1D7F6 + code - 48);

    return c;
  }).join("");
}

// ── User Cooldown ──
const USER_COOLDOWN = 5 * 60 * 1000;
const userCooldowns = new Map();

// ── Send Message ──
// No auto-delete
function sendMessage(api, msg, threadID, replyID) {
  return api.sendMessage(
    msg,
    threadID,
    null,
    replyID
  );
}

// ── Read config.json ──
function readConfig() {
  try {
    const configPath = __dirname + "/../../config.json";

    if (fs.existsSync(configPath)) {
      return JSON.parse(
        fs.readFileSync(configPath, "utf-8")
      );
    }
  } catch (e) {}

  return {};
}

// ── Get Prefix ──
function getPrefix() {
  const cfgJson = readConfig();

  return (
    cfgJson.PREFIX ||
    global.config?.PREFIX ||
    "!"
  );
}

// ── Command Information ──
async function sendCommandInfo(api, event, commandName) {
  const { threadID, messageID } = event;
  const { commands } = global.client;
  const prefix = getPrefix();

  const cmd = commands.get(
    commandName.toLowerCase()
  );

  if (!cmd) {
    return sendMessage(
      api,

      `╔════════════════╗
║  ❌ ${toMono("NOT FOUND")} ❌  ║
╚════════════════╝

「 ${commandName} 」 ${toMono("command not found")}!

📌 ${toMono("All commands")}: ${prefix}help`,

      threadID,
      messageID
    );
  }

  const cfg = cmd.config || {};
  const cfgJson = readConfig();

  const botName =
    cfgJson.BOTNAME ||
    "MR ISSMAIL BOT";

  const ownerName =
    cfgJson.OWNER_NAME ||
    "MR ISSMAIL";

  const permMap = {
    0: "👤 " + toMono("All User"),
    1: "🛡️ " + toMono("Group Admin"),
    2: "👑 " + toMono("Bot Admin"),
    3: "🔱 " + toMono("Owner")
  };

  const perm =
    permMap[cfg.hasPermssion] ||
    permMap[0];

  const infoText =
`╔════════════════╗
║  ✨ ${toMono("COMMAND INFO")} ✨
╠════════════════╣
║ 🔖 ${toMono("Name")} ⇢ ${toMono(cfg.name || commandName)}
║ 📄 ${toMono("Usage")} ⇢ ${toMono(cfg.usages || "No usage")}
║ 📜 ${toMono("Desc")} ⇢ ${toMono(cfg.description || "No description")}
║ 🔑 ${toMono("Perm")} ⇢ ${perm}
║ 👨‍💻 ${toMono("Credit")} ⇢ ${cfg.credits || "Unknown"}
║ 📂 ${toMono("Category")} ⇢ ${toMono(cfg.commandCategory || "system")}
║ ⏳ ${toMono("Cooldown")} ⇢ ${toMono(cfg.cooldowns || 0)}s
╠════════════════╣
║ ⚙ ${toMono("Prefix")} ⇢ ${toMono(prefix)}
║ 🤖 ${toMono("Bot")} ⇢ ${botName}
║ 👑 ${toMono("Owner")} ⇢ ${ownerName}
╚════════════════╝`;

  return sendMessage(
    api,
    infoText,
    threadID,
    messageID
  );
}

// ── Main Help ──
async function sendHelp(api, event, args) {

  // .help commandName
  if (args && args.length > 0) {
    return sendCommandInfo(
      api,
      event,
      args[0].trim()
    );
  }

  const { commands } = global.client;
  const { threadID, messageID } = event;

  // Get all commands
  const allCmds = [
    ...new Set(
      [...commands.keys()]
        .map(n => String(n || "").trim())
        .filter(Boolean)
    )
  ].sort((a, b) =>
    a.localeCompare(b)
  );

  // Command list
  const commandList = allCmds
    .map(cmd => `- ${cmd}`)
    .join("\n");

  // Final help text
  const finalText =
`MR ISSMAIL BOT COMMAND LIST
━━━━━━━━━━━━━━━━━━━━━━━━

${commandList}

━━━━━━━━━━━━━━━━━━━━━━━━
Total: ${allCmds.length} Commands`;

  // Image
  const cacheDir =
    __dirname + "/cache";

  const imgPath =
    cacheDir + "/helpallbg.jpg";

  const bg =
    "https://i.postimg.cc/mgptPHNB/1794584424151.jpg";

  try {

    fs.ensureDirSync(cacheDir);

    const res = await axios({
      url: encodeURI(bg),
      method: "GET",
      responseType: "stream",
      headers: {
        "User-Agent": "Mozilla/5.0"
      }
    });

    const writer =
      fs.createWriteStream(imgPath);

    res.data.pipe(writer);

    writer.on("finish", () => {

      api.sendMessage(
        {
          body: finalText,
          attachment:
            fs.createReadStream(imgPath)
        },

        threadID,

        (err, info) => {

          // Delete only the temporary
          // image file from server.
          // The Messenger message itself
          // is NOT deleted.

          try {
            fs.unlinkSync(imgPath);
          } catch (e) {}

          if (err) {
            console.error(
              "Help send error:",
              err
            );
          }
        },

        messageID
      );

    });

    writer.on("error", () => {

      sendMessage(
        api,
        finalText,
        threadID,
        messageID
      );

    });

  } catch (error) {

    console.error(
      "Help image error:",
      error
    );

    // If image fails,
    // send the text normally.
    sendMessage(
      api,
      finalText,
      threadID,
      messageID
    );
  }
}

// ── Run ──
module.exports.run = async function ({
  api,
  event,
  args
}) {

  const {
    threadID,
    messageID,
    senderID
  } = event;

  const now = Date.now();

  const last =
    userCooldowns.get(senderID);

  // 5 minute cooldown
  if (
    last &&
    now - last < USER_COOLDOWN
  ) {

    const remain = Math.ceil(
      (
        USER_COOLDOWN -
        (now - last)
      ) / 1000
    );

    const min =
      Math.floor(remain / 60);

    const sec =
      remain % 60;

    return sendMessage(
      api,

      `⏳ ${toMono("Cooldown")}!

${toMono("You already used the help command.")}

${toMono("Please wait")}: ${min} ${toMono("minutes")} ${sec} ${toMono("seconds")}`,

      threadID,
      messageID
    );
  }

  userCooldowns.set(
    senderID,
    now
  );

  return sendHelp(
    api,
    event,
    args
  );
};

ملاحظة مهمة: "fs.unlinkSync(imgPath)" باقي فالكود، ولكن هادي غير كتحيد الصورة المؤقتة من سيرفر البوت من بعد ما تتبعت، وما كتحدفش رسالة "help" من Messenger. الرسالة والصورة اللي وصلات للقروب غادي يبقاو.
