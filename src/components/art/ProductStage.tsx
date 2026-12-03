import { PhotoSlot } from "./PhotoSlot";
import { getProductPhoto, type StageView } from "@/lib/data/assets";
import type { Product } from "@/lib/data/products";

export type { StageView };

const SHOT: Record<StageView, string> = { front: "Front", arch: "Campaign", lid: "Lid", texture: "Texture" };

/**
 * Product photograph for one of the four gallery views. Shows the registered
 * photograph when there is one, otherwise a velvet photo slot carrying the
 * fragrance numeral in the jar's own colour.
 */
export function ProductStage({
  product,
  view = "front",
  className,
  priority,
  title,
  rounded,
}: {
  product: Product;
  view?: StageView;
  className?: string;
  priority?: boolean;
  title?: string;
  rounded?: boolean;
}) {
  const photo = getProductPhoto(product.id, view);
  return (
    <PhotoSlot
      src={photo?.src}
      alt={title ?? photo?.alt.en}
      shot={`N° ${product.number} · ${SHOT[view]}`}
      tint={view === "texture" ? undefined : `${product.packaging.body}26`}
      markColor={product.packaging.body}
      mark={view === "texture" ? undefined : product.number}
      sub={view === "front" || view === "arch" ? product.latinName : undefined}
      className={className}
      focus={view === "front" ? "32% 50%" : undefined}
      priority={priority}
      rounded={rounded}
    />
  );
}

/** Small square thumbnail for bags, search results and builders. */
export function ProductThumb({ product, className }: { product: Product; className?: string }) {
  const photo = getProductPhoto(product.id, "front");
  return (
    <PhotoSlot
      src={photo?.src}
      shot=""
      tint={`${product.packaging.body}26`}
      markColor={product.packaging.body}
      mark={product.number}
      className={className}
      focus="32% 50%"
      sizes="120px"
      compact
    />
  );
}
