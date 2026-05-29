# DESIGN.md — Canga Store

> Guia em português para implementação: [`INSTRUCOES-PROJETO.md`](./INSTRUCOES-PROJETO.md)

## Project Overview

**Canga Store** is a silver jewelry e-commerce landing page. The store specializes in handcrafted silver pieces with a bold, northeastern Brazilian cultural identity — inspired by the cangaceiro aesthetic. The site is fully static (no backend, no database). Products are stored in a local JSON file. The primary conversion action is sending a WhatsApp message with a pre-written inquiry.

---

## Brand Identity

### Logo
- Central character: stylized cangaceiro silhouette wearing a characteristic leather hat with star ornaments and round dark glasses
- Two crossed knives/machetes beneath the figure
- Typography: bold condensed caps — "CANGA STORE"
- Enclosed in a circular badge with a thick white border

### Personality
- Bold, raw, artisanal
- Northeast Brazilian cultural pride
- Premium but accessible — handmade craftsmanship, not mass production
- Rebellious luxury: quality silver with an edge

### Voice & Tone
- Direct, confident, proud
- Short punchy phrases
- Never corporate. Always human.

---

## Color System

```css
:root {
  /* Primary palette — extracted from logo */
  --color-brand-red:     #C0151A;   /* logo background red */
  --color-brand-black:   #0D0D0D;   /* near-black for backgrounds */
  --color-brand-white:   #F2F0EB;   /* warm off-white */
  --color-brand-silver:  #C0BDB8;   /* silver/metallic neutral */
  --color-brand-gray:    #B0AEAB;   /* muted mid-gray */

  /* Semantic tokens */
  --bg-primary:          var(--color-brand-black);
  --bg-surface:          #161616;
  --bg-card:             #1C1C1C;
  --text-primary:        var(--color-brand-white);
  --text-muted:          #888884;
  --text-silver:         var(--color-brand-silver);
  --accent-red:          var(--color-brand-red);
  --accent-red-hover:    #E01A20;
  --border-subtle:       rgba(192,189,184,0.12);
  --border-strong:       rgba(192,189,184,0.35);

  /* WhatsApp CTA */
  --whatsapp-green:      #25D366;
  --whatsapp-green-hover:#1DA851;
}
```

**Dark mode is the default.** The brand color red is used exclusively for CTAs, highlights, and accent moments — never as a background for full sections.

---

## Typography

```css
/* Import via Google Fonts */
@import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Crimson+Pro:ital,wght@0,400;0,600;1,400&family=Space+Mono:wght@400;700&display=swap');

:root {
  --font-display:  'Bebas Neue', sans-serif;      /* Headlines, product names, hero */
  --font-body:     'Crimson Pro', serif;           /* Body copy, descriptions */
  --font-mono:     'Space Mono', monospace;        /* Prices, tags, labels */
}
```

### Type Scale
| Token           | Font          | Size    | Weight | Use                         |
|-----------------|---------------|---------|--------|-----------------------------|
| `--t-hero`      | Bebas Neue    | 72–96px | 400    | Hero headline               |
| `--t-h1`        | Bebas Neue    | 48px    | 400    | Section titles              |
| `--t-h2`        | Bebas Neue    | 32px    | 400    | Product names, card titles  |
| `--t-price`     | Space Mono    | 20px    | 700    | Prices                      |
| `--t-body`      | Crimson Pro   | 18px    | 400    | Descriptions                |
| `--t-label`     | Space Mono    | 11px    | 400    | Tags, categories, metadata  |
| `--t-cta`       | Bebas Neue    | 18px    | 400    | Buttons                     |

Letter-spacing for Bebas Neue headlines: `0.04em`. Crimson Pro body: `0.01em`.

---

## Spacing & Layout

```css
:root {
  --space-xs:   4px;
  --space-sm:   8px;
  --space-md:   16px;
  --space-lg:   24px;
  --space-xl:   40px;
  --space-2xl:  64px;
  --space-3xl:  96px;

  --radius-sm:  4px;
  --radius-md:  8px;
  --radius-lg:  16px;
  --radius-pill: 999px;

  --container-max: 1280px;
  --container-padding: clamp(16px, 5vw, 80px);

  --grid-products: repeat(auto-fill, minmax(280px, 1fr));
}
```

---

## Component Library

### 1. Navigation Bar (`<Navbar>`)
- Fixed top, full-width
- Background: `--bg-primary` with `backdrop-filter: blur(12px)` + subtle bottom border
- Left: Logo (image + "CANGA STORE" in Bebas Neue)
- Center (desktop): navigation links — Início · Catálogo · Sobre · Contato
- Right: WhatsApp icon button (green) + optional cart icon (future)
- Mobile: hamburger menu, logo centered
- On scroll: slight shadow appears

