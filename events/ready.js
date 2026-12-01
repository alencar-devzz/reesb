const { ActivityType } = require("discord.js");

module.exports = {
  name: "clientReady",
  once: true,
  async execute(client) {
    console.log(`[BOT] Online como ${client.user.tag} em ${client.guilds.cache.size} servidor(es)`);
    const prefix = process.env.PREFIX || "n!";
    client.user.setPresence({
      status: "online",
      activities: [{ name: `Anti-Raid (teste) · ${prefix}painelps`, type: ActivityType.Custom }],
    });
  },
};
