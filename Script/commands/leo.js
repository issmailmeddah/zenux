module.exports = {
  config: {
    name: "leo",
    version: "1.0.0",
    hasPermssion: 1,
    credits: "MR ISSMAIL",
    description: "Spam a replied message until leo off",
    usePrefix: true,
    commandCategory: "fun",
    usages: "Reply: leo <count> <delay in seconds> | leo off",
    cooldowns: 2
  },

  run: async function ({ api, event, args }) {
    const { threadID, messageID, messageReply, senderID } = event;

    if (!global.leoSpam) global.leoSpam = new Map();

    // --- STOP SPAM ---
    if (args[0] && args[0].toLowerCase() === "off") {
      if (global.leoSpam.has(threadID)) {
        clearInterval(global.leoSpam.get(threadID).interval);
        global.leoSpam.delete(threadID);
        return api.sendMessage("𝐋𝐄𝐎 𝐒𝐏𝐀𝐌 𝐒𝐓𝐎𝐏𝐏𝐄𝐃 😵‍💫.", threadID, messageID);
      } else {
        return api.sendMessage("𝐍𝐎 𝐒𝐏𝐀𝐌 𝐈𝐒 𝐑𝐔𝐍𝐍𝐈𝐍𝐆 🙃.", threadID, messageID);
      }
    }

    // --- START SPAM ---
    if (!messageReply) return api.sendMessage("𝐑𝐄𝐏𝐋𝐘 𝐓𝐎 𝐀 𝐌𝐄𝐒𝐒𝐀𝐆𝐄 𝐖𝐈𝐓𝐇:\n𝐥𝐞𝐨 <𝐜𝐨𝐮𝐧𝐭> <𝐝𝐞𝐥𝐚𝐲>\n𝐄𝐗𝐀𝐌𝐏𝐋𝐄: 𝐥𝐞𝐨 𝟐𝟎𝟎 𝟐", threadID, messageID);

    const count = parseInt(args[0]) || 200;
    const delay = parseInt(args[1]) || 2;

    if (count > 200000) return api.sendMessage("𝐌𝐀𝐗 𝐂𝐎𝐔𝐍𝐓 𝐈𝐒 𝟐𝟎𝟎.", threadID, messageID);
    if (delay < 1) return api.sendMessage("𝐃𝐄𝐋𝐀𝐘 𝐌𝐔𝐒𝐓 𝐁𝐄 𝐀𝐓 𝐋𝐄𝐀𝐒𝐓 𝟏 𝐒𝐄𝐂𝐎𝐍𝐃.", threadID, messageID);

    if (global.leoSpam.has(threadID)) return api.sendMessage("𝐒𝐏𝐀𝐌 𝐈𝐒 𝐀𝐋𝐑𝐄𝐀𝐃𝐘 𝐑𝐔𝐍𝐍𝐈𝐍𝐆. 𝐓𝐘𝐏𝐄: 𝐥𝐞𝐨 𝐨𝐟𝐟 𝐓𝐎 𝐒𝐓𝐎𝐏 𝐈𝐓.", threadID, messageID);

    const textToSpam = messageReply.body;
    let sent = 0;

    api.sendMessage(`🚀 𝐋𝐄𝐎 𝐒𝐏𝐀𝐌 𝐒𝐓𝐀𝐑𝐓𝐄𝐃: ${count} 𝐓𝐈𝐌𝐄𝐒, 𝐄𝐕𝐄𝐑𝐘 ${delay} 𝐒𝐄𝐂𝐎𝐍𝐃𝐒\n𝐓𝐎 𝐒𝐓𝐎𝐏 𝐓𝐘𝐏𝐄: 𝐥𝐞𝐨 𝐨𝐟𝐟`, threadID, messageID);

    const interval = setInterval(() => {
      if (sent >= count) {
        clearInterval(interval);
        global.leoSpam.delete(threadID);
        return api.sendMessage("𝐋𝐄𝐎 𝐒𝐏𝐀𝐌 𝐅𝐈𝐍𝐈𝐒𝐇𝐄𝐃 💋.", threadID);
      }
      api.sendMessage(textToSpam, threadID);
      sent++;
    }, delay * 1000);

    global.leoSpam.set(threadID, { interval, senderID });
  }
};
