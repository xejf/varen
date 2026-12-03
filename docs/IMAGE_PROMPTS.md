# VAREN — Photography & Image-Generation Prompts

No image-generation tool was available while building, so the site ships with **code-rendered concept art** (parametric jar + material studies), each labelled "Concept render". Use the prompts below with your image model of choice (Midjourney v7, Imagen, Flux, GPT-Image) or as a brief for a photographer, then register files in `src/lib/data/assets.ts`.

## Global art direction (prepend to every prompt)

> Luxury fragrance campaign photography, private architectural residence between Milan and Dubai, warm directional architectural light, deep shadows, travertine and Nero Marquina marble, quiet and cinematic, medium-format, 85 mm, f/5.6, subtle film grain, colour palette obsidian #101010, warm ivory #F4F0E8, champagne bronze #B69A70, dark espresso #261C17, stone grey #A29D94. No people's faces, no text other than the VAREN logotype, no other brands.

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

1. **front** (4:5, 2400×3000) — `[packaging spec, colour X / metal Y], centred, three-quarter front at eye level, on a dark polished stone surface with soft reflection, background a gradient of the jar colour falling into black, single soft key light from upper left, thin rim light right.`
2. **arch** (5:4, 3000×2400) — `[packaging spec], placed on a travertine plinth in front of a tall arched travertine niche glowing with warm hidden light, Nero marble walls, dark floor line, incense haze.`
3. **lid** (4:5) — `top-down macro of the brushed [metal] lid with the blind-embossed VAREN logotype, resting on warm travertine, soft shadow lower right.`
4. **texture** (16:9) — `macro of an ivory body-cream swirl with glossy peaks, faint [jar colour] tint in the shadows, shallow depth of field.`

## Editorial / homepage assets

| ID | Ratio | Prompt |
|---|---|---|
| `hero-campaign` | 16:9 + 9:16 crop | Midnight Oud jar on a travertine plinth before a monumental arched niche lit warm from within, dark marble walls, thin smoke drifting, floor in shadow; composition leaves the left 45 % dark for typography. |
| `art-cream` | 16:11 | Extreme macro of rich ivory cream texture, silky folds, raking light, warm highlights. |
| `art-materials` | 3:4 | Still life of raw materials on dark stone: oud wood chips, cured tobacco leaves, amber resin pieces, split vanilla pods, saffron threads, cardamom pods; warm side light. |
| `art-trail` | 3:4 | Top-down of the bronze lid on travertine, one cardamom pod beside it. |
| `ritual-1` | 4:5 | Steam-softened bathroom of dark stone, a man's forearm (no face) applying cream, water droplets, warm light. |
| `ritual-2` | 4:5 | All five VAREN jars in a gentle arc on travertine, central jar slightly forward. |
| `ritual-3` | 4:5 | A VAREN jar beside an unbranded clear fragrance flacon on Nero marble, warm spotlight. |
| `story-lineup` | 4:3 | The five jars on a long travertine console in a Milanese salon, late-afternoon light through tall windows. |
| `story-texture` | 3:4 | Cream swatch on ivory paper, bronze spatula. |
| `og-image` | 1200×630 | Midnight Oud jar centred on dark stone, VAREN wordmark top-centre in ivory. |

## Material study references (for the photographer)
Oud wood, tobacco leaves, amber resin, vanilla pods, travertine, dark marble, brushed metallic lids, cream texture macro — as listed in the brief.

## Licensing
Commission or generate images you own outright. Do not use stock images of other brands' products or recognisable interiors.
