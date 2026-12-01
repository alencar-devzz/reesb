const { handleAntiRaidButton } = require("./antiRaidHandlers");

// Versão de teste: só os botões do Anti-Raid (customId "ar:...").
async function handleButton(interaction) {
  if (interaction.customId.startsWith("ar:")) return handleAntiRaidButton(interaction);
}

module.exports = { handleButton };
