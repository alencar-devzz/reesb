const { handleAntiLinkModal } = require("./antiLinkHandlers");

// Versão de teste: só os modais do Anti-link (listas de domínios, servidores parceiros e aviso).
async function handleModal(interaction) {
  if (interaction.customId.startsWith("ar:al:modal:")) return handleAntiLinkModal(interaction);
}

module.exports = { handleModal };
