# O Abismo - site oficial

Aplicação estática em React, TypeScript e Vite. O site institucional apresenta a experiência lançada no Roblox, sua história, sistemas, catálogo e equipe.

## Executar localmente

```bash
npm ci
npm run dev
npm run lint
npm run build
npm run preview
```

O Vite requer Node.js compatível com a versão do projeto. Recomenda-se Node.js 22 LTS ou superior.

## Link oficial do Roblox

Edite `src/config/publicConfig.ts` e configure `robloxGameUrl` com o endereço oficial no formato:

```text
https://www.roblox.com/share?code=d18b76b0a8c5244b8becb9681ac03975&type=ExperienceDetails&stamp=1798034467079
```

Todos os botões da interface usam essa única configuração central.

## Códigos de recompensa

Os códigos ficam em `src/data/codes.ts`. Preserve `id`, `code`, `rewards`, `startsAt` e `expiresAt` já cadastrados.

- Datas usam fuso horário explícito.
- O status ativo, futuro ou expirado é calculado automaticamente.
- O resgate continua ocorrendo dentro do jogo.
- Não cadastre recompensas ou códigos sem confirmação da equipe.

## Novidades

A página de novidades é mantida em `src/App.tsx` com uma apresentação neutra quando não houver publicações aprovadas. Não publique atualizações fictícias.

## Conteúdo e Lore

Edite `src/App.tsx` para os textos institucionais da Home, do jogo e da página História. Os dados estruturados ficam em `src/data/`.

Não publique spoilers dos capítulos finais, identidades misteriosas não confirmadas publicamente ou mecânicas planejadas como recursos já disponíveis.

## Assets

Os assets ativos do jogo estão em `src/assets/o-abismo-assets/` e são referenciados por `src/assets.ts`.

Os ícones do Guia de Itens são espadas simples do Lucide e não dependem de imagens individuais. A Galeria mantém somente chefes, criaturas, companheiros, montarias e imagens reais da cidade e dos caminhos.

O arquivo `public/assets/manifest.json` registra a utilização dos assets públicos. Não substitua imagens de jogo por arte generativa ou ilustrativa improvisada.

## Cloudflare Pages

Use esta configuração ao conectar o repositório:

| Configuração | Valor |
| --- | --- |
| Framework | React (Vite) |
| Branch de produção | `main` |
| Root directory | `/` |
| Build command | `npm run build` |
| Build output directory | `dist` |

O projeto não usa backend, banco de dados, Workers ou Functions. O arquivo `public/_redirects` envia somente as rotas antigas para destinos úteis:

- `/camadas` -> `/#camadas`
- `/camadas/` -> `/#camadas`
- `/comunidade` -> `/como-jogar`
- `/comunidade/` -> `/como-jogar`
