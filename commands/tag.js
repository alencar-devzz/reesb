const { MessageFlags } = require("discord.js");
const { buildTagPanel } = require("../ui/tag");
const { TAG_ROLES } = require("../utils/tagRoles");
const { ALL_STAFF_ROLE_IDS, isStaffMember } = require("../utils/staffRoles");

module.exports = {
  name: "tag",
  description: "Envia o painel de tags: cada botão entrega um cargo.",
  usage: "tag",
  category: "Comunidade",
  staffOnly: true,

  async execute(message) {
    // Apenas os cargos da equipe podem usar o comando
    if (!isStaffMember(message.member)) {
      const warning = await message.channel
        .send("Você não tem permissão para usar esse comando.")
        .catch(() => null);

      setTimeout(() => {
        warning?.delete().catch(() => {});
        message.delete().catch(() => {});
      }, 5000);
      return;
    }

    message.delete().catch(() => {});

    if (TAG_ROLES.length === 0) {
      const warning = await message.channel
        .send("Nenhum cargo de tag configurado. Preencha \"tagRoles\" no config.json (veja config.example.json) e reinicie o bot.")
        .catch(() => null);
      setTimeout(() => warning?.delete().catch(() => {}), 10000);
      return;
    }

    await message.channel.send({
      components: buildTagPanel(),
      flags: MessageFlags.IsComponentsV2,
    });
  },
};
