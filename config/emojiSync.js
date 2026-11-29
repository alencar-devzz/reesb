// Cria (uma vez) os emojis do aplicativo e preenche o registro config/emojis.js.
//
// "Emojis do aplicativo" pertencem ao BOT (não a um servidor): aparecem em qualquer servidor onde o bot
// estiver, sem precisar de permissão de "Usar emojis externos" e sem depender do servidor do dono.
// A cada início o bot só LISTA os que já existem (1 requisição) e envia os que faltarem.
// Se a rede/permissão falhar, o bot segue normalmente usando os emojis Unicode de reserva.

const { REST, Routes } = require("discord.js");
const emojis = require("./emojis");
const { renderIcon } = require("./emojiIcons");

async function syncEmojis(token, { force = false, log = console.log } = {}) {
  const result = { created: 0, reused: 0, failed: 0, total: Object.keys(emojis.DEFS).length };
  const rest = new REST({ version: "10" }).setToken(String(token ?? "").trim());

  const app = await rest.get(Routes.currentApplication());
  const listing = await rest.get(Routes.applicationEmojis(app.id));
  const existing = new Map((listing.items ?? []).map((e) => [e.name, e]));

  const map = {};
  for (const key of Object.keys(emojis.DEFS)) {
    const name = `${emojis.PREFIX}${key}`;
    const found = existing.get(name);

    if (found && !force) {
      map[key] = { id: found.id, name };
      result.reused++;
      continue;
    }

    try {
      if (found) await rest.delete(Routes.applicationEmoji(app.id, found.id)); // --force: recria
      const png = renderIcon(key);
      const created = await rest.post(Routes.applicationEmojis(app.id), {
        body: { name, image: `data:image/png;base64,${png.toString("base64")}` },
      });
      map[key] = { id: created.id, name };
      result.created++;
    } catch (err) {
      result.failed++;
      log(`[EMOJIS] Não consegui criar "${name}": ${err.message}`);
    }
  }

  emojis.setMap(map);
  return result;
}

module.exports = { syncEmojis };
