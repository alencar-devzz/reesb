const { MessageFlags, PermissionFlagsBits } = require("discord.js");
const { getAntiRaidConfig } = require("../utils/antiraid/store");
const { buildAntiRaidHome } = require("../ui/antiraid");

const V2 = MessageFlags.IsComponentsV2;

// Envia o painel compacto do Anti-Raid. O botão dele abre os painéis de configuração.
// Versão de teste: no lugar dos cargos fixos de staff do servidor principal, vale o mesmo critério
// dos próprios painéis: dono do servidor ou quem tem Administrador.
module.exports = {
  name: "painelps",
  async execute(message) {
    const { guild, member, channel } = message;

    const allowed = guild.ownerId === member.id || member.permissions.has(PermissionFlagsBits.Administrator);
    if (!allowed) {
      const sent = await channel
        .send({ content: `${message.author}, só o dono ou quem tem Administrador pode usar este comando.`, allowedMentions: { parse: [] } })
        .catch(() => null);
      setTimeout(() => sent?.delete().catch(() => {}), 8000);
      return;
    }

    const cfg = await getAntiRaidConfig(guild.id);
    await channel.send({
      components: buildAntiRaidHome(guild, cfg),
      flags: V2,
      allowedMentions: { parse: [] },
    });
  },
};
