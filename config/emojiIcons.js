// Gera os ícones (PNG 128x128, fundo transparente) que viram emojis do aplicativo.
// Desenhados em código com @napi-rs/canvas (já é dependência do bot), sem nenhum arquivo de imagem.
// Quer ícones diferentes? Coloque um PNG em assets/emojis/<nome>.png (ex.: assets/emojis/home.png)
// e ele é usado no lugar do desenho padrão.

const fs = require("node:fs");
const path = require("node:path");
const { createCanvas } = require("@napi-rs/canvas");

const S = 128;
const LIGHT = "#E3E5E8";
const GREEN = "#3BA55D";
const RED = "#ED4245";
const GRAY = "#747F8D";
const YELLOW = "#FAA81A";
const CUSTOM_DIR = path.join(__dirname, "..", "assets", "emojis");

function line(ctx, pts, close = false) {
  ctx.beginPath();
  pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  if (close) ctx.closePath();
}

const ICONS = {
  period: (c) => { c.fillStyle = LIGHT; c.beginPath(); c.arc(64, 64, 18, 0, 7); c.fill(); },
  shield: (c) => {
    c.fillStyle = LIGHT; c.beginPath(); c.moveTo(64, 10); c.lineTo(108, 26); c.lineTo(108, 62);
    c.quadraticCurveTo(108, 100, 64, 120); c.quadraticCurveTo(20, 100, 20, 62); c.lineTo(20, 26); c.closePath(); c.fill();
    c.strokeStyle = "#2B2D31"; c.lineWidth = 11; line(c, [[44, 64], [60, 80], [88, 46]]); c.stroke();
  },
  member: (c) => {
    c.fillStyle = LIGHT; c.beginPath(); c.arc(64, 40, 24, 0, 7); c.fill();
    c.beginPath(); c.moveTo(18, 116); c.quadraticCurveTo(18, 70, 64, 70); c.quadraticCurveTo(110, 70, 110, 116); c.closePath(); c.fill();
  },
  member2: (c) => {
    c.fillStyle = LIGHT;
    c.beginPath(); c.arc(46, 42, 20, 0, 7); c.fill();
    c.beginPath(); c.moveTo(6, 112); c.quadraticCurveTo(6, 72, 46, 72); c.quadraticCurveTo(86, 72, 86, 112); c.closePath(); c.fill();
    c.globalAlpha = 0.65; c.beginPath(); c.arc(92, 46, 17, 0, 7); c.fill();
    c.beginPath(); c.moveTo(78, 76); c.quadraticCurveTo(122, 70, 124, 112); c.lineTo(96, 112); c.closePath(); c.fill(); c.globalAlpha = 1;
  },
  note: (c) => {
    c.fillStyle = LIGHT; c.beginPath(); c.roundRect(24, 12, 80, 104, 10); c.fill();
    c.strokeStyle = "#2B2D31"; c.lineWidth = 8; c.lineCap = "round";
    for (const y of [42, 62, 82]) { line(c, [[42, y], [86, y]]); c.stroke(); }
  },
  up: (c) => { c.strokeStyle = LIGHT; c.lineWidth = 14; line(c, [[24, 82], [64, 42], [104, 82]]); c.stroke(); },
  down: (c) => { c.strokeStyle = LIGHT; c.lineWidth = 14; line(c, [[24, 46], [64, 86], [104, 46]]); c.stroke(); },
  left: (c) => { c.strokeStyle = LIGHT; c.lineWidth = 14; line(c, [[82, 24], [42, 64], [82, 104]]); c.stroke(); },
  right: (c) => { c.strokeStyle = LIGHT; c.lineWidth = 14; line(c, [[46, 24], [86, 64], [46, 104]]); c.stroke(); },
  left2: (c) => { c.strokeStyle = LIGHT; c.lineWidth = 13; line(c, [[108, 64], [22, 64]]); c.stroke(); line(c, [[52, 32], [22, 64], [52, 96]]); c.stroke(); },
  right2: (c) => { c.strokeStyle = LIGHT; c.lineWidth = 13; line(c, [[20, 64], [106, 64]]); c.stroke(); line(c, [[76, 32], [106, 64], [76, 96]]); c.stroke(); },
  seta: (c) => { c.fillStyle = LIGHT; line(c, [[16, 46], [70, 46], [70, 24], [114, 64], [70, 104], [70, 82], [16, 82]], true); c.fill(); },
  brush: (c) => {
    c.strokeStyle = LIGHT; c.lineCap = "round"; c.lineWidth = 14; line(c, [[104, 22], [58, 68]]); c.stroke();
    c.fillStyle = LIGHT; c.beginPath(); c.moveTo(50, 60); c.quadraticCurveTo(26, 62, 22, 108); c.quadraticCurveTo(72, 104, 68, 78); c.closePath(); c.fill();
  },
  home: (c) => {
    c.fillStyle = LIGHT; line(c, [[64, 14], [118, 62], [104, 62], [104, 112], [24, 112], [24, 62], [10, 62]], true); c.fill();
    c.fillStyle = "#2B2D31"; c.fillRect(52, 74, 24, 38);
  },
  settings: (c) => {
    c.fillStyle = LIGHT; c.translate(64, 64);
    for (let i = 0; i < 8; i++) { c.rotate(Math.PI / 4); c.fillRect(-9, -56, 18, 22); }
    c.beginPath(); c.arc(0, 0, 40, 0, 7); c.fill();
    c.globalCompositeOperation = "destination-out"; c.beginPath(); c.arc(0, 0, 17, 0, 7); c.fill(); c.globalCompositeOperation = "source-over";
    c.setTransform(1, 0, 0, 1, 0, 0);
  },
  update: (c) => reloadIcon(c, false),
  reload2: (c) => reloadIcon(c, true),
  hammer: (c) => {
    c.save(); c.translate(64, 64); c.rotate(Math.PI / 4); c.fillStyle = LIGHT;
    c.fillRect(-8, -14, 16, 78); c.beginPath(); c.roundRect(-40, -52, 80, 40, 8); c.fill(); c.restore();
  },
  hashtag: (c) => { c.strokeStyle = LIGHT; c.lineWidth = 11; c.lineCap = "round"; for (const [a, b] of [[[48, 20], [38, 108]], [[88, 20], [78, 108]], [[22, 48], [112, 48]], [[16, 82], [106, 82]]]) { line(c, [a, b]); c.stroke(); } },
  check: (c) => { c.strokeStyle = GREEN; c.lineWidth = 18; c.lineCap = "round"; c.lineJoin = "round"; line(c, [[24, 68], [52, 96], [106, 34]]); c.stroke(); },
  pencil: (c) => pencilIcon(c, LIGHT),
  pencil2: (c) => pencilIcon(c, YELLOW),
  spark: (c) => { c.fillStyle = YELLOW; line(c, [[64, 8], [78, 50], [120, 64], [78, 78], [64, 120], [50, 78], [8, 64], [50, 50]], true); c.fill(); },
  send: (c) => { c.fillStyle = LIGHT; line(c, [[10, 14], [118, 64], [10, 114], [26, 70], [80, 64], [26, 58]], true); c.fill(); },
  return: (c) => {
    c.strokeStyle = LIGHT; c.lineWidth = 13; c.lineCap = "round"; c.lineJoin = "round";
    c.beginPath(); c.moveTo(44, 36); c.lineTo(84, 36); c.quadraticCurveTo(112, 36, 112, 64); c.quadraticCurveTo(112, 92, 84, 92); c.lineTo(32, 92); c.stroke();
    line(c, [[56, 66], [28, 92], [56, 118]]); c.stroke(); line(c, [[60, 12], [36, 36], [60, 60]]); c.stroke();
  },
  clock: (c) => {
    c.strokeStyle = LIGHT; c.lineWidth = 11; c.lineCap = "round"; c.beginPath(); c.arc(64, 64, 48, 0, 7); c.stroke();
    line(c, [[64, 34], [64, 64], [86, 78]]); c.stroke();
  },
  more: (c) => { c.fillStyle = LIGHT; for (const x of [28, 64, 100]) { c.beginPath(); c.arc(x, 64, 12, 0, 7); c.fill(); } },
  search: (c) => {
    c.strokeStyle = LIGHT; c.lineWidth = 13; c.lineCap = "round";
    c.beginPath(); c.arc(54, 54, 34, 0, 7); c.stroke(); line(c, [[80, 80], [110, 110]]); c.stroke();
  },
  on: (c) => toggle(c, true),
  off: (c) => toggle(c, false),
  interaction: (c) => { c.fillStyle = LIGHT; line(c, [[30, 12], [100, 78], [66, 80], [84, 118], [68, 124], [50, 86], [30, 108]], true); c.fill(); },
  trash: (c) => trashIcon(c, LIGHT),
  menu: (c) => { c.strokeStyle = LIGHT; c.lineWidth = 13; c.lineCap = "round"; for (const y of [34, 64, 94]) { line(c, [[22, y], [106, y]]); c.stroke(); } },
  like: (c) => {
    c.fillStyle = RED; c.beginPath(); c.moveTo(64, 112); c.bezierCurveTo(-10, 62, 22, 8, 64, 42); c.bezierCurveTo(106, 8, 138, 62, 64, 112); c.fill();
  },
  comment: (c) => {
    c.fillStyle = LIGHT; c.beginPath(); c.roundRect(10, 14, 108, 76, 20); c.fill();
    line(c, [[34, 86], [30, 118], [66, 88]], true); c.fill();
  },
  delete: (c) => trashIcon(c, RED),
  view: (c) => {
    c.fillStyle = LIGHT; c.beginPath(); c.moveTo(6, 64); c.quadraticCurveTo(64, -6, 122, 64); c.quadraticCurveTo(64, 134, 6, 64); c.fill();
    c.fillStyle = "#2B2D31"; c.beginPath(); c.arc(64, 64, 22, 0, 7); c.fill();
    c.fillStyle = LIGHT; c.beginPath(); c.arc(64, 64, 10, 0, 7); c.fill();
  },
  alert: (c) => {
    c.fillStyle = YELLOW; c.beginPath(); c.moveTo(64, 10); c.lineTo(122, 110); c.lineTo(6, 110); c.closePath(); c.fill();
    c.fillStyle = "#2B2D31"; c.fillRect(57, 44, 14, 34); c.beginPath(); c.arc(64, 94, 8, 0, 7); c.fill();
  },
};

