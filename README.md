# O Abismo - Site oficial

Aplicação estática em React, TypeScript e Vite.

## Executar

```bash
npm install
npm run dev
npm run build
npm run lint
```

## Conteúdo configurável

### Códigos de recompensa

Edite `src/data/codes.ts`.

- Adicione cada código com `id`, `code`, `description`, `rewards`, `startsAt` e `expiresAt`.
- Informe as datas com fuso horário explícito. O estado é derivado automaticamente por `getRewardCodeStatus`; não cadastre um estado manual.
- Registre recompensas como itens estruturados, sem publicar itens não confirmados.
- Não publique códigos ou recompensas sem confirmação da equipe.

### Avaliações aprovadas

Edite `src/data/reviews.ts`.

- Adicione somente avaliações revisadas pela equipe.
- As avaliações não são publicadas automaticamente.
- Não preencha avaliações fictícias para aumentar conteúdo ou métricas.

### Atualizações

Edite a página de novidades em `src/App.tsx` até que o conteúdo seja transferido para `src/data/updates.ts`.

Somente publique novidades confirmadas pela equipe.

### Link público do Roblox

Edite `src/config/publicConfig.ts` e preencha `robloxGameUrl` com uma URL no formato:

```text
https://www.roblox.com/games/PLACE_ID/NOME-DO-JOGO
```

O campo deve permanecer vazio até receber o link oficial confirmado. Não use IDs de teste nem links do cliente.

### Formulário de feedback

Edite `src/config/publicConfig.ts` e preencha `feedbackFormUrl` com o link público do Google Forms criado pela equipe.

O campo vazio mantém uma orientação neutra sem criar links quebrados. O envio não possui backend próprio; dúvidas, avaliações, sugestões e bugs devem ser recebidos pelo formulário externo.

## Assets

Os assets ativos estão em `public/assets/`. O manifesto em `public/assets/manifest.json` registra o tipo e a utilização.

As imagens SVG atuais são conceitos provisórios. Não substituem artes raster promocionais finais até serem efetivamente geradas e entregues na pasta pública em PNG ou WebP.
