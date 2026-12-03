/**
 * VAREN — centralized product catalogue.
 *
 * This is the single source of truth for demo mode. Every page, the search
 * index, the scent finder, the sitemap and the commerce adapter read from here.
 * When Shopify is connected, `shopifyHandle` links each entry to its Shopify
 * product so live price / inventory can be merged over these editorial fields.
 *
 * IMPORTANT: these are concept products. Nothing here states that a product
 * has been manufactured, tested, certified or clinically evaluated. Any field
 * whose value is not yet confirmed by the manufacturer is `null` and renders
 * as "Pending confirmation" in the UI.
 */

import type { Localized } from "@/lib/i18n/config";

export type FamilyId = "woody" | "amber" | "fresh" | "oriental" | "gourmand" | "spicy";

export type Note = {
  id: string;
  name: Localized;
  /** Short sensory description used in the interactive pyramid. */
  description: Localized;
};

export type Packaging = {
  /** Jar body colour. */
  body: string;
  /** Secondary tone used for body shading. */
  bodyShade: string;
  /** Lid metal family drives the brushed-metal gradient. */
  metal: "bronze" | "silver" | "gold" | "champagne";
  /** Accent for label rules and UI touches. */
  accent: string;
  /** Text colour printed on the jar. */
  ink: string;
  description: Localized;
};

export type ProductStatus = "concept" | "preorder" | "available";

export type Occasion = "day" | "evening" | "night" | "everyday";
export type Personality = "leader" | "free" | "romantic" | "classic" | "enigmatic";

export type Product = {
  id: string;
  slug: string;
  number: string;
  name: Localized;
  /** Latin brand name, always shown in Latin script (used in Arabic as a secondary line). */
  latinName: string;
  familyLabel: Localized;
  families: { id: FamilyId; weight: number }[];
  character: Localized;
  tagline: Localized;
  description: Localized;
  notes: { top: Note[]; heart: Note[]; base: Note[] };
  packaging: Packaging;
  /** Prices keyed by ISO currency. AED is the base and always present. */
  price: { AED: number } & Partial<Record<string, number>>;
  sizeMl: number;
  status: ProductStatus;
  /** Temperature axis for the scent finder: -1 fresh … +1 warm. */
  temperature: number;
  /** Intensity axis: 0 subtle … 1 intense. */
  intensity: number;
  occasions: Occasion[];
  personalities: Personality[];
  /** Manufacturer-confirmed INCI list. null = pending confirmation. */
  ingredients: string[] | null;
  /** Variants (sizes) once confirmed. Only the 200 ml concept exists for now. */
  variants: { id: string; label: Localized; sizeMl: number; price: { AED: number } }[];
  shopifyHandle: string;
};

const n = (id: string, en: string, ar: string, dEn: string, dAr: string): Note => ({
  id,
  name: { en, ar },
  description: { en: dEn, ar: dAr },
});

