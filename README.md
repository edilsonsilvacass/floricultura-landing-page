# Flora Jardim 🌷

Landing page moderna para uma floricultura, desenvolvida com **React, Next.js, TypeScript e Tailwind CSS**. Apresenta flores, buquês, plantas, vasos, terra e produtos de jardinagem em uma experiência limpa, sofisticada e responsiva.

![Next.js](https://img.shields.io/badge/Next.js-15-000000?style=flat-square&logo=next.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)

## ✨ Sobre o projeto

Uma página de vendas fictícia para a **Flora Jardim**, com identidade visual inspirada em natureza, modernidade e elegância. O projeto foi pensado desde o início para evoluir para um e-commerce completo, com dados mockados e estado de carrinho organizados para futura integração com uma API/backend.

### Nota sobre Next.js + Vite

O enunciado pedia avaliar a combinação **Next.js + Vite**. Eles não são compatíveis como stack única: o Next.js possui compilador e sistema de roteamento próprios (webpack/turbopack + App Router), enquanto o Vite é um bundler alternativo. Forçar o Vite dentro do Next.js exigiria substituir partes centrais do framework. A decisão foi seguir a **configuração recomendada pelo próprio Next.js** (App Router + Turbopack-style build via `next build`), priorizando uma arquitetura moderna e funcional.

## 🚀 Tecnologias

- **Next.js 15** — App Router, SSR/SSG e otimização de imagens
- **React 19**
- **TypeScript 5** — tipagem consistente em todo o projeto
- **Tailwind CSS 4** — design system via tokens CSS (`@theme`)
- **next/font** — tipografia otimizada (Inter + Playfair Display)

## 🧭 Funcionalidades

- **Header sticky** com navegação e menu responsivo no mobile
- **Hero section** impactante com CTA e confiança visual
- **Categorias** em cards com imagem e destaque
- **Catálogo de produtos** com dados mockados
- **Filtro por categoria** funcionando 100% no frontend
- **Carrinho funcional** (drawer) — adicionar, remover, alterar quantidade, subtotal e total
- **Sobre nós** com indicadores (experiência, clientes, espécies, entrega)
- **Benefícios** e **depoimentos** de clientes
- **Newsletter** com validação de e-mail no frontend
- **SEO**: metadata, Open Graph, Twitter Card, sitemap, robots.txt, JSON-LD e favicon customizado
- **Acessibilidade**: HTML semântico, skip link, foco visível, ARIA quando necessário, `prefers-reduced-motion`
- **Responsividade** validada em 320, 375, 768, 1024 e 1440px sem overflow horizontal

## 📁 Estrutura do projeto

```text
src/
├── app/                    # App Router (layout, página, SEO, sitemap, robots, OG image)
│   ├── globals.css         # Tokens de design e estilos base (Tailwind 4)
│   ├── layout.tsx
│   ├── page.tsx
│   ├── icon.svg            # Favicon
│   ├── opengraph-image.tsx # Imagem social dinâmica
│   ├── robots.ts
│   └── sitemap.ts
├── components/
│   ├── cart/               # CartDrawer, CartItemRow
│   ├── home/               # Hero, Categories, Products, About, Benefits, Testimonials, Newsletter
│   ├── layout/             # Header, Footer
│   ├── ui/                 # Button, SectionHeading, icons
│   ├── CategoryCard.tsx
│   ├── ProductCard.tsx
│   ├── ProductCatalog.tsx  # Filtro + grade de produtos (client)
│   └── ProductGrid.tsx
├── context/
│   └── CartProvider.tsx    # Estado global do carrinho
├── data/                   # categories, products, testimonials (mockados)
├── hooks/
│   └── useCart.ts
├── types/
│   └── index.ts            # Product, Category, CartItem, Testimonial...
└── utils/                  # format (moeda), categories (nome por slug)
```

## ▶️ Como executar

> Requisito: **Node.js 20.18 ou superior** (Next.js 15). Neste ambiente foi utilizado Node 24 LTS.

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

## 🏗️ Como fazer build

```bash
npm run build      # build de produção (com type-check)
npm start          # serve o build em http://localhost:3000
```

## ✅ Qualidade

```bash
npm run lint       # ESLint (next/core-web-vitals + next/typescript)
```

## 📸 Screenshots

Screenshots estão disponíveis na pasta `screenshots/` (quando adicionados). O projeto também gera uma imagem Open Graph dinâmica em `/opengraph-image`.

## 🔮 Melhorias futuras

- Página de detalhe do produto (`/produtos/[id]`)
- Checkout com pagamento real (integração com API)
- Busca com filtros combinados (categoria + preço)
- Persistência do carrinho em `localStorage`
- Integração da newsletter com serviço de e-mail
- CMS para gerenciar produtos e categorias
- PWA e otimizações de performance avançadas

## 📄 Licença

Projeto fictício para fins de estudo e portfólio.
