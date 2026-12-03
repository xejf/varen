# VAREN — Product Strategy

**Fragrance Beyond the Bottle.**

## 1. Positioning

VAREN is a men's luxury body-care house that composes body creams the way niche perfumers compose fragrances — with a top, a heart and a base. It sits between fine fragrance (Tom Ford Private Blend, Xerjoff, MFK) and premium grooming (Aesop, Le Labo body care), and owns one idea: **scent that starts on the skin as a daily ritual.**

| | |
|---|---|
| Category | Fragrance body cream, 200 ml |
| Audience | Men 18–45 in the UAE, KSA and the GCC; niche-fragrance enthusiasts; grooming, fashion and lifestyle-led buyers |
| Price | AED 139–149 per jar; sets AED 239 / 329 / 599 |
| Tone | Quiet confidence. Editorial, sensory, never boastful. |
| Languages | English and Arabic (full RTL), equal in craft |

## 2. Collection I (concept)

| N° | Name | Family | Notes (top / heart / base) | Packaging | AED |
|---|---|---|---|---|---|
| 01 | Crimson Amber | Amber Floral | Saffron / Jasmine / Amber, Cedarwood | Deep burgundy & bronze | 139 |
| 02 | Imperial Woods | Woody Fresh | Pineapple, Bergamot / Birch / Musk | Obsidian black & silver | 139 |
| 03 | Golden Tobacco | Gourmand Tobacco | Cinnamon / Tobacco, Honey / Vanilla | Dark espresso & antique gold | 139 |
| 04 | Midnight Oud | Oriental Oud | Incense / Rose / Oud, Amber | Matte black & bronze | 149 |
| 05 | Royal Velvet | Woody Aromatic | Apple, Cardamom / Vanilla / Sandalwood | Midnight navy & champagne gold | 139 |

All five live in one editable file: `src/lib/data/products.ts`. The pyramid split (which note is top/heart/base) is an editorial proposal and should be confirmed with the perfumer.

### What we deliberately do NOT claim
These are **concept products**. The site never states that they are manufactured, tested, certified, dermatologically or clinically proven, long-lasting, or reviewed. Specifically:

- Ingredients (INCI) → `null` → shown as **"Pending confirmation"**.
- Longevity / projection → not published (FAQ explains why).
- Reviews, ratings, customer counts, scarcity, "bestseller", discounts → none exist.
- Product structured data (JSON-LD) is emitted **only** when a product's `status` becomes `"available"`.
- Image positions are photo placeholders labelled **"Photograph to come"** — no drawn or faked product imagery.

## 3. Experience map

| Route | Purpose |
|---|---|
| `/[en|ar]` | Campaign homepage: hero → collection → art of scent → family discovery → ritual → signature sets → manifesto → newsletter |
| `/shop` | Catalogue with family filter, search, sort; sets |
| `/collection` | Editorial lookbook, one chapter per fragrance |
| `/product/[slug]` | PDP: gallery, purchase, interactive pyramid, details, related, sticky mobile bar |
| `/bundles` | Signature Duo / Trio / Complete Collection builder |
| `/scent-finder` | 5-question private consultation with explained recommendation |
| `/story` | Brand story and values |
| `/search`, `/wishlist`, `/account`, `/track`, `/checkout` | Commerce utilities (honest "not connected" states) |
| `/care/[shipping|returns|contact|faq|privacy|terms]` | Customer care |

## 4. Conversion principles
1. **Product within one scroll** — the collection follows the hero immediately.
2. **Quick add everywhere** a product appears (cards, discovery, finder, lookbook).
3. **Guided choice** for the undecided: family discovery and the Scent Finder both end in a direct add-to-bag.
4. **Sets raise AOV** without fake discounts — the "if bought individually" line is computed from real prices.
5. **Mobile-first purchase**: sticky add-to-bag, thumb-reach controls, 44 px+ targets, swipe galleries.
6. **Trust through honesty**: every unconfigured integration explains itself instead of pretending.

## 5. Business model readiness
Private-label dropshipping / third-party fulfilment via Shopify. See `docs/INTEGRATIONS.md` for the exact credentials and supplier data required. Configurable (and currently `pending`): shipping zones & rates, delivery estimates, VAT handling, return window, payment methods, COD, per-market pricing (SAR, KWD, QAR, BHD, OMR) — all in `src/lib/config/store.ts`.

## 6. Open decisions for the founder
- Confirm pyramid placement and final formulas with the manufacturer.
- Supplier / fulfilment partner and SLAs (drives shipping + returns copy).
- Payment stack: Shopify Payments availability in UAE vs. Checkout.com / Tap; BNPL (Tabby, Tamara); COD.
- VAT registration and whether prices are VAT-inclusive.
- Domain, support email and WhatsApp Business number.
- Commission campaign photography (prompts ready in `docs/IMAGE_PROMPTS.md`).
