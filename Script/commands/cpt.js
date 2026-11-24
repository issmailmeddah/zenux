module.exports.config = {
  name: "cpt",
  version: "5.2.0",
  hasPermssion: 0,
  credits: "乛 M𝆠፝֟R ཐི༏ཋྀ JU𝆠፝֟W𝆠፝֟ELꜛཐི༏ཋྀ࿐",
  description: "Reply when the bot prefix is sent by itself",
  commandCategory: "No command marks needed",
  usages: "Send the bot prefix",
  prefixOnly: true,
  cooldowns: 1
};

module.exports.run = function ({ api, event }) {
  return api.sendMessage(
    "⏤͟͞𝗕𝗢𝗧 𝗜𝗦𝗦𝗠𝗔𝗜𝗟 🐦🪽\n\n𝐇𝐞𝐥𝐥𝐨 𝐢𝐬𝐬𝐦𝐚𝐢𝐥 🙃🌸",
    event.threadID,
    event.messageID
  );
};
