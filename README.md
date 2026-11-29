# Bot de Discord com painel (n!menu)

## Rodar
1. `npm install` (Node 22.12+)
2. Copie `.env.example` para `.env` e preencha **TOKEN** e **MONGO_URI** (e `GUILD_ID`).
3. No Discord Developer Portal > Bot, ligue os 3 **Privileged Gateway Intents** (Presence, Server Members, Message Content).
4. Convide o bot com permissão de Administrador e os escopos `bot` + `applications.commands`.
5. `npm start`

## Configurar para o servidor
- **Cargos de staff**: copie `config.example.json` para `config.json` e preencha (ou use as variáveis `CEO_ROLE_ID`, `ADMIN_ROLE_IDS`, `MOD_ROLE_IDS`, `EXTRA_STAFF_ROLE_IDS`, `TICKET_STAFF_ROLE_IDS`).
  Administradores e o dono do servidor sempre podem usar os comandos de staff, mesmo sem nada configurado.
  - dono: gerencia todos os cargos no `groles`; admins: tudo menos o dono; mods: tudo menos dono e admins.
- **n!tag**: preencha `tagRoles` no `config.json` (até 5; `emoji` pode ser Unicode ou `<:nome:id>`).
- **Todo o resto** (tickets, logs, antiraid, boas-vindas, sorteio...) é configurado pelo `n!menu` ou `/menu`, e fica salvo no MongoDB.
- **Emojis**: ao iniciar, o bot cria sozinho os ícones dos botões como "emojis do aplicativo" (prefixo `pnl_`, só na primeira vez).
  Para trocar um ícone, coloque `assets/emojis/<nome>.png` (nomes em `config/emojis.js`) e apague o emoji `pnl_<nome>` no Developer Portal.
- Em hospedagem sem disco (Render): o `config.json` precisa estar no repositório (ele não tem segredos), ou use as variáveis de ambiente.

## Observação
`USER_TOKEN` (usado só para ler a bio no `/sorteio`) usa token de conta de usuário, o que viola os Termos do Discord. Deixe vazio.
