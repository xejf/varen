import Image from "next/image";
import { Jar } from "./Jar";
import { getProductPhoto } from "@/lib/data/assets";
import { CreamTexture, MarbleTexture, TravertineTexture } from "./Textures";
import type { Product } from "@/lib/data/products";

export type StageView = "front" | "arch" | "lid" | "texture";

/**
 * Art-directed product "photograph" built from the parametric jar and the
 * material studies. Four views make up each product gallery. Replace any view
 * with real photography via src/lib/data/assets.ts.
 */
export function ProductStage({
  product,
  view = "front",
  className,
  priority,
  title,
}: {
  product: Product;
  view?: StageView;
  className?: string;
  priority?: boolean;
  title?: string;
}) {
  const { packaging } = product;
  const tint = packaging.body;

  const photo = getProductPhoto(product.id, view);
  if (photo?.src) {
    return (
      <div className={`relative overflow-hidden bg-espresso ${className ?? ""}`}>
        <Image src={photo.src} alt={title ?? photo.alt.en} fill priority={priority} sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
      </div>
    );
  }

  if (view === "texture") {
    return (
      <div className={`relative overflow-hidden bg-ivory-deep ${className ?? ""}`} role={title ? "img" : undefined} aria-label={title}>
        <CreamTexture className="absolute inset-0 size-full" seed={product.number.charCodeAt(1)} />
        <div className="absolute inset-0 mix-blend-multiply" style={{ background: `radial-gradient(120% 90% at 80% 90%, ${tint}55, transparent 60%)` }} />
      </div>
    );
  }

  if (view === "lid") {
    return (
      <div className={`relative grid place-items-center overflow-hidden bg-[#cdbb9d] ${className ?? ""}`} role={title ? "img" : undefined} aria-label={title}>
        <TravertineTexture tone="light" className="absolute inset-0 size-full" />
        <div className="absolute inset-0 bg-[radial-gradient(70%_70%_at_40%_35%,transparent,rgba(38,28,23,.35))]" />
        {/* soft drop shadow */}
        <div className="absolute size-[64%] translate-x-[4%] translate-y-[5%] rounded-full bg-black/45 blur-2xl" />
        <Jar packaging={packaging} label={product.latinName} lidOnly className="relative w-[64%]" />
      </div>
    );
  }

  if (view === "arch") {
    return (
      <div className={`relative overflow-hidden bg-obsidian ${className ?? ""}`} role={title ? "img" : undefined} aria-label={title}>
        <MarbleTexture className="absolute inset-0 size-full opacity-60" seed={product.number.charCodeAt(1) + 3} />
        <div className="absolute bottom-[22%] start-1/2 h-[62%] w-[54%] -translate-x-1/2 overflow-hidden rounded-t-full rtl:translate-x-1/2">
          <TravertineTexture tone="warm" className="absolute inset-0 size-full" />
          <div className="absolute inset-0 bg-[radial-gradient(80%_60%_at_50%_75%,rgba(255,214,160,.45),transparent_75%)] mix-blend-screen" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/50" />
        </div>
        <div className="absolute inset-x-0 bottom-0 h-[22%] bg-gradient-to-b from-[#0d0c0b] to-[#050505]" />
        <div className="absolute inset-x-0 bottom-[22%] h-px bg-gradient-to-r from-transparent via-bronze/30 to-transparent" />
        <Jar
          packaging={packaging}
          label={product.latinName}
          number={product.number}
          reflection
          className="absolute bottom-[9%] start-1/2 w-[44%] -translate-x-1/2 rtl:translate-x-1/2"
        />
      </div>
    );
  }

  // front: the catalogue view
  return (
    <div
      className={`relative overflow-hidden ${className ?? ""}`}
      style={{
        background: `radial-gradient(90% 70% at 50% 38%, ${tint} 0%, #141110 62%, #0b0a09 100%)`,
      }}
      role={title ? "img" : undefined}
      aria-label={title}
      data-priority={priority ? "" : undefined}
    >
      <div className="absolute inset-0 bg-[radial-gradient(60%_40%_at_50%_30%,rgba(244,240,232,.10),transparent)]" />
      <div className="absolute inset-x-0 bottom-0 h-[30%] bg-gradient-to-b from-transparent to-black/50" />
      <Jar
        packaging={packaging}
        label={product.latinName}
        number={product.number}
        reflection
        className="stage-jar absolute start-1/2 top-1/2 w-[62%] -translate-x-1/2 -translate-y-[46%] rtl:translate-x-1/2"
      />
    </div>
  );
}