### 2. Hero Section (`<Hero>`)
- Full viewport height (`100vh`)
- Background: dark with subtle red vignette on one side OR a texture overlay (noise grain)
- Large logo centered or offset left
- Headline: 2–3 lines in Bebas Neue, large
  - Line 1: "PRATAS" (silver color)
  - Line 2: "FEITAS À" (white)
  - Line 3: "MÃO" (red accent)
- Subtext in Crimson Pro italic: "Joias artesanais com identidade nordestina"
- Two CTAs:
  - Primary: "Ver Catálogo" → scrolls to catalog (red background button)
  - Secondary: "Falar no WhatsApp" → opens WhatsApp (green icon + text, outlined style)
- Decorative element: subtle crossed-knife SVG or texture behind text

### 3. Product Card (`<ProductCard>`)
```
┌─────────────────────────────┐
│  [CATEGORIA]                │  ← Space Mono label, muted color
│                             │
│  ┌─────────────────────┐    │
│  │                     │    │
│  │    [FOTO PRATA]     │    │  ← aspect-ratio: 1/1, object-fit: cover
│  │                     │    │
│  └─────────────────────┘    │
│                             │
│  NOME DO PRODUTO            │  ← Bebas Neue h2
│  Breve descrição...         │  ← Crimson Pro body, 2 lines max
│                             │
│  R$ 000,00                  │  ← Space Mono, silver color
│                             │
│  [  ENVIAR NO WHATSAPP  ]   │  ← Full-width green button
└─────────────────────────────┘
```
- Background: `--bg-card`
- Border: `1px solid var(--border-subtle)`
- Hover state: border becomes `--border-strong`, subtle lift (`translateY(-4px)`), shadow
- Image hover: slight zoom (`scale(1.04)`) with overflow hidden
- WhatsApp button: always visible, green background, opens link with pre-written message

### 4. Catalog Section (`<Catalog>`)
- Section title: "CATÁLOGO" in Bebas Neue
- Filter bar: pill buttons for categories (All · Anéis · Correntes · Pulseiras · Brincos · etc.)
  - Active filter: red background; inactive: outlined
- Product grid: CSS Grid with `--grid-products`
- Empty state if filter returns nothing: simple centered message

### 5. Product Detail Page / Modal (`<ProductDetail>`)
- Opens as a full-page overlay OR a new route (`/produto/:id`)
- Layout: 2-col on desktop (image left, info right), stacked on mobile
- Image: large, high-quality, optional image gallery (thumbnails below)
- Right column:
  - Category label (Space Mono, muted)
  - Product name (Bebas Neue, large)
  - Description (Crimson Pro, full text)
  - Material info: "PRATA 925 · FEITA À MÃO" (Space Mono tags)
  - Price (Space Mono, large, silver)
  - **WhatsApp CTA button** (full-width, green, prominent)
  - Back button (outlined, red)
- Pre-written WhatsApp message format:
  ```
  Olá! Tenho interesse no produto *[NOME DO PRODUTO]* (R$ [PREÇO]).
  Poderia me dar mais informações?
  ```

### 6. WhatsApp Button (`<WhatsAppCTA>`)
```css
.btn-whatsapp {
  background: var(--whatsapp-green);
  color: #fff;
  font-family: var(--font-display);
  letter-spacing: 0.05em;
  padding: 14px 24px;
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  gap: 10px;
  transition: background 0.2s, transform 0.15s;
}
.btn-whatsapp:hover {
  background: var(--whatsapp-green-hover);
  transform: translateY(-2px);
}
```
- Icon: WhatsApp SVG icon on the left
- Text: "ENVIAR NO WHATSAPP"
- Link target: `https://wa.me/55XXXXXXXXXXX?text=[encoded message]`

### 7. About Section (`<About>`)
- Split layout: text left, logo/image right
- Text: origin story, craftsmanship values, brand personality
- Optional: small icon list (✦ Prata 925 · ✦ Feita à mão · ✦ Nordestina)

### 8. Footer (`<Footer>`)
- Dark background, minimal
- Logo (small) + tagline
- WhatsApp link (prominent)
- Social links (Instagram, etc.)
- Copyright: "© 2025 Canga Store. Todos os direitos reservados."

---

## Data Model (JSON)

### `products.json`
```json
[
  {
    "id": "001",
    "name": "Anel Cangaceiro",
    "slug": "anel-cangaceiro",
    "category": "Anéis",
    "price": 189.90,
    "description": "Anel em prata 925 com detalhes inspirados no chapéu do cangaceiro nordestino. Peça única, forjada à mão.",
    "material": "Prata 925",
    "weight": "8g",
    "available": true,
    "images": [
      "/images/products/anel-cangaceiro-1.jpg",
      "/images/products/anel-cangaceiro-2.jpg"
    ],
    "whatsappMessage": "Olá! Tenho interesse no *Anel Cangaceiro* (R$ 189,90). Poderia me dar mais informações?"
  }
]
```

