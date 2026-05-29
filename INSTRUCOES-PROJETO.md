# INSTRUÇÕES DO PROJETO — CANGA STORE

> Documento de referência para desenvolvimento e design. Versão em inglês técnico: [`DESIGN.md`](./DESIGN.md).

## Sobre o projeto

Você está desenvolvendo a **Canga Store**, uma loja online de joias artesanais em prata 925 com identidade cultural nordestina brasileira, inspirada no cangaço. O site é **estático** (sem backend, sem banco de dados). Os produtos ficam em um arquivo `products.json` local. A única ação de conversão é um botão que abre o **WhatsApp** com uma mensagem pré-escrita.

O logotipo oficial está em `public/images/logo.png` (ou `logo.jpg`). Use-o em todos os componentes que precisarem de logo (navbar, hero, footer, about).

---

## Identidade visual

O logo apresenta: silhueta de cangaceiro com chapéu de couro ornamentado com estrelas de quatro pontas, óculos redondos escuros, duas facas cruzadas abaixo da figura, dentro de um círculo com borda branca grossa, sobre fundo vermelho. Tipografia bold condensada: **"CANGA STORE"**.

**Personalidade da marca:** artesanal, nordestina, premium com atitude, nunca corporativa. Luxo rebelde.

---

## Cores — USE EXATAMENTE ESTAS

| Papel                  | Hex       |
|------------------------|-----------|
| Background principal   | `#0D0D0D` |
| Superfície cards       | `#1C1C1C` |
| Superfície secundária  | `#161616` |
| Texto principal        | `#F2F0EB` |
| Texto prata/preços     | `#C0BDB8` |
| Texto mudo             | `#888884` |
| Destaque/CTA vermelho  | `#C0151A` |
| Hover vermelho         | `#E01A20` |
| Borda sutil            | `rgba(192,189,184,0.12)` |
| Borda hover            | `rgba(192,189,184,0.35)` |
| Botão WhatsApp         | `#25D366` |
| Hover WhatsApp         | `#1DA851` |

**Regra crítica:** modo escuro em tudo. O vermelho `#C0151A` é usado **APENAS** em botões CTA, destaques e acentos — nunca como fundo de seção inteira.

---

## Tipografia — USE EXATAMENTE ESTAS FONTES

Importar via Google Fonts:

```
https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Crimson+Pro:ital,wght@0,400;0,600;1,400&family=Space+Mono:wght@400;700&display=swap
```

| Fonte         | Uso                                        |
|---------------|--------------------------------------------|
| Bebas Neue    | Títulos, nomes de produtos, botões, hero   |
| Crimson Pro   | Corpo, descrições, texto corrido           |
| Space Mono    | Preços, tags, categorias, labels, metadata |

**Escalas:**

- Hero headline: Bebas Neue 72–96px, letter-spacing 0.04em
- Títulos de seção (h1): Bebas Neue 48px
- Nomes de produto (h2): Bebas Neue 32px
- Preços: Space Mono 20px bold, cor `#C0BDB8`
- Corpo: Crimson Pro 18px, line-height 1.7
- Labels/tags: Space Mono 11px maiúsculas

---

## Componentes — especificações obrigatórias

### Navbar

- Fixa no topo, full-width
- Fundo `#0D0D0D` + `backdrop-filter: blur(12px)` + borda inferior sutil
- Esquerda: logo + "CANGA STORE" em Bebas Neue
- Centro (desktop): links Início · Catálogo · Sobre · Contato — Crimson Pro, hover vermelho
- Direita: botão verde com ícone WhatsApp
- Mobile: hamburger, logo centralizado

### Hero (100vh)

- Fundo `#0D0D0D` com vinheta vermelha sutil em um dos lados + textura de ruído granulado
- Logo grande da marca (centralizado ou levemente deslocado à esquerda)
- Headline em 3 linhas Bebas Neue enorme:
  - **"PRATAS"** — cor `#C0BDB8` (prata)
  - **"FEITAS À"** — cor `#F2F0EB` (branco)
  - **"MÃO"** — cor `#C0151A` (vermelho)
- Subtítulo: Crimson Pro itálico 20px — *"Joias artesanais com identidade nordestina"*
- Dois CTAs:
  1. Botão preenchido vermelho `#C0151A`: "VER CATÁLOGO"
  2. Botão outlined verde com ícone WhatsApp: "FALAR NO WHATSAPP"
- Elemento decorativo: duas facas cruzadas em SVG monocromático, opacidade baixa, atrás do texto

### Card de produto

