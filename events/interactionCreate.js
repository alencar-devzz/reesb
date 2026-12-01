const { MessageFlags } = require("discord.js");
const { handleButton } = require("../handlers/buttonHandlers");
const { handleSelect } = require("../handlers/selectHandlers");
const { handleModal } = require("../handlers/modalHandlers");
const { runProtected, opensModal } = require("../utils/safeInteraction");

module.exports = {
  name: "interactionCreate",
  async execute(interaction) {
    try {
      // Os botões confirmam logo no clique e avisam se algo falhar.
      // Botões que abrem modal ficam de fora (o Discord só aceita o modal como 1ª resposta).
      if (interaction.isButton()) {
        if (opensModal(interaction.customId)) return await handleButton(interaction);
        return await runProtected(interaction, handleButton);
      }

      if (
        interaction.isStringSelectMenu() ||
        interaction.isChannelSelectMenu() ||
        interaction.isRoleSelectMenu() ||
        interaction.isUserSelectMenu()
      ) {
        return await handleSelect(interaction);
      }

      if (interaction.isModalSubmit()) return await handleModal(interaction);
    } catch (err) {
      console.error("[INTERACTION] Erro:", err);
      const payload = { content: "Ocorreu um erro ao processar essa ação.", flags: MessageFlags.Ephemeral };
      if (interaction.replied || interaction.deferred) interaction.followUp(payload).catch(() => {});
      else interaction.reply(payload).catch(() => {});
    }
  },
};
