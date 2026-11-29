// Cargos de staff que podem usar os comandos (n!menu, n!tag, /sorteio...).
// Definidos em config.json / variáveis de ambiente (ver config/index.js). Administradores e o dono do
// servidor SEMPRE passam, mesmo sem nenhum cargo configurado.
const { PermissionFlagsBits } = require("discord.js");
const { staff } = require("../config/index");

const ALL_STAFF_ROLE_IDS = staff.all;

function isStaffMember(member) {
  if (!member) return false;
  try {
    if (member.guild?.ownerId && member.guild.ownerId === member.id) return true;
    const perms = member.permissions;
    if (perms && typeof perms.has === "function" && perms.has(PermissionFlagsBits.Administrator)) return true;
    const roles = member.roles;
    if (roles?.cache) return ALL_STAFF_ROLE_IDS.length > 0 && roles.cache.hasAny(...ALL_STAFF_ROLE_IDS);
    if (Array.isArray(roles)) return roles.some((id) => ALL_STAFF_ROLE_IDS.includes(id));
  } catch {
    /* membro parcial */
  }
  return false;
}

module.exports = { ALL_STAFF_ROLE_IDS, isStaffMember };
