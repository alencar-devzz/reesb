# Mc kevin · Anti-Raid (versão de teste)

Bot separado, só com o sistema Anti-Raid completo (os mesmos arquivos do bot principal).

## Como subir
1. Crie **outra aplicação** no Discord Developer Portal (não use o token do bot principal).
2. Em Bot > Privileged Gateway Intents, ligue **Server Members Intent** e **Message Content Intent**.
3. Convide o bot no servidor secundário com estas permissões: Administrador (mais simples) ou
   Ver registro de auditoria, Gerenciar servidor, Gerenciar cargos, Gerenciar canais, Banir, Expulsar,
   Silenciar membros, Gerenciar webhooks, Gerenciar mensagens. Deixe o cargo do bot **acima** dos cargos que ele precisa punir.
4. Copie `.env.example` para `.env` e preencha `TOKEN` e `MONGO_URI` (de preferência com outro nome de banco).
5. `npm install` e `npm start` (ou suba no GitHub/Render como um repositório novo).

## Uso
- `n!painelps` envia o painel (só dono ou quem tem Administrador).
- O núcleo começa em **modo teste** (só registra e avisa). Troque para "Punir de verdade" no painel quando quiser testar punições.
- Tudo que o Anti-Raid precisa está nas pastas: `commands/painelps.js`, `events/antiRaid*.js` e `events/antiLink.js`,
  `handlers/antiRaid*.js` e `antiLinkHandlers.js`, `ui/antiraid*.js`, `utils/antiraid/*` e `database/models/AntiRaid*.js`.