- Fundo `#1C1C1C`, borda `1px rgba(192,189,184,0.12)`
- Hover: borda `rgba(192,189,184,0.35)` + `translateY(-4px)` + sombra sutil
- Imagem quadrada topo (aspect-ratio 1/1, object-fit cover), zoom no hover (scale 1.04)
- Badge categoria: Space Mono 10px maiúsculas, cor `#888884`
- Nome: Bebas Neue 24px, `#F2F0EB`
- Descrição: Crimson Pro 15px, `#888884`, máximo 2 linhas
- Preço: Space Mono 18px bold, `#C0BDB8`
- Botão full-width verde: ícone WhatsApp + "ENVIAR NO WHATSAPP" em Bebas Neue

### Botão WhatsApp (padrão global)

- Fundo `#25D366`, texto branco, Bebas Neue, letter-spacing 0.05em
- Ícone SVG do WhatsApp à esquerda
- Hover: fundo `#1DA851` + `translateY(-2px)`
- Link: `https://wa.me/55XXXXXXXXXXX?text=[mensagem pré-escrita codificada]`
- Mensagem padrão: *"Olá! Tenho interesse no produto [NOME] (R$ [PREÇO]). Poderia me dar mais informações?"*

### Catálogo

- Título "CATÁLOGO" Bebas Neue 48px + linha decorativa vermelha abaixo
- Filtros: pílulas — Todos · Anéis · Correntes · Pulseiras · Brincos · Pingentes · Conjuntos
  - Ativo: fundo `#C0151A`; inativo: outlined `#C0BDB8`
- Grid: `repeat(auto-fill, minmax(280px, 1fr))`

### Página de detalhe do produto

- Desktop 2 colunas: imagem (60%) + info (40%)
- Mobile: empilhado, botão WhatsApp fixo no bottom
- Galeria: imagem principal + miniaturas abaixo
- Tags: chips outlined — "✦ PRATA 925" · "✦ FEITA À MÃO" · "✦ Xg" em Space Mono
- Preço: Space Mono 28px bold, `#C0BDB8`
- Botão WhatsApp: full-width, proeminente, 56px altura
- Botão voltar: outlined vermelho "← VOLTAR AO CATÁLOGO"

### Seção Sobre

- 2 colunas: texto à esquerda, logo grande à direita (fundo `#161616`, borda esquerda vermelha)
- Título "A NOSSA HISTÓRIA" Bebas Neue 48px
- Diferenciais com marcador ✦ vermelho: Prata 925 · Feita à mão · Identidade nordestina · Entrega BR

### Footer

- Fundo `#0D0D0D`, borda superior `1px #333`
- Seção de contato acima: fundo `#161616`, botão WhatsApp grande e centralizado
- 3 colunas: logo+tagline · links rápidos · redes sociais
- Rodapé: "© 2025 Canga Store · Todos os direitos reservados" — Space Mono, cor muted

---

## Elementos decorativos

- Motivos recorrentes: facas cruzadas, estrela de 4 pontas ✦ (do chapéu do logo)
- Divisores de seção: linha fina `#333` com `◆` ao centro
- Bullet/marcador de lista: `✦`
- Textura de ruído (noise grain) sutil nos fundos, opacidade 3–6%
- Nunca usar ícones de font-library — apenas SVG inline

---

## Responsividade

- Mobile-first
- Navbar: hamburger abaixo de 768px
- Grid produtos: 1 col mobile → 2 col tablet → 3–4 col desktop
- Filtros: scroll horizontal sem quebra de linha no mobile
- Hero: fonte escala para ~56px mobile
- Detalhe: empilhado mobile, botão WhatsApp fixo no bottom

---

## Animações

- Entrada de página: logo fade + scale 0.95→1 (400ms ease-out)
- Headline hero: linhas entram de baixo (translateY 20px→0), stagger 80ms por linha
- Cards: fade + slide-up ao entrar no viewport (Intersection Observer)
- Botões: scale 0.97 no press
- Transições: 150–400ms, ease-out nas entradas, ease-in nas saídas
- Respeitar `prefers-reduced-motion`

---

## Rotas

| Rota               | Descrição                          |
|--------------------|------------------------------------|
| `/`                | Hero + destaques                   |
| `/catalogo`        | Catálogo completo com filtros      |
| `/produto/:slug`   | Detalhe do produto                 |
| `/sobre`           | História da marca                  |
| `/contato`         | Contato / WhatsApp                 |

---

## Dados

- Arquivo: `src/data/products.json`
- Config WhatsApp: `src/config/site.ts` (substituir número real)

---

*Consulte também [`DESIGN.md`](./DESIGN.md) para tokens CSS, modelo de dados JSON e stack técnica.*