### Categories (enum)
`"Anéis"` · `"Correntes"` · `"Pulseiras"` · `"Brincos"` · `"Pingentes"` · `"Conjuntos"`

---

## Iconography & Decorative Elements

- Use SVG icons throughout (no icon fonts)
- WhatsApp icon: official green brand icon
- Decorative motifs: crossed knives, star shapes (from logo), subtle leather texture pattern
- Section dividers: thin horizontal lines with a small diamond `◆` center ornament
- Bullet/list marker: `✦` (four-pointed star) — matches the logo hat ornaments

---

## Motion & Animation

### Page Load
- Logo fades in with subtle scale from 0.95 → 1 (`400ms ease-out`)
- Hero text lines stagger in from bottom (`translateY(20px)` → 0), each 80ms apart
- Product cards: fade + slide up on scroll (Intersection Observer)

### Interactions
- Product card hover: `translateY(-4px)` + border brightens + image zoom
- Button press: `scale(0.97)` → snap back
- Filter pill switch: smooth background color transition (`200ms`)
- Modal/detail open: overlay fades in, content slides up from bottom

### Principles
- All durations: 150–400ms
- Easing: `ease-out` for enters, `ease-in` for exits
- No animations on reduced-motion media query

---

## Responsive Breakpoints

```css
/* Mobile first */
--bp-sm:  480px;   /* large phones */
--bp-md:  768px;   /* tablets */
--bp-lg:  1024px;  /* small desktop */
--bp-xl:  1280px;  /* desktop */
```

### Key responsive behaviors
- **Navbar**: hamburger at `< 768px`
- **Hero**: font scales down, single-column at mobile
- **Product grid**: 1 col mobile → 2 col tablet → 3–4 col desktop
- **Product detail**: stacked (image top) on mobile → 2-col on desktop
- **Filter bar**: horizontal scroll on mobile (no wrap)

---

## Pages / Routes

| Route              | Component          | Description                          |
|--------------------|--------------------|--------------------------------------|
| `/`                | `LandingPage`      | Hero + Catalog + About               |
| `/produto/:slug`   | `ProductDetail`    | Full product page with WhatsApp CTA  |
| `/catalogo`        | `CatalogPage`      | Full catalog with filters            |

> **Note**: All routing is client-side (no backend). Use a single HTML file with JS hash routing OR a simple multi-page static setup.

---

## Technical Stack Recommendation

```
Framework:     Vanilla HTML/CSS/JS  OR  React (Vite)
Styling:       CSS custom properties (no Tailwind needed)
Data:          products.json (local import)
Routing:       Hash-based (#/produto/slug)  OR  React Router
WhatsApp:      wa.me deeplink with encodeURIComponent message
Images:        Local /images/  folder
Fonts:         Google Fonts CDN
Icons:         Inline SVG
Deploy:        GitHub Pages / Netlify / Vercel (static)
```

---

## Accessibility

- All images: descriptive `alt` text
- Color contrast: AA minimum (white/silver on dark backgrounds pass)
- Focus styles: visible red outline on interactive elements
- Semantic HTML: `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`
- WhatsApp links: `aria-label` describing the action

---

## SEO (Basic)

```html
<title>Canga Store | Pratas Artesanais Nordestinas</title>
<meta name="description" content="Joias em prata 925 feitas à mão com identidade nordestina. Anéis, correntes, pulseiras e mais. Compre direto pelo WhatsApp." />
<meta property="og:image" content="/images/og-canga-store.jpg" />
```

---

## File Structure

```
canga-store/
├── index.html
├── catalogo.html          (optional separate page)
├── assets/
│   ├── css/
│   │   └── main.css
│   ├── js/
│   │   ├── main.js
│   │   ├── products.js    (loads + renders products.json)
│   │   └── router.js      (optional hash router)
│   └── images/
│       ├── logo.png
│       └── products/
│           └── [product-photos]
├── data/
│   └── products.json
└── DESIGN.md
```

---

## Example WhatsApp Link Construction

```javascript
function buildWhatsAppLink(product) {
  const phone = "5511999999999"; // replace with actual number
  const message = `Olá! Tenho interesse no produto *${product.name}* (R$ ${product.price.toFixed(2).replace('.', ',')}). Poderia me dar mais informações?`;
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
```

---

## Design Inspiration Keywords (for AI generation)

`dark luxury`, `artisanal silver jewelry`, `northeastern Brazil`, `cangaço aesthetic`, `bold typography`, `editorial product photography`, `handcrafted`, `raw texture`, `crimson and black`, `silver metallic accents`, `brutalist elegance`

---

*Last updated: 2025 · Canga Store · All rights reserved*
