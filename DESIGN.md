# VAREN — Design System

> Warm cream, raw stone and dark espresso in soft window light. Calm, tactile, niche. On phones it behaves like an iPhone app.

## 1. Principles
1. **Daylight first.** Cream pages in soft window light (`sunlight` utility); espresso velvet only for a few deep sections (manifesto, footer).
2. **Typography carries luxury.** Few elements, set precisely; large serif, small spaced capitals.
3. **Asymmetry with intent.** Editorial offsets, never random.
4. **Materials:** cream, stone, espresso velvet (`velvet`, `velvet-royal`). Products sit on raised cream cards (`card` utility). Frosted glass is reserved for app chrome (header, tab bar, sticky bars). No badges or emojis.
6. **Apple-grade interaction.** Softly rounded buttons (14 px), 20 px rounded cards, iOS tab bar and bottom sheets on phones, home-screen install.
5. **Motion that breathes.** Apple-like: physical easing, scroll-linked, never hijacking.

## 2. Colour

| Token | Hex | Use |
|---|---|---|
| `cream` | `#F4EFE7` | Page background |
| `card` | `#F9F6F0` | Raised product cards |
| `linen` | `#EBE3D7` | Panels, photo placeholders |
| `espresso` | `#2E211B` | Text, primary buttons, deep sections |
| `umber` | `#4A342A` | Secondary dark |
| `sand` | `#CDB79A` | Accents on dark |
| `bronze` | `#7A5C42` | Accent text on cream (5.3:1) |
| `stone` | `#6B6057` | Muted text on cream (5.4:1) |
| `taupe` | `#A89A8B` | Muted labels |

Rhythm on the homepage: **cream hero → cream collection cards → espresso velvet → cream → … → espresso footer.**

## 3. Typography

| Role | Latin | Arabic |
|---|---|---|
| Display | **Cormorant Garamond** 400/500/600, roman + italic | **Amiri** — classical Naskh with calligraphic contrast |
| Body / UI | **Jost** 300/400/500 | **IBM Plex Sans Arabic** 300/400/500 |

- Headlines: `clamp()` fluid sizes, leading 0.92–1.05, tracking −0.01 to −0.02em.
- Eyebrows: 11 px, 0.32em tracking, uppercase (Arabic: no tracking, 13 px, no case).
- Italic Bodoni is used for the second line of key headlines (Latin only — Arabic stays upright).
- Arabic body line-height is raised to 1.8.
- Fonts are self-hosted via `next/font` (no layout shift); Arabic faces are not preloaded on English pages.

### Wordmark
`src/components/brand/Wordmark.tsx` — drawn geometry, not a font. High-contrast didone capitals, 0.42em-equivalent spacing. **Signature detail:** the A has no crossbar; a small lozenge floats in its place. The lozenge-A is the monogram (favicon, manifesto mark). The wordmark is never mirrored in RTL.

## 4. Layout
- Container: max 96 rem; gutters 20 / 40 / 64 px.
- 12-column grid on desktop; editorial slots (e.g. collection 7 + 4 with a 14 rem drop).
- Vertical rhythm: sections 96 px mobile → 160–208 px desktop.
- Media and cards: 20 px radius (`--radius-card`); buttons and chips: pills. Hairlines at 10–15 % opacity.
- Phones: bottom tab bar (Home · Shop · Discover · Saved · Bag), safe-area aware; body reserves `--tabbar-h`.

## 5. Components
| Component | File |
|---|---|
| Header (overlay → solid; hides on scroll-down, returns on scroll-up) | `components/layout/Header.tsx` |
| Mobile menu (full-screen, staggered serif links) | same |
| Cart: side drawer on desktop, draggable bottom sheet on phones | `components/commerce/CartDrawer.tsx` |
| Tab bar (iOS-style, phones/tablets) | `components/layout/TabBar.tsx` |
| Search overlay (live EN/AR search, Arabic normalisation) | `components/commerce/SearchOverlay.tsx` |
| Product card (hover scale + light sweep, quick add, wishlist) | `components/product/ProductCard.tsx` |
| Photo slot (velvet placeholder → real photo when registered) | `components/art/PhotoSlot.tsx` |
| Product stage / thumb (4 views per product) | `components/art/ProductStage.tsx` |
| Fragrance pyramid (clip-path tabs, keyboard arrows) | `components/product/FragrancePyramid.tsx` |
| Bundle builder | `components/commerce/BundleBuilder.tsx` |
| Buttons | `btn` + `btn-solid-light / -dark`, `btn-ghost-light / -dark` utilities in `globals.css` |

## 6. Motion
Library: `motion` (Framer Motion) with `LazyMotion` + `MotionConfig reducedMotion="user"`.

| Token | Value | Use |
|---|---|---|
| `EASE.out` | `cubic-bezier(.16,1,.3,1)` | Reveals, image scales |
| `EASE.apple` | `cubic-bezier(.25,.1,.25,1)` | Header, overlays |
| `SPRING.drawer` | stiffness 260, damping 34 | Cart drawer, sticky bar |
| Durations | 0.35 / 0.8 / 1.2 / 1.8 s | fast / base / slow / cinematic |

Signature moments:
- **Hero:** centred headline lines lift from masks; the campaign photograph rises and scales to full size as you scroll (scroll-linked, not hijacked).
- **Ritual:** Apple-style pinned sequence (300 vh) — steps advance with scroll while visuals cross-fade.
- **Manifesto:** words illuminate as you read (scroll-linked opacity).
- **Collection lookbook:** parallax numerals behind each chapter.
- Reduced motion: all transforms removed, fades only; CSS animations disabled.

## 7. Imagery
No drawn product art. Every image position is a **photo slot**: a navy velvet (or white) plate with viewfinder corners, the fragrance numeral and the shot id (e.g. `N° 04 · Front`, `Hero · Campaign`). Register a file in `src/lib/data/assets.ts` and the slot becomes an optimized photograph. Shot briefs: `docs/IMAGE_PROMPTS.md`.

## 8. Accessibility
- Skip link, landmarks, one `h1` per page, breadcrumb on PDP.
- Focus ring: 1 px silver, 3 px offset. Dialogs trap focus and close on Esc.
- Tabs/radio patterns for families, bundles and pyramid layers; `aria-live` on search, results, bag.
- Touch targets ≥ 44 px. Mobile tested at 390 px with no horizontal overflow in EN and AR.
