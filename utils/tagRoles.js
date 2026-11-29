// Cargos do painel do comando n!tag. A ordem é a dos botões.
// Configure em config.json (campo "tagRoles") — veja config.example.json. Sem nada configurado, n!tag avisa.
const { tagRoles } = require("../config/index");

const TAG_ROLES = tagRoles;

module.exports = { TAG_ROLES };
