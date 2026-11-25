const fs = require("fs-extra");
const axios = require("axios");

module.exports.config = {
  name: "owner",
  version: "1.0.0",
  hasPermssion: 0,
  credits: "BASSIT",
  description: "Show owner profile",
  commandCategory: "info",
  usages: "",
  cooldowns: 5
};

module.exports.run = async function ({ api, event }) {
  const { threadID, messageID } = event;

  const imageURL =
    "https://i.postimg.cc/G2rPzsfN/file-000000007e3c81f596e39a74c2b7e01f.jpg";

  const message =
`▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔

👑 **OWNER PROFILE** 👑

☢️ **Name:** Ismail 🍒
☢️ **Surname:** Meddah 🪽
☢️ **Nickname:** Bassit 🥝
☢️ **Age:** 15+ 🐤
☢️ **Relationship Status:** In Love 🩷
☢️ **Country:** Morocco 🇲🇦
☢️ **Hobby:** Programming 👨‍💻
☢️ **Contact:** +63 975 292 3454 🟢

▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔`;

  const cacheDir = __dirname + "/cache";
  const imagePath = cacheDir + "/owner.jpg";

  try {
    await fs.ensureDir(cacheDir);

    const response = await axios({
      url: imageURL,
      method: "GET",
      responseType: "stream",
      headers: {
        "User-Agent": "Mozilla/5.0"
      }
    });

    const writer = fs.createWriteStream(imagePath);

    response.data.pipe(writer);

    writer.on("finish", () => {
      api.sendMessage(
        {
          body: message,
          attachment: fs.createReadStream(imagePath)
        },
        threadID,
        (err) => {
          try {
            fs.unlinkSync(imagePath);
          } catch (e) {}

          if (err) {
            console.error("Owner command error:", err);
          }
        },
        messageID
      );
    });

    writer.on("error", (err) => {
      console.error("Image download error:", err);

      api.sendMessage(
        message,
        threadID,
        null,
        messageID
      );
    });

  } catch (error) {
    console.error("Owner image error:", error);

    api.sendMessage(
      message,
      threadID,
      null,
      messageID
    );
  }
};

