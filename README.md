# Canga Store

Site estático de divulgação — joias em prata 925 com identidade nordestina. Projeto UC3.

## Documentação de design

- **[INSTRUCOES-PROJETO.md](./INSTRUCOES-PROJETO.md)** — guia em português (cores, tipografia, componentes)
- **[DESIGN.md](./DESIGN.md)** — especificação técnica completa (inglês)

## Stack

React 19 · TypeScript · Vite · React Router

## Como rodar

```bash
npm install
npm run dev
```

## Configuração

1. **WhatsApp:** edite o número em `src/config/site.ts`
2. **Produtos:** edite `src/data/products.json`
3. **Logo:** `public/images/logo.png`

## Scripts

| Comando | Descrição |
|---------|-----------|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Build de produção |
| `npm run preview` | Preview do build |
| `npm run lint` | ESLint |
