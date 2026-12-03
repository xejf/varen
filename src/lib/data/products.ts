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
  /** Short scent-direction line shown under the name (no other brand names). */
  inspiration: Localized;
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
  woods: n("woods", "Woods", "الأخشاب", "Dry, smoky woods with a firm, grounded finish.", "أخشاب جافة مدخّنة بختامٍ راسخ."),
  iris: n("iris", "Iris", "السوسن", "Powdery, cool iris — refined and a little austere.", "سوسنٌ بودريّ بارد — راقٍ وهادئ."),
  spices: n("spices", "Spices", "التوابل", "A soft blend of warm spices, dry and glowing.", "مزيجٌ ناعم من التوابل الدافئة، جافٌّ ومتوهّج."),
  chestnut: n("chestnut", "Chestnut", "الكستناء", "Roasted chestnut, nutty, sweet and smooth.", "كستناء محمّصة، جوزيّة حلوة وناعمة."),
  tonka: n("tonka", "Tonka Bean", "حبوب التونكا", "Warm, almond-like sweetness with a soft smoky edge.", "حلاوة دافئة تشبه اللوز بلمسة مدخّنة ناعمة."),
  greenTea: n("green-tea", "Green Tea", "الشاي الأخضر", "Fresh green tea leaves, airy and calm.", "أوراق شاي أخضر منعشة، خفيفة وهادئة."),
} as const;

const variant200 = (id: string, aed: number) => [
  { id: `${id}-200`, label: { en: "200 ml", ar: "٢٠٠ مل" }, sizeMl: 200, price: { AED: aed } },
];

