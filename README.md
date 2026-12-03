# VAREN — Fragrance Beyond the Bottle

Luxury e-commerce for VAREN, a men's fine-fragrance body-cream house for the UAE and the GCC. Bilingual (English / Arabic with full RTL), mobile-first, running in **demo mode** on a centralized catalogue with a ready Shopify adapter.

- Strategy: [`PRODUCT.md`](PRODUCT.md)
- Design system: [`DESIGN.md`](DESIGN.md)
- Integrations and credentials: [`docs/INTEGRATIONS.md`](docs/INTEGRATIONS.md)
- Photography prompts: [`docs/IMAGE_PROMPTS.md`](docs/IMAGE_PROMPTS.md)

## Stack
Next.js 16 (App Router, Turbopack) · TypeScript · Tailwind CSS 4 · Motion (Framer Motion) · next/font · no paid services required.

## Quick start
```bash
npm install
cp .env.example .env.local   # optional — everything works without it
npm run dev                  # http://localhost:3000  (redirects to /en or /ar)
```

| Script | |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build (static pages for both locales) |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript |

## Project map
```
src/
  app/
    [locale]/            en | ar — every page (layout sets lang + dir)
    api/                 checkout · newsletter · orders/track · webhooks/shopify
    sitemap.ts robots.ts icon.svg
  proxy.ts               locale negotiation (cookie → Accept-Language → en)
  components/
    art/                 PhotoSlot + ProductStage (photo placeholders until photography)
    brand/               Wordmark + Monogram
    home/                homepage sections
    product/             card, detail, pyramid, related
    commerce/            cart drawer, search overlay, bundle builder, qty
    pages/               route views (shop, finder, story, checkout…)
    layout/ ui/ motion/ analytics/
  lib/
    data/products.ts     ← edit products here (single source of truth)
    data/bundles.ts      ← sets
    data/assets.ts       ← plug in real photography
    config/store.ts      ← currencies, shipping zones, policies, contacts
    i18n/                dictionaries (en.ts, ar.ts), provider
    commerce/            adapter interface, demo, Shopify, fulfilment stubs
    state/               cart, wishlist, consent, UI (localStorage-persisted)
```

## Editing content
- **Products, notes, prices, packaging colours:** `src/lib/data/products.ts`
- **All copy (EN/AR):** `src/lib/i18n/dictionaries/en.ts` and `ar.ts` (AR is type-checked against EN, so a missing translation fails the build)
- **Shipping / tax / returns / currencies:** `src/lib/config/store.ts` (`null` renders as "Pending confirmation")

## Honest by design
Demo mode never fakes commerce: checkout, accounts, order tracking, newsletter and promo codes all explain that they are not connected yet, and no order or payment is ever simulated. Product claims are limited to the brief; ingredients are "Pending confirmation"; no reviews, counts, scarcity or discounts are shown.

## Deploying (Vercel)
1. Push this repo to GitHub and import it in Vercel (framework preset: Next.js). No build settings needed.
2. Add environment variables from `.env.example` as they become available. At minimum for a preview: none.
3. Keep `NEXT_PUBLIC_ALLOW_INDEXING` unset until launch (robots.txt disallows indexing).
4. To go live with Shopify: set the Shopify variables + `COMMERCE_PROVIDER=shopify` + `NEXT_PUBLIC_CHECKOUT_ENABLED=true`, then follow `docs/INTEGRATIONS.md`.

> Do not deploy publicly, buy services, or enable live payments without the founder's approval.

## Quality checks run
- `eslint` — 0 problems · `tsc --noEmit` — clean · `next build` — 53 static pages.
- Visual checks at 1440 px and 390 px in English and Arabic; no horizontal overflow on any route.
- `prefers-reduced-motion` respected (Motion `reducedMotion="user"` + CSS).
