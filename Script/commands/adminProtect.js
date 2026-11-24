module.exports = {
  config: {
    name: "adminProtect",
    eventType: ["log:thread-admins"],
    version: "1.0.0",
    credits: "MR ISSMAIL",
    description: "Protect admins - if someone removes an admin, remove him"
  },

  run: async function ({ api, event, Users }) {
    const { threadID, logMessageData, author } = event;

    // غير إلا كان شي حد تحيد من الأدمن
    if (logMessageData.ADMIN_EVENT !== "remove_admin") return;

    const targetID = logMessageData.TARGET_ID; // اللي تحيد من أدمين
    const removerID = author; // اللي حيدو

    // 1. واش البوت أدمين؟ إلا ماكانش أدمين ما يقدر يدير والو
    try {
      const threadInfo = await api.getThreadInfo(threadID);
      const botID = api.getCurrentUserID();
      const botIsAdmin = threadInfo.adminIDs.some(e => e.id == botID);
      if (!botIsAdmin) return;

      // 2. إلا البوت هو اللي حيد، خليه
      if (removerID == botID) return;

      // 3. إلا اللي حيد هو مول البوت، خليه
      const botOwner = global.config.ADMINBOT[0]; // بدلها بالـ ID ديالك إلا بغيتي
      if (removerID == botOwner) return;

      // 4. رجع الأدمين اللي تحيد
      await api.changeAdminStatus(threadID, targetID, true);

      // 5. حيد اللي حيد الأدمين اللول
      await api.removeUserFromGroup(removerID, threadID);

      const removerName = await Users.getNameUser(removerID);
      const targetName = await Users.getNameUser(targetID);

      return api.sendMessage(
        `🛡️ 𝗔𝗗𝗠𝗜𝗡 𝗣𝗥𝗢𝗧𝗘𝗖𝗧 🛡️\n\n${removerName} حاول يحيد ${targetName} من الأدمن.\nتمت إزالته من الجروب وتم إرجاع الأدمن.`,
        threadID
      );

    } catch (e) {
      console.log("adminProtect error:", e);
    }
  }
};
