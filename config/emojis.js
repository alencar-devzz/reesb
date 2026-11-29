// Registro dos emojis dos botões e painéis.
//
// O bot original usava emojis customizados do servidor do dono (IDs fixos no código), que NÃO existem
// para outro bot. Aqui cada ícone tem um nome ("home", "left2", "check"...) e o ID real é resolvido
// na hora: ao ligar, o bot cria os ícones como "emojis do aplicativo" (ver config/emojiSync.js) e
// preenche este registro. Se algo falhar, cada ícone cai num emoji Unicode comum e nada quebra.

// key -> emoji Unicode usado enquanto não existir o emoji customizado
const DEFS = {
  period: "•",
  shield: "🛡️",
  member: "👤",
  member2: "👥",
  note: "📝",
  up: "⬆️",
  down: "⬇️",
  left: "⬅️",
  right: "➡️",
  left2: "◀️",
  right2: "▶️",
  brush: "🖌️",
  home: "🏠",
  settings: "⚙️",
  update: "🔄",
  reload2: "🔁",
  hammer: "🔨",
  hashtag: "🔖",
  check: "✅",
  pencil: "✏️",
  pencil2: "📝",
  seta: "➡️",
  spark: "✨",
  send: "📨",
  return: "↩️",
  clock: "🕐",
  more: "➕",
  search: "🔍",
  on: "🟢",
  off: "🔴",
  interaction: "🖱️",
  trash: "🗑️",
  menu: "📋",
  like: "❤️",
  comment: "💬",
  delete: "🗑️",
  view: "👁️",
  alert: "🔔",
};

const PREFIX = "pnl_"; // prefixo dos emojis criados no aplicativo (evita misturar com os seus)

let map = {}; // key -> { id, name }

function setMap(next) {
  map = next && typeof next === "object" ? next : {};
}

function entry(key) {
  if (!(key in DEFS)) throw new Error(`[emojis] ícone desconhecido: "${key}"`);
  return map[key] ?? null;
}

// Para .setEmoji(...) de botões e opções de menu
function obj(key) {
  const e = entry(key);
  return e ? { id: e.id, name: e.name } : { name: DEFS[key] };
}

// Para textos (<:nome:id> ou o emoji Unicode)
function str(key) {
  const e = entry(key);
  return e ? `<:${e.name}:${e.id}>` : DEFS[key];
}

// Só o ID (ou null se o ícone ainda não existe como emoji customizado)
function id(key) {
  return entry(key)?.id ?? null;
}

module.exports = { DEFS, PREFIX, setMap, obj, str, id, getMap: () => ({ ...map }) };
