// Configurações fixas do sistema de tickets

// Cargos da equipe do ticket: são marcados no ticket e podem assumir/finalizar
const { staff, ticketPanelImage } = require("../config/index");
const STAFF_ROLE_IDS = staff.ticket;

const PANEL_IMAGE = ticketPanelImage;

// Opções do select menu (sem emojis)
const TICKET_OPTIONS = {
  suporte: {
    label: "Suporte",
    description: "Tire dúvidas ou peça ajuda da equipe",
    title: "SUPORTE",
  },
  denunciar: {
    label: "Denunciar",
    description: "Denuncie um membro ou situação",
    title: "DENUNCIAR",
  },
  parceria: {
    label: "Parceria",
    description: "Proponha uma parceria com o servidor",
    title: "PARCERIA",
  },
};

module.exports = { STAFF_ROLE_IDS, PANEL_IMAGE, TICKET_OPTIONS };