function reloadIcon(c, thick) {
  c.strokeStyle = LIGHT; c.lineWidth = thick ? 16 : 12; c.lineCap = "round"; c.lineJoin = "round";
  c.beginPath(); c.arc(64, 64, 42, Math.PI * 0.15, Math.PI * 1.75); c.stroke();
  c.fillStyle = LIGHT; line(c, [[88, 8], [88, 48], [50, 30]], true); c.fill();
}
function pencilIcon(c, color) {
  c.fillStyle = color; line(c, [[18, 110], [26, 74], [88, 12], [116, 40], [54, 102]], true); c.fill();
  c.fillStyle = "#2B2D31"; line(c, [[26, 74], [54, 102], [18, 110]], true); c.globalAlpha = 0.35; c.fill(); c.globalAlpha = 1;
}
function toggle(c, on) {
  c.fillStyle = on ? GREEN : GRAY; c.beginPath(); c.roundRect(6, 30, 116, 68, 34); c.fill();
  c.fillStyle = "#FFFFFF"; c.beginPath(); c.arc(on ? 88 : 40, 64, 24, 0, 7); c.fill();
}
function trashIcon(c, color) {
  c.fillStyle = color; c.fillRect(14, 28, 100, 12); c.fillRect(46, 12, 36, 18);
  c.beginPath(); c.roundRect(24, 46, 80, 70, 8); c.fill();
  c.strokeStyle = "#2B2D31"; c.lineWidth = 8; c.lineCap = "round"; for (const x of [46, 64, 82]) { line(c, [[x, 62], [x, 100]]); c.stroke(); }
}

// Devolve um Buffer PNG do ícone (arquivo em assets/emojis/<key>.png tem prioridade)
function renderIcon(key) {
  const custom = path.join(CUSTOM_DIR, `${key}.png`);
  if (fs.existsSync(custom)) return fs.readFileSync(custom);
  const draw = ICONS[key];
  if (!draw) throw new Error(`Sem desenho para o ícone "${key}"`);
  const canvas = createCanvas(S, S);
  const ctx = canvas.getContext("2d");
  draw(ctx);
  return canvas.toBuffer("image/png");
}

module.exports = { renderIcon, ICON_KEYS: Object.keys(ICONS) };
