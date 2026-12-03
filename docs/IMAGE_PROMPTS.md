# VAREN — Photography & Image-Generation Prompts

The site ships with **photo slots** — velvet placeholders that print their shot id (e.g. `N° 04 · Front`, `Hero · Campaign`). Use the prompts below with your image model of choice or as a brief for a photographer, then register each file in `src/lib/data/assets.ts` under the same id (`productPhotos` for product views, `editorialPhotos` for the rest).

## Global art direction (prepend to every prompt)

> Niche luxury fragrance campaign photography, warm cream backdrop with soft window-light shadows falling diagonally, raw travertine stone blocks as plinths, occasional deep velvet fabric in the jar's colour, palette cream #F4EFE7, stone #EBE3D7, espresso #2E211B. Soft natural light. No other brands' bottles or logos, no people's faces, no text other than the VAREN logotype.

## Packaging spec (keep identical across all shots)

> A wide, low cylindrical 200 ml cosmetic jar, height-to-diameter ratio about 0.7, satin-matte coloured glass body, a tall brushed-metal screw lid (about 30 % of total height) with fine horizontal brushing, the word "VAREN" in widely letter-spaced high-contrast serif capitals blind-embossed on the lid top and printed small on the body front above the fragrance name, a short thin metallic rule between them, minimal label, no stickers.

| Fragrance | Body colour | Lid metal |
|---|---|---|
| 01 Crimson Amber | deep burgundy #4A0F17 | warm bronze |
| 02 Imperial Woods | obsidian black #161616 | brushed silver |
| 03 Golden Tobacco | dark espresso #2E1F16 | antique gold |
| 04 Midnight Oud | matte black #0F0F0F | bronze |
| 05 Royal Velvet | midnight navy #152038 | champagne gold |

## Product shots (×5 fragrances, 4 views each — matches the PDP gallery)

Slot ids: `N° 0X · Front / Campaign / Lid / Texture` → register as `"<product-id>:front|arch|lid|texture"`.

1. **front** (4:5, 2400×3000) — `[packaging spec, colour X / metal Y], centred, three-quarter front at eye level, standing on travertine stone block, velvet backdrop falling into darkness, single soft key light upper left, thin warm rim light right.`
2. **arch / Campaign** (5:4, 3000×2400) — `[packaging spec], on a low plinth wrapped in travertine stone, deep velvet drapery behind, a single pool of soft window light, faint haze.`
3. **lid** (4:5) — `top-down macro of the brushed [metal] lid with the blind-embossed VAREN logotype, resting on travertine stone, soft shadow lower right.`
4. **texture** (16:9) — `macro of a white body-cream swirl with glossy peaks on a soft white ground, faint cool shadow, shallow depth of field.`

## Editorial / homepage assets

| Slot id (on placeholder) | Register as | Ratio | Prompt |
|---|---|---|---|
| Hero · Campaign | `hero-campaign` | 16:8 desktop + 4:5 phone crop | Midnight Oud jar centred on travertine stone, deep velvet drapery behind, one soft window light from above, generous empty space around the jar. |
| Art · Cream | `art-cream` | 16:11 | Extreme macro of white cream texture, silky folds, raking cool light. |
| Art · Materials | `art-materials` | 3:4 | Raw materials on travertine stone: oud wood chips, tobacco leaf, amber resin, vanilla pod, saffron threads, cardamom; soft window light. |
| Ritual · I | `ritual-1` | 4:5 | A man's forearm (no face) applying cream, white towel, soft white light. |
| Ritual · II | `ritual-2` | 4:5 | All five VAREN jars in a gentle arc on travertine stone. |
| Ritual · III | `ritual-3` | 4:5 | A VAREN jar beside an unbranded clear fragrance flacon on travertine stone, soft window light. |
| Story · Lineup | `story-lineup` | 4:3 | The five jars on a long velvet-covered console in a dark salon, one window of cool evening light. |
| Story · Texture | `story-texture` | 3:4 | Cream swatch on white paper, silver spatula. |
| og-image | `public/og.jpg` | 1200×630 | Midnight Oud jar centred on travertine stone, VAREN wordmark top-centre in white. |

## Material study references (for the photographer)
Oud wood, tobacco leaves, amber resin, vanilla pods, travertine, dark marble, brushed metallic lids, cream texture macro — as listed in the brief.

## Licensing
Commission or generate images you own outright. Do not use stock images of other brands' products or recognisable interiors.

## Scent-note tiles
Square ingredient close-ups (1:1, 600×600) on cream or stone, soft window light — one per note id in `src/lib/data/products.ts` (saffron, jasmine, amber, cedarwood, pineapple, bergamot, birch, musk, tobacco, honey, vanilla, cinnamon, oud, rose, incense, apple, cardamom, sandalwood). Register in `notePhotos` in `src/lib/data/assets.ts`.
