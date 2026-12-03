# VAREN — Design System

> A private architectural residence between Milan and Dubai, lit for a fragrance campaign.

## 1. Principles
1. **Cinema, then calm.** Dark, sensory openings resolve into warm ivory reading spaces.
2. **Typography carries luxury.** Few elements, set precisely; large serif, small spaced capitals.
3. **Asymmetry with intent.** Editorial offsets, never random.
4. **Material honesty.** Stone, metal, cream — rendered, not decorated. No glassmorphism, no gradients-for-their-own-sake, no rounded "cards everywhere", no badges or emojis.
5. **Motion that breathes.** Apple-like: physical easing, scroll-linked, never hijacking.

## 2. Colour

| Token | Hex | Use |
|---|---|---|
| `obsidian` | `#101010` | Cinematic sections, primary buttons on light |
| `ivory` | `#F4F0E8` | Reading surfaces, primary buttons on dark |
| `bronze` | `#B69A70` | Eyebrows, rules, focus, accents (sparingly) |
| `espresso` | `#261C17` | Secondary dark surface (Art of Scent, values) |
| `stone` | `#A29D94` | Muted labels |
| derived | `ivory-deep #EBE5D9`, `bronze-deep #8A7150`, `bronze-light #D2BC96`, `ash #6F6A62` | Text on ivory meets WCAG AA (`ash` 5.0:1 on ivory) |

Rhythm on the homepage: **dark → ivory → espresso → ivory → obsidian → obsidian → obsidian → ivory-deep → obsidian footer.**

## 3. Typography

| Role | Latin | Arabic |
|---|---|---|
| Display | **Bodoni Moda** (optical size axis, roman + italic) | **Amiri** — classical Naskh with calligraphic contrast |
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
- Square corners everywhere. Hairlines at 10–15 % opacity.

## 5. Components
| Component | File |
|---|---|
| Header (overlay → solid; hides on scroll-down, returns on scroll-up) | `components/layout/Header.tsx` |
| Mobile menu (full-screen, staggered serif links) | same |
| Cart drawer (spring, focus-trapped, RTL-aware side) | `components/commerce/CartDrawer.tsx` |
| Search overlay (live EN/AR search, Arabic normalisation) | `components/commerce/SearchOverlay.tsx` |
| Product card (hover scale + light sweep, quick add, wishlist) | `components/product/ProductCard.tsx` |
| Product stage (4 art-directed views per product) | `components/art/ProductStage.tsx` |
| Jar render (parametric, per-packaging metal + colour) | `components/art/Jar.tsx` |
| Material studies (cream, marble, travertine, amber, smoke) | `components/art/Textures.tsx` |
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
- **Hero:** light rises on the arch, jar emerges from blur, headline lines lift from masks; on scroll the jar scales and the arch light dims (scroll-linked, not hijacked).
- **Ritual:** Apple-style pinned sequence (300 vh) — steps advance with scroll while visuals cross-fade.
- **Manifesto:** words illuminate as you read (scroll-linked opacity).
- **Collection lookbook:** parallax numerals behind each chapter.
- Reduced motion: all transforms removed, fades only; CSS animations disabled.

## 7. Imagery
All current imagery is **code-rendered concept art** (SVG + filter lighting) — consistent proportions, palette and branding across products; zero network weight. Every visual is labelled "Concept render". Replace with photography through `src/lib/data/assets.ts`; prompts are in `docs/IMAGE_PROMPTS.md`.

## 8. Accessibility
- Skip link, landmarks, one `h1` per page, breadcrumb on PDP.
- Focus ring: 1 px bronze, 3 px offset. Dialogs trap focus and close on Esc.
- Tabs/radio patterns for families, bundles and pyramid layers; `aria-live` on search, results, bag.
- Touch targets ≥ 44 px. Mobile tested at 390 px with no horizontal overflow in EN and AR.
