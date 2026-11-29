const EMJ = require("../config/emojis");
// Emojis dos botões do sistema de posts.
// Para mostrar o ícone do Instagram ao lado da menção no topo do post,
// preencha "instagram" com { name: "nome_do_emoji", id: "ID_DO_EMOJI" }.
const EMOJIS = {
  like: EMJ.obj("like"),
  comment: EMJ.obj("comment"),
  delete: EMJ.obj("delete"),
  view: EMJ.obj("view"),
  instagram: null,
};

function emojiMarkup(emoji) {
  return emoji ? (emoji.id ? `<:${emoji.name}:${emoji.id}> ` : `${emoji.name} `) : "";
}

module.exports = { EMOJIS, emojiMarkup };