export const products: Product[] = [
  {
    id: "sovereign",
    slug: "sovereign",
    number: "01",
    name: { en: "Sovereign", ar: "سوڤرين" },
    latinName: "SOVEREIGN",
    familyLabel: { en: "Fruity Woody", ar: "فاكهي خشبي" },
    families: [
      { id: "fresh", weight: 3 },
      { id: "woody", weight: 2 },
    ],
    character: { en: "Bold, fresh, assured.", ar: "جريء، منعش، واثق." },
    tagline: { en: "Fresh fruit, smoked woods, full presence.", ar: "فاكهة منعشة، أخشاب مدخّنة، حضورٌ كامل." },
    inspiration: { en: "Inspired by a fresh fruity-woody icon", ar: "مستوحى من عطر فاكهي خشبي منعش شهير" },
    description: {
      en: "A fresh, confident body cream for men, bringing together fresh fruit and refined woods for a strong presence.",
      ar: "كريم جسم برائحة منعشة وواثقة للرجال، يجمع بين الفواكه المنعشة والأخشاب الراقية ليمنحك حضوراً قوياً.",
    },
    notes: { top: [NOTES.bergamot], heart: [NOTES.pineapple], base: [NOTES.woods] },
    packaging: {
      body: "#5B6640",
      bodyShade: "#2F361F",
      metal: "champagne",
      accent: "#D8C8A8",
      ink: "#EDE3CF",
      description: { en: "Olive green and champagne", ar: "أخضر زيتوني وشمبانيا" },
    },
    price: { AED: 139 },
    sizeMl: 200,
    status: "concept",
    temperature: -0.2,
    intensity: 0.7,
    occasions: ["day", "everyday"],
    personalities: ["leader", "free"],
    ingredients: null,
    variants: variant200("sovereign", 139),
    shopifyHandle: "sovereign-body-cream",
  },
  {
    id: "homme",
    slug: "homme",
    number: "02",
    name: { en: "Homme", ar: "أوم" },
    latinName: "HOMME",
    familyLabel: { en: "Woody Iris", ar: "خشبي سوسني" },
    families: [
      { id: "woody", weight: 3 },
      { id: "gourmand", weight: 1 },
    ],
    character: { en: "Elegant, modern, refined.", ar: "أنيق، عصري، راقٍ." },
    tagline: { en: "Iris and warm woods, quietly tailored.", ar: "سوسنٌ وأخشاب دافئة بأناقة هادئة." },
    inspiration: { en: "Inspired by an elegant woody iris scent", ar: "مستوحى من رائحة سوسن خشبية أنيقة" },
    description: {
      en: "A refined, elegant masculine body cream bringing together iris and warm woods — made for everyday wear.",
      ar: "كريم جسم برائحة ذكورية راقية وأنيقة تجمع بين السوسن والأخشاب الدافئة، مثالي للاستخدام اليومي.",
    },
    notes: { top: [NOTES.tonka], heart: [NOTES.iris], base: [NOTES.cedarwood] },
    packaging: {
      body: "#B9A68B",
      bodyShade: "#7D6C55",
      metal: "champagne",
      accent: "#D8C8A8",
      ink: "#3A2E24",
      description: { en: "Stone beige and champagne", ar: "بيج حجري وشمبانيا" },
    },
    price: { AED: 139 },
    sizeMl: 200,
    status: "concept",
    temperature: 0.1,
    intensity: 0.5,
    occasions: ["day", "evening"],
    personalities: ["classic", "enigmatic"],
    ingredients: null,
    variants: variant200("homme", 139),
    shopifyHandle: "homme-body-cream",
  },
  {
    id: "with-you",
    slug: "with-you",
    number: "03",
    name: { en: "With You", ar: "معك" },
    latinName: "WITH YOU",
    familyLabel: { en: "Warm Gourmand", ar: "دافئ حلو" },
    families: [
      { id: "gourmand", weight: 3 },
      { id: "spicy", weight: 2 },
      { id: "amber", weight: 1 },
    ],
    character: { en: "Warm, inviting, magnetic.", ar: "دافئ، جذّاب، قريب." },
    tagline: { en: "Chestnut, vanilla and soft spice.", ar: "كستناء وفانيليا وتوابل ناعمة." },
    inspiration: { en: "Inspired by a warm vanilla-chestnut scent", ar: "مستوحى من رائحة دافئة بالفانيليا والكستناء" },
    description: {
      en: "A warm, inviting body cream with touches of vanilla, chestnut and warm spices — ideal for evenings and special occasions.",
      ar: "كريم جسم برائحة دافئة وجذابة، بلمسات من الفانيليا والكستناء والتوابل الدافئة، مثالي للمساء والمناسبات الخاصة.",
    },
    notes: { top: [NOTES.spices], heart: [NOTES.chestnut], base: [NOTES.vanilla] },
    packaging: {
      body: "#6A4E3F",
      bodyShade: "#3A2A21",
      metal: "champagne",
      accent: "#D8C8A8",
      ink: "#EDE3CF",
      description: { en: "Mocha brown and champagne", ar: "بني موكا وشمبانيا" },
    },
    price: { AED: 139 },
    sizeMl: 200,
    status: "concept",
    temperature: 0.8,
    intensity: 0.6,
    occasions: ["evening", "night"],
    personalities: ["romantic"],
    ingredients: null,
    variants: variant200("with-you", 139),
    shopifyHandle: "with-you-body-cream",
  },
  {
    id: "alpine",
    slug: "alpine",
    number: "04",
    name: { en: "Alpine", ar: "ألبين" },
    latinName: "ALPINE",
    familyLabel: { en: "Fresh Musk", ar: "مسكي منعش" },
    families: [
      { id: "fresh", weight: 3 },
      { id: "woody", weight: 1 },
    ],
    character: { en: "Clean, crisp, calm.", ar: "نقيّ، منعش، هادئ." },
    tagline: { en: "Mountain air, citrus and green tea.", ar: "هواء الجبال، حمضيات وشاي أخضر." },
    inspiration: { en: "Fresh citrus-musky mountain scent", ar: "رائحة جبلية منعشة بالحمضيات والمسك" },
    description: {
      en: "A clean, fresh body cream with pure citrus and musky notes, for a feeling of freshness and a distinct, clear presence.",
      ar: "كريم جسم برائحة نظيفة ومنعشة بنفحات حمضية ومسكية نقية، يمنحك إحساساً بالانتعاش وحضوراً مميزاً وواضحاً.",
    },
    notes: { top: [NOTES.bergamot], heart: [NOTES.greenTea], base: [NOTES.musk] },
    packaging: {
      body: "#6E8699",
      bodyShade: "#3F5263",
      metal: "silver",
      accent: "#C9D2DA",
      ink: "#F2F4F6",
      description: { en: "Glacier blue and silver", ar: "أزرق جليدي وفضي" },
    },
    price: { AED: 139 },
    sizeMl: 200,
    status: "concept",
    temperature: -0.9,
    intensity: 0.3,
    occasions: ["day", "everyday"],
    personalities: ["free", "classic"],
    ingredients: null,
    variants: variant200("alpine", 139),
    shopifyHandle: "alpine-body-cream",
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const getProductById = (id: string) => products.find((p) => p.id === id);

export const allNotes = (p: Product) => [...p.notes.top, ...p.notes.heart, ...p.notes.base];

const ALL_FAMILIES: FamilyId[] = ["woody", "amber", "fresh", "oriental", "gourmand", "spicy"];
/** Families that at least one product in the catalogue belongs to. */
export const familyIds: FamilyId[] = ALL_FAMILIES.filter((f) => products.some((p) => p.families.some((x) => x.id === f)));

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
