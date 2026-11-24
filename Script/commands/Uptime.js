module.exports = {
  config: {
    name: "uptime",
    aliases: ["up", "upt"],
    version: "1.1",
    author: "Bassit",
    countDown: 3,
    role: 0,
    shortDescription: { en: "Bot uptime" },
    description: { en: "Show bot uptime" },
    category: "info",
    guide: { en: "{pn}" }
  },

  onStart: async function ({ message }) {
    const uptime = process.uptime();

    const D = Math.floor(uptime / 86400);
    const H = Math.floor((uptime % 86400) / 3600);
    const M = Math.floor((uptime % 3600) / 60);
    const S = Math.floor(uptime % 60);

    return message.reply(`〔 ${D} 𝐃 ${H} 𝐇 ${M} 𝐌 ${S} 𝐒 〕`);
  }
};