/* ---------- Note library (shared so wording stays consistent) ---------- */
const NOTES = {
  saffron: n("saffron", "Saffron", "الزعفران", "Luminous, leathery spice with a honeyed glow.", "توابل مضيئة بلمسة جلدية ووهج يشبه العسل."),
  amber: n("amber", "Amber", "العنبر", "Warm resinous accord, golden and enveloping.", "توليفة راتنجية دافئة، ذهبية ومُحتضِنة."),
  jasmine: n("jasmine", "Jasmine", "الياسمين", "Velvet white floral with a sensual, nocturnal depth.", "زهرة بيضاء مخملية بعمقٍ ليليّ آسر."),
  cedarwood: n("cedarwood", "Cedarwood", "خشب الأرز", "Dry, pencil-shaving woods with architectural clarity.", "أخشاب جافة بنقاءٍ معماريّ واضح."),
  pineapple: n("pineapple", "Pineapple", "الأناناس", "Bright, juicy fruit with a smoky edge.", "فاكهة مشرقة نضرة بحافة مدخّنة."),
  bergamot: n("bergamot", "Bergamot", "البرغموت", "Sparkling citrus, crisp and aromatic.", "حمضيات متلألئة، منعشة وعطرية."),
  birch: n("birch", "Birch", "خشب البتولا", "Smoked birch — dark, dry and assertive.", "خشب البتولا المدخّن — داكن وجاف وحاسم."),
  musk: n("musk", "Musk", "المسك", "Clean, skin-like warmth that lingers close.", "دفء نظيف يشبه البشرة ويبقى قريباً."),
  tobacco: n("tobacco", "Tobacco", "التبغ", "Cured tobacco leaf, sweet, dry and hay-like.", "أوراق تبغ معالجة، حلوة وجافة."),
  honey: n("honey", "Honey", "العسل", "Dark honey, waxy and golden.", "عسل داكن بملمس شمعيّ ذهبيّ."),
  vanilla: n("vanilla", "Vanilla", "الفانيليا", "Creamy, smoky vanilla pod.", "قرون فانيليا كريمية بلمسة مدخّنة."),
  cinnamon: n("cinnamon", "Cinnamon", "القرفة", "Warm bark spice, glowing and dry.", "لحاء متبّل دافئ ومتوهّج."),
  oud: n("oud", "Oud", "العود", "Deep, resinous agarwood with a rich, dark character.", "خشب العود الراتنجي العميق بطابعٍ داكن وثري."),
  rose: n("rose", "Rose", "الورد", "Dark rose, velvety and jammy.", "وردٌ داكن مخمليّ."),
  incense: n("incense", "Incense", "البخور", "Smoky frankincense, cool and meditative.", "لبانٌ مدخّن، هادئ وتأمّلي."),
  apple: n("apple", "Apple", "التفاح", "Crisp green apple with a polished sheen.", "تفاح أخضر منعش ولامع."),
  cardamom: n("cardamom", "Cardamom", "الهيل", "Fresh, aromatic spice with a cool lift.", "توابل عطرية منعشة بلمسة باردة."),
  sandalwood: n("sandalwood", "Sandalwood", "خشب الصندل", "Creamy, milky woods, smooth as polished stone.", "أخشاب كريمية ناعمة كالحجر المصقول."),
} as const;

const variant200 = (id: string, aed: number) => [
  { id: `${id}-200`, label: { en: "200 ml", ar: "٢٠٠ مل" }, sizeMl: 200, price: { AED: aed } },
];

