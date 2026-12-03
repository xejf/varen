import Image from "next/image";
import { notePhotos } from "@/lib/data/assets";

/**
 * Small ingredient tile for a scent note. Shows a registered photograph when
 * there is one (src/lib/data/assets.ts → notePhotos), otherwise a soft colour
 * study of the raw material.
 */
const TINT: Record<string, [string, string]> = {
  saffron: ["#c4452c", "#6e1a12"],
  amber: ["#e3a24a", "#8a4c16"],
  jasmine: ["#fbf8ef", "#d9cfb6"],
  cedarwood: ["#a77b58", "#5a3a26"],
  pineapple: ["#f0cc5a", "#b07b1c"],
  bergamot: ["#c6d87a", "#6f8a2c"],
  birch: ["#8a7563", "#3e3026"],
  musk: ["#f6f1e8", "#d8cdbd"],
  tobacco: ["#9a6b40", "#4a2f19"],
  honey: ["#e8b04a", "#9a5f16"],
  vanilla: ["#f6ead0", "#c9ac78"],
  cinnamon: ["#b5683c", "#5e2c16"],
  oud: ["#6a4630", "#24150d"],
  rose: ["#b84a5c", "#5e1626"],
  incense: ["#b3a899", "#5e554b"],
  apple: ["#bcd66a", "#5f8a2a"],
  cardamom: ["#a8b57a", "#4f5c2e"],
  sandalwood: ["#e0c39c", "#9a7650"],
  woods: ["#8a6a4e", "#3b2a1e"],
  iris: ["#8f7fc4", "#3f2f7a"],
  spices: ["#8a5a3a", "#2e1a10"],
  chestnut: ["#9a5a34", "#4a2412"],
  "green-tea": ["#8fae5a", "#3f5a22"],
};

export function NoteSwatch({ id, label, className, size = "sm" }: { id: string; label: string; className?: string; size?: "sm" | "lg" }) {
  const photo = notePhotos[id];
  const [a, b] = TINT[id] ?? ["#e8dbc6", "#a89a8b"];
  return (
    <figure className={`flex flex-col items-center gap-1.5 text-center ${size === "lg" ? "w-20" : "w-14"} ${className ?? ""}`}>
      <span className={`relative block overflow-hidden ring-1 ring-espresso/10 ${size === "lg" ? "size-[4.5rem] rounded-lg" : "size-12 rounded-xl"}`}>
        {photo ? (
          <Image src={photo} alt="" fill sizes="48px" className="object-cover" />
        ) : (
          <span
            aria-hidden
            className="absolute inset-0"
            style={{ background: `radial-gradient(120% 100% at 30% 25%, ${a}, ${b})` }}
          />
        )}
      </span>
      <figcaption className={`leading-tight ${size === "lg" ? "mt-1 text-sm text-espresso" : "text-[11px] text-stone"}`}>{label}</figcaption>
    </figure>
  );
}
