const { ActivityType, PermissionFlagsBits } = require("discord.js");
const { getAntiRaidConfig } = require("../utils/antiraid/store");

module.exports = {
  name: "clientReady",
  once: true,
  async execute(client) {
    console.log(`[BOT] Online como ${client.user.tag} em ${client.guilds.cache.size} servidor(es)`);

    // Diagnóstico: o anti-spam e o anti-link vêm DESLIGADOS por padrão e precisam das permissões certas.
    for (const guild of client.guilds.cache.values()) {
      try {
        const cfg = await getAntiRaidConfig(guild.id);
        const me = guild.members.me;
        const need = [
          ["ManageMessages", PermissionFlagsBits.ManageMessages],
          ["ModerateMembers", PermissionFlagsBits.ModerateMembers],
        ].filter(([, flag]) => !me?.permissions.has(flag)).map(([name]) => name);
        console.log(
          `[ANTIRAID] ${guild.name}: anti-spam ${cfg.spam.enabled ? "LIGADO" : "DESLIGADO"}, ` +
            `anti-link ${cfg.antiLink.enabled ? "LIGADO" : "DESLIGADO"}` +
            (need.length ? ` | FALTAM PERMISSÕES: ${need.join(", ")}` : "")
        );
      } catch (err) {
        console.error(`[ANTIRAID] Não consegui ler a configuração de ${guild.name}:`, err?.message ?? err);
      }
    }

    const prefix = process.env.PREFIX || "n!";
    client.user.setPresence({
      status: "online",
      activities: [{ name: `Anti-Raid (teste) · ${prefix}painelps`, type: ActivityType.Custom }],
    });
  },
};