export const products: Product[] = [
  {
    id: "crimson-amber",
    slug: "crimson-amber",
    number: "01",
    name: { en: "Crimson Amber", ar: "العنبر القرمزي" },
    latinName: "CRIMSON AMBER",
    familyLabel: { en: "Amber Floral", ar: "عنبري زهري" },
    families: [
      { id: "amber", weight: 3 },
      { id: "spicy", weight: 2 },
      { id: "oriental", weight: 2 },
      { id: "woody", weight: 1 },
    ],
    character: { en: "Radiant, magnetic, sophisticated.", ar: "متألّق، جذّاب، راقٍ." },
    tagline: { en: "A glow that arrives before you do.", ar: "وهجٌ يسبق حضورك." },
    description: {
      en: "Saffron threads ignite over a heart of jasmine, settling into a long, warm trail of amber and cedar. Crimson Amber is composed for the man whose presence is felt the moment he enters the room — luminous rather than loud.",
      ar: "تشتعل خيوط الزعفران فوق قلبٍ من الياسمين، لتستقر في أثرٍ دافئ من العنبر وخشب الأرز. صُمّم العنبر القرمزي للرجل الذي يُحَسّ حضوره لحظة دخوله — مضيء دون صخب.",
    },
    notes: { top: [NOTES.saffron], heart: [NOTES.jasmine], base: [NOTES.amber, NOTES.cedarwood] },
    packaging: {
      body: "#4A0F17",
      bodyShade: "#1E0508",
      metal: "bronze",
      accent: "#B69A70",
      ink: "#D9C3A0",
      description: { en: "Deep burgundy and bronze", ar: "عنابي داكن وبرونزي" },
    },
    price: { AED: 139 },
    sizeMl: 200,
    status: "concept",
    temperature: 0.6,
    intensity: 0.7,
    occasions: ["evening"],
    personalities: ["romantic", "leader"],
    ingredients: null,
    variants: variant200("crimson-amber", 139),
    shopifyHandle: "crimson-amber-body-cream",
  },
  {
    id: "imperial-woods",
    slug: "imperial-woods",
    number: "02",
    name: { en: "Imperial Woods", ar: "الأخشاب الإمبراطورية" },
    latinName: "IMPERIAL WOODS",
    familyLabel: { en: "Woody Fresh", ar: "خشبي منعش" },
    families: [
      { id: "fresh", weight: 3 },
      { id: "woody", weight: 3 },
    ],
    character: { en: "Confident, fresh, commanding.", ar: "واثق، منعش، آمِر." },
    tagline: { en: "Clarity, worn with authority.", ar: "وضوحٌ يُرتدى بثقة." },
    description: {
      en: "A bright opening of pineapple and bergamot cut with smoked birch, resting on a clean, close-to-skin musk. Imperial Woods is crisp tailoring in scent form — composed, decisive and quietly dominant.",
      ar: "افتتاحية مشرقة من الأناناس والبرغموت يقطعها خشب البتولا المدخّن، لتستقر على مسكٍ نظيف قريب من البشرة. الأخشاب الإمبراطورية تفصيلٌ أنيق بصيغة عطر — متّزن وحاسم وواثق بهدوء.",
    },
    notes: { top: [NOTES.pineapple, NOTES.bergamot], heart: [NOTES.birch], base: [NOTES.musk] },
    packaging: {
      body: "#161616",
      bodyShade: "#050505",
      metal: "silver",
      accent: "#BFC3C7",
      ink: "#C9CDD1",
      description: { en: "Obsidian black and silver", ar: "أسود سبجي وفضي" },
    },
    price: { AED: 139 },
    sizeMl: 200,
    status: "concept",
    temperature: -0.7,
    intensity: 0.55,
    occasions: ["day", "everyday"],
    personalities: ["leader", "free"],
    ingredients: null,
    variants: variant200("imperial-woods", 139),
    shopifyHandle: "imperial-woods-body-cream",
  },
  {
    id: "golden-tobacco",
    slug: "golden-tobacco",
    number: "03",
    name: { en: "Golden Tobacco", ar: "التبغ الذهبي" },
    latinName: "GOLDEN TOBACCO",
    familyLabel: { en: "Gourmand Tobacco", ar: "تبغ حلو" },
    families: [
      { id: "gourmand", weight: 3 },
      { id: "spicy", weight: 2 },
      { id: "oriental", weight: 2 },
      { id: "amber", weight: 1 },
    ],
    character: { en: "Warm, rich, seductive.", ar: "دافئ، غنيّ، مُغْوٍ." },
    tagline: { en: "The hour after midnight, composed for the skin.", ar: "ساعة ما بعد منتصف الليل، على بشرتك." },
    description: {
      en: "Cured tobacco leaf and dark honey, warmed with cinnamon bark and wrapped in smoky vanilla. Golden Tobacco recalls leather armchairs, low light and long conversations — rich, unhurried and intimate.",
      ar: "أوراق تبغ معالجة وعسل داكن، تدفئها القرفة وتلفّها الفانيليا المدخّنة. يستحضر التبغ الذهبي المقاعد الجلدية والضوء الخافت والأحاديث الطويلة — غنيّ وهادئ وحميم.",
    },
    notes: { top: [NOTES.cinnamon], heart: [NOTES.tobacco, NOTES.honey], base: [NOTES.vanilla] },
    packaging: {
      body: "#2E1F16",
      bodyShade: "#120A06",
      metal: "gold",
      accent: "#A8874E",
      ink: "#CDB27A",
      description: { en: "Dark espresso and antique gold", ar: "إسبريسو داكن وذهبي عتيق" },
    },
    price: { AED: 139 },
    sizeMl: 200,
    status: "concept",
    temperature: 0.9,
    intensity: 0.8,
    occasions: ["evening", "night"],
    personalities: ["romantic", "classic"],
    ingredients: null,
    variants: variant200("golden-tobacco", 139),
    shopifyHandle: "golden-tobacco-body-cream",
  },
  {
    id: "midnight-oud",
    slug: "midnight-oud",
    number: "04",
    name: { en: "Midnight Oud", ar: "عود منتصف الليل" },
    latinName: "MIDNIGHT OUD",
    familyLabel: { en: "Oriental Oud", ar: "عود شرقي" },
    families: [
      { id: "oriental", weight: 3 },
      { id: "woody", weight: 2 },
      { id: "amber", weight: 2 },
      { id: "spicy", weight: 1 },
    ],
    character: { en: "Deep, mysterious, powerful.", ar: "عميق، غامض، قويّ." },
    tagline: { en: "Spoken in a lower register.", ar: "يتحدّث بنبرةٍ أعمق." },
    description: {
      en: "Resinous oud and dark rose drift through a veil of incense before settling into molten amber. Midnight Oud honours the region's most treasured material, re-imagined with modern restraint.",
      ar: "يتهادى العود الراتنجي والورد الداكن عبر ستارٍ من البخور قبل أن يستقر في عنبرٍ دافئ. يكرّم عود منتصف الليل أثمن مكوّنات المنطقة، بقراءةٍ معاصرة متّزنة.",
    },
    notes: { top: [NOTES.incense], heart: [NOTES.rose], base: [NOTES.oud, NOTES.amber] },
    packaging: {
      body: "#0F0F0F",
      bodyShade: "#020202",
      metal: "bronze",
      accent: "#B69A70",
      ink: "#B69A70",
      description: { en: "Matte black and bronze", ar: "أسود مطفي وبرونزي" },
    },
    price: { AED: 149 },
    sizeMl: 200,
    status: "concept",
    temperature: 0.8,
    intensity: 1,
    occasions: ["night", "evening"],
    personalities: ["enigmatic", "leader"],
    ingredients: null,
    variants: variant200("midnight-oud", 149),
    shopifyHandle: "midnight-oud-body-cream",
  },
  {
    id: "royal-velvet",
    slug: "royal-velvet",
    number: "05",
    name: { en: "Royal Velvet", ar: "المخمل الملكي" },
    latinName: "ROYAL VELVET",
    familyLabel: { en: "Woody Aromatic", ar: "خشبي عطري" },
    families: [
      { id: "woody", weight: 3 },
      { id: "spicy", weight: 2 },
      { id: "gourmand", weight: 2 },
      { id: "fresh", weight: 1 },
    ],
    character: { en: "Refined, elegant, charismatic.", ar: "راقٍ، أنيق، ساحر." },
    tagline: { en: "Effortless, in every light.", ar: "أناقة بلا عناء، في كل ضوء." },
    description: {
      en: "Polished apple and cool cardamom open onto a smooth heart of vanilla, drying down to creamy sandalwood. Royal Velvet moves easily from the boardroom to the evening — refined, generous and impossible to ignore.",
      ar: "يفتتح التفاح اللامع والهيل المنعش على قلبٍ ناعم من الفانيليا، ليستقر على خشب صندلٍ كريميّ. ينتقل المخمل الملكي بسلاسة من قاعة الاجتماعات إلى المساء — راقٍ وكريم ولا يمكن تجاهله.",
    },
    notes: { top: [NOTES.apple, NOTES.cardamom], heart: [NOTES.vanilla], base: [NOTES.sandalwood] },
    packaging: {
      body: "#152038",
      bodyShade: "#060A15",
      metal: "champagne",
      accent: "#CDB78E",
      ink: "#D8C59E",
      description: { en: "Midnight navy and champagne gold", ar: "كحلي ليلي وذهبي شمبانيا" },
    },
    price: { AED: 139 },
    sizeMl: 200,
    status: "concept",
    temperature: -0.1,
    intensity: 0.5,
    occasions: ["day", "everyday", "evening"],
    personalities: ["classic", "free"],
    ingredients: null,
    variants: variant200("royal-velvet", 139),
    shopifyHandle: "royal-velvet-body-cream",
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const getProductById = (id: string) => products.find((p) => p.id === id);

export const allNotes = (p: Product) => [...p.notes.top, ...p.notes.heart, ...p.notes.base];

export const familyIds: FamilyId[] = ["woody", "amber", "fresh", "oriental", "gourmand", "spicy"];

export const familyDescriptions: Record<FamilyId, Localized> = {
  woody: { en: "Cedar, sandalwood, birch — dry, grounded, architectural.", ar: "الأرز والصندل والبتولا — جافة، راسخة، معمارية." },
  amber: { en: "Resins and warm accords that glow on the skin.", ar: "راتنجات وتوليفات دافئة تتوهّج على البشرة." },
  fresh: { en: "Citrus, fruit and clean musks with a crisp lift.", ar: "حمضيات وفواكه ومسك نظيف بانتعاشٍ واضح." },
  oriental: { en: "Oud, incense and rose — the depth of the region.", ar: "العود والبخور والورد — عمق المنطقة." },
  gourmand: { en: "Vanilla, honey and tobacco — rich and comforting.", ar: "الفانيليا والعسل والتبغ — غنية ومريحة." },
  spicy: { en: "Saffron, cardamom, cinnamon — warmth with an edge.", ar: "الزعفران والهيل والقرفة — دفء بحافة واضحة." },
};

export const productsByFamily = (family: FamilyId) =>
  products
    .map((p) => ({ p, w: p.families.find((f) => f.id === family)?.weight ?? 0 }))
    .filter((x) => x.w > 0)
    .sort((a, b) => b.w - a.w)
    .map((x) => x.p);
