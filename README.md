# Canga Store

Projeto: site estático SPA para divulgação e catálogo de joias em prata 925 com identidade nordestina.

## Sumário

- Visão geral
- Arquitetura
- Tecnologias utilizadas
- Como rodar (desenvolvimento e produção)
- Estrutura do projeto
- Configuração / Variáveis de ambiente
- Componentes principais
- Dados e conteúdo
- Acessibilidade
- Deploy
- Contribuição

## Visão geral

Canga Store é uma aplicação frontend React + TypeScript criada com Vite. O objetivo é servir como catálogo e landing page para uma marca de joias, com foco em performance, acessibilidade e facilidade de manutenção.

## Arquitetura

- SPA (Single Page Application) client-side com React 19 e roteamento via `react-router-dom`.
- Build gerada pelo Vite para hospedagem estática (Netlify, Vercel, GitHub Pages, etc.).
- Dados de produtos consumidos localmente em `src/data/products.json` para este protótipo.
- Organização por componentes reutilizáveis em `src/components/` e páginas em `src/pages/`.

Fluxo de execução:

1. Desenvolvedor roda `npm run dev` → Vite inicia servidor local.
2. Alterações em `src/` recarregam instantaneamente (HMR).
3. Build de produção gera assets otimizados via `npm run build`.

## Tecnologias utilizadas

- React 19
- TypeScript (~5.8)
- Vite
- React Router
- ESLint (configuração presente)

Dependências e versões principais estão em `package.json`.

## Como rodar (local)

Pré-requisitos:

- Node.js 18+ e npm

Instalação e desenvolvimento:

```bash
npm install
npm run dev
```

Build de produção e preview:

```bash
npm run build
npm run preview
```

Lint:

```bash
npm run lint
```

## Scripts (resumo)

- `dev`: servidor de desenvolvimento (`vite`)
- `build`: compila TypeScript e gera bundle (`tsc -b && vite build`)
- `preview`: preview do build (`vite preview`)
- `lint`: executa ESLint

## Estrutura do projeto (resumida)

- `src/` — código-fonte principal
	- `App.tsx`, `main.tsx` — entrada da aplicação
	- `components/` — componentes reutilizáveis (Navbar, Footer, ProductCard, etc.)
	- `pages/` — páginas da aplicação (HomePage, CatalogPage, ProductDetailPage, etc.)
	- `config/` — configurações (ex.: `site.ts`, `lampiaoChatbot.ts`)
	- `data/` — dados locais (ex.: `products.json`)
	- `styles/` — CSS global e tokens
	- `utils/` — utilitários (ex.: `formatCurrency.ts`)
	- `types/` — definições TypeScript (ex.: `product.ts`)
- `public/` — assets públicos (imagens, ícones)
- `docs/` — documentação de design (ex.: `DESIGN.md`, prompts)

## Configuração / Variáveis de ambiente

Este projeto usa um pequeno conjunto de configurações locais. Para segurar segredos (chaves de API), use variáveis de ambiente e não comite arquivos `.env` com segredos.

- WhatsApp / contato: defina o número em `src/config/site.ts`.
- Chatbot Lampião: prompt e configurações em `src/config/lampiaoChatbot.ts`.
- Exemplos e orientações podem estar em um `.env.example` (não incluiu um por padrão — crie se necessário).

Exemplo mínimo de `.env` (não comitar):

```env
# OPENAI_API_KEY=your_key_here
# OUTRO_VAR=valor
```

## Dados e conteúdo

Os produtos estão em `src/data/products.json`. Para atualizar catálogo, edite esse arquivo seguindo o esquema definido em `src/types/product.ts`.

## Componentes principais

- `Navbar` — navegação e contato
- `Hero` — seção principal da home
- `CatalogGrid` — grid de produtos
- `ProductCard` — cartão de produto reutilizável
- `ProductDetailPage` — detalhe singular do produto
- `WhatsAppButton` — botão para iniciar conversa no WhatsApp
- `BagDrawer` + `src/bag/` — sacola salva no navegador, vira um pedido único no WhatsApp
- `CollectionStrip` — vitrine da home que anda de lado com a rolagem
- `Forge` — medalha forjada conforme a rolagem
- `Medallion` — medalha do chapéu do logo em SVG (também substitui foto que falhar)

Veja os componentes em `src/components/` para detalhes de implementação.

## Estilo e tokens

Estilos globais e tokens estão em `src/styles/` (`tokens.css`, `global.css`, `ui.css`). A arquitetura CSS é baseada em CSS puro com classes utilitárias e componentes isolados.

## Animações de rolagem

`useScrollProgress` escreve o progresso (0 a 1) na variável CSS `--p` da seção, e o CSS decide o que animar. Sem biblioteca externa. Com `prefers-reduced-motion`, as seções fixas viram conteúdo normal.

Use `overflow: clip` (nunca `hidden`) nos elementos em volta dessas seções, senão o `position: sticky` para de funcionar.

O filtro do catálogo fica na URL, então dá para divulgar links como `/catalogo?categoria=Pulseiras`.

## Acessibilidade

Foram aplicadas práticas de acessibilidade: estruturas semânticas, foco visível, contraste de cores e suporte para leitores de tela onde aplicável. Há também integração com widgets de acessibilidade (UserWay) — revise a configuração se for utilizado em produção.

## Segurança e boas práticas

- Nunca comite chaves ou segredos no repositório.
- Revise bibliotecas em `package.json` antes de publicar.
- Mantenha dependências atualizadas e rode `npm audit` periodicamente.

## Deploy

Recomendado para sites estáticos: Vercel, Netlify ou GitHub Pages. O fluxo geral:

1. `npm run build` → gera `dist/` com os assets.
2. Subir os arquivos de `dist/` para o provedor de hospedagem estática.

Exemplo (Netlify CLI):

```bash
netlify deploy --prod --dir=dist
```

## Contribuindo

- Abra issues para bugs ou melhorias.
- Para PRs: crie branch nomeada com o tipo/escopo (`feat/`, `fix/`), escreva uma descrição clara e inclua screenshots quando aplicável.

## Contato

Para dúvidas ou ajustes, abra uma issue ou contate o mantenedor no WhatsApp configurado em `src/config/site.ts`.

## Licença

Adicione aqui o tipo de licença do projeto (ex.: MIT). Atualmente não há arquivo `LICENSE` neste repositório — se desejar, posso criar um `LICENSE` com o texto MIT.

---

Arquivo alterado: [README.md](README.md)

