require("dotenv").config();
const fs = require("node:fs");
const path = require("node:path");
const { Client, GatewayIntentBits, Partials, Collection } = require("discord.js");
const mongoose = require("mongoose");
const { connectDatabase } = require("./database/connect");
const { startKeepAliveServer, stopKeepAliveServer } = require("./keepAlive");

// Um erro solto não pode derrubar o processo.
process.on("unhandledRejection", (reason) => {
  console.error("[PROCESSO] Promessa rejeitada sem tratamento:", reason);
});
process.on("uncaughtException", (err) => {
  console.error("[PROCESSO] Exceção não capturada:", err);
});

// Intents do Anti-Raid:
//  - GuildMembers (privilegiada): entrada em massa, anti-bot, anti-alt e cargos protegidos
//  - MessageContent (privilegiada): anti-spam e anti-link leem o texto das mensagens
//  - GuildModeration: registro de auditoria em tempo real (núcleo, permissões, mov call, visual...)
const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.GuildModeration,
    GatewayIntentBits.MessageContent,
  ],
  partials: [Partials.Message, Partials.Channel, Partials.GuildMember, Partials.User],
  allowedMentions: { parse: [], repliedUser: false },
});

client.commands = new Collection();

for (const file of fs.readdirSync(path.join(__dirname, "commands")).filter((f) => f.endsWith(".js"))) {
  const command = require(path.join(__dirname, "commands", file));
  client.commands.set(command.name, command);
  for (const alias of command.aliases ?? []) client.commands.set(alias, command);
}

// Um arquivo de evento pode exportar um evento ou uma lista de eventos.
for (const file of fs.readdirSync(path.join(__dirname, "events")).filter((f) => f.endsWith(".js"))) {
  const exported = require(path.join(__dirname, "events", file));
  for (const event of Array.isArray(exported) ? exported : [exported]) {
    if (event.once) client.once(event.name, (...args) => event.execute(...args));
    else client.on(event.name, (...args) => event.execute(...args));
  }
}

startKeepAliveServer(client);

client.on("error", (err) => console.error("[DISCORD] Erro:", err));
client.on("shardError", (err) => console.error("[DISCORD] Erro no gateway:", err));

let shuttingDown = false;
async function shutdown(signal) {
  if (shuttingDown) return;
  shuttingDown = true;
  console.log(`[SHUTDOWN] ${signal} recebido, desligando...`);
  const force = setTimeout(() => process.exit(0), 10000);
  force.unref();
  try {
    await stopKeepAliveServer();
    await client.destroy();
    await mongoose.disconnect();
  } catch (err) {
    console.error("[SHUTDOWN] Erro ao desligar:", err?.message ?? err);
  }
  process.exit(0);
}
process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINT"));

(async () => {
  const database = connectDatabase();
  try {
    await client.login((process.env.TOKEN ?? "").trim());
  } catch (err) {
    console.error("[LOGIN] Falha ao logar no Discord:", err);
  }
  await database;
})();
