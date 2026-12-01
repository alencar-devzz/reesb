// Comandos por prefixo. Na versão de teste só existe o painelps.
module.exports = {
  name: "messageCreate",
  async execute(message) {
    if (message.author.bot || !message.guild) return;

    const prefix = process.env.PREFIX || "n!";
    if (!message.content.startsWith(prefix)) return;

    const args = message.content.slice(prefix.length).trim().split(/\s+/);
    const commandName = args.shift().toLowerCase();

    const command = message.client.commands.get(commandName);
    if (!command || typeof command.execute !== "function") return;

    message.delete().catch(() => {});

    try {
      await command.execute(message, args);
    } catch (err) {
      console.error(`[COMANDO] Erro ao executar "${commandName}":`, err);
      message.channel.send("Ocorreu um erro ao executar este comando.").catch(() => {});
    }
  },
};
