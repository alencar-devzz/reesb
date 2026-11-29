// Configuração central do bot (o que antes estava "chumbado" no código do servidor original).
//
// Onde as coisas são lidas (variáveis de ambiente têm prioridade sobre o config.json):
//   .env / variáveis da hospedagem  -> segredos (TOKEN, MONGO_URI...) e, se quiser, os IDs abaixo
//   config.json (raiz do projeto)   -> IDs do servidor: gerado pelo "npm run setup", mas pode editar à mão
//
// Tudo aqui é opcional: sem nada configurado o bot sobe do mesmo jeito, só que apenas Administradores
// conseguem usar os comandos de staff (n!menu etc.) até você definir os cargos.

const fs = require("node:fs");
const path = require("node:path");

try {
  require("dotenv").config();
} catch {
  /* dotenv é só conveniência */
}

const ROOT = path.join(__dirname, "..");
const ID_RE = /^\d{15,25}$/;

function readJson(file) {
  try {
    return JSON.parse(fs.readFileSync(path.join(ROOT, file), "utf8"));
  } catch (err) {
    if (err.code !== "ENOENT") console.error(`[CONFIG] Não consegui ler ${file}: ${err.message}`);
    return {};
  }
}

const file = readJson("config.json");
const env = (name) => String(process.env[name] ?? "").trim();

// Aceita array ou texto "id1, id2 id3". Mantém só IDs válidos e sem repetição.
function ids(value) {
  const raw = Array.isArray(value) ? value : String(value ?? "").split(/[\s,;]+/);
  return [...new Set(raw.map((v) => String(v).trim()).filter((v) => ID_RE.test(v)))];
}

function one(value) {
  const v = String(value ?? "").trim();
  return ID_RE.test(v) ? v : "";
}

const pick = (envName, fileValue, parse) => {
  const fromEnv = env(envName);
  return parse(fromEnv !== "" ? fromEnv : fileValue);
};

const guildId = pick("GUILD_ID", file.guildId, one);

const staffFile = file.staff ?? {};
const ceo = pick("CEO_ROLE_ID", staffFile.ceo, one);
const admins = pick("ADMIN_ROLE_IDS", staffFile.admins, ids);
const mods = pick("MOD_ROLE_IDS", staffFile.mods, ids);
const extra = pick("EXTRA_STAFF_ROLE_IDS", staffFile.extra, ids);

// Todos os cargos que podem usar os comandos de equipe (n!menu, n!tag, /sorteio...).
const all = ids([ceo, ...admins, ...mods, ...extra]);

// Cargos marcados nos tickets (quem assume/finaliza). Padrão: dono + moderadores + extras.
const ticketRaw = pick("TICKET_STAFF_ROLE_IDS", staffFile.ticket, ids);
const ticket = ticketRaw.length ? ticketRaw : ids([ceo, ...mods, ...extra]);

// Cargos do painel n!tag. Cada item: { key, roleId, emoji }.
// emoji pode ser um emoji normal ("🔥") ou um emoji customizado ("<:nome:123456789012345678>").
function parseTagEmoji(value) {
  if (!value) return null;
  if (typeof value === "object" && value.name) return value.id ? { name: value.name, id: String(value.id) } : { name: value.name };
  const text = String(value).trim();
  const custom = text.match(/^<(a?):(\w+):(\d{15,25})>$/);
  if (custom) return { name: custom[2], id: custom[3], animated: custom[1] === "a" };
  return text ? { name: text } : null;
}

const tagRoles = (Array.isArray(file.tagRoles) ? file.tagRoles : [])
  .map((t, index) => ({
    key: String(t?.key ?? `tag${index + 1}`).toLowerCase().replace(/[^a-z0-9_-]+/g, "-").slice(0, 30) || `tag${index + 1}`,
    roleId: one(t?.roleId),
    emoji: parseTagEmoji(t?.emoji) ?? { name: "🏷️" },
  }))
  .filter((t) => t.roleId)
  .slice(0, 5); // uma linha de botões

// Imagem de topo dos painéis (tickets, regras, tag, booster). Tem que ser um link https de imagem.
const DEFAULT_PANEL_IMAGE =
  "https://i.supaimg.com/8a98f5c3-92c7-4d3b-b8d7-26b52fc28184/8a71d00e-a3c3-43c7-9308-ff4cf0cd7bc3.jpg";
const panelImageRaw = env("TICKET_PANEL_IMAGE") || String(file.ticketPanelImage ?? "").trim();
const ticketPanelImage = /^https?:\/\//i.test(panelImageRaw) ? panelImageRaw : DEFAULT_PANEL_IMAGE;

module.exports = {
  ROOT,
  ID_RE,
  guildId,
  staff: { ceo, admins, mods, extra, ticket, all },
  tagRoles,
  ticketPanelImage,
  DEFAULT_PANEL_IMAGE,
  readJson,
};
