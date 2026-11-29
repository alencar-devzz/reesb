// Valores padrão do sistema "Gerenciamento de cargos" (comando groles).
// Tudo aqui pode ser alterado depois pelo menu: Moderação → Gerenciamento de cargos.
// Estes valores só valem enquanto o servidor não editou a regra / o texto correspondente.

const { staff } = require("../config/index");

// Regras padrão, montadas a partir dos cargos do config.json:
//   dono (ceo)    -> gerencia TODOS os cargos
//   admins        -> gerenciam tudo, menos o cargo do dono
//   mods          -> gerenciam tudo, menos dono e admins
const CEO = staff.ceo;
const DEFAULT_RULES = [
  ...(CEO ? [{ managerId: CEO, blocked: [] }] : []),
  ...staff.admins.map((id) => ({ managerId: id, blocked: [CEO].filter(Boolean) })),
  ...staff.mods.map((id) => ({ managerId: id, blocked: [CEO, ...staff.admins].filter(Boolean) })),
];

// Variáveis aceitas nos textos: {executor} {target} {role} {server}
const DEFAULT_TEXTS = {
  title: "Gerenciamento de Cargos",
  descSelf: "lae {executor}, você está gerenciando seus próprios **cargos**.",
  descOther: "lae {executor}, você está gerenciando os **cargos** de {target}.",
  descRole: "lae {executor}, você está gerenciando o cargo {role}.",
  placeholder: "Selecione quem você quer gerenciar",
  footer: "",
  emptyList: "Nenhum cargo para mostrar aqui.",
  remove: "Remover",
  add: "Adicionar",
  noPerm: "Sem permissão",
  noBot: "Acima do bot",
  removable: "Removíveis",
  addable: "Adicionáveis",
  search: "Buscar",
  back: "Voltar",
  next: "Avançar",
  holders: "Ver quem tem",
  detail: "Ver cargo",
};

const TEXT_KEYS = Object.keys(DEFAULT_TEXTS);

module.exports = { DEFAULT_RULES, DEFAULT_TEXTS, TEXT_KEYS, CEO };
