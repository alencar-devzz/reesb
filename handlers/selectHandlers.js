const { handleAntiRaidSelect } = require("./antiRaidHandlers");

// Versão de teste: só os menus do Anti-Raid (customId "ar:...").
async function handleSelect(interaction) {
  if (interaction.customId.startsWith("ar:")) return handleAntiRaidSelect(interaction);
}

module.exports = { handleSelect };
