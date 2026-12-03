import { NextResponse } from "next/server";
import { getCommerce, type CheckoutLine } from "@/lib/commerce";
import { getProductById } from "@/lib/data/products";
import { getBundle } from "@/lib/data/bundles";

/** Validates the client bag against the catalogue and asks the adapter for a hosted checkout. */
export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as { lines?: unknown; locale?: string; discountCode?: string } | null;
  if (!body || !Array.isArray(body.lines) || body.lines.length === 0 || body.lines.length > 50) {
    return NextResponse.json({ status: "error", message: "Invalid bag" }, { status: 400 });
  }
  const lines: CheckoutLine[] = [];
  for (const raw of body.lines as Record<string, unknown>[]) {
    const qty = Math.min(10, Math.max(1, Number(raw.qty) || 0));
    if (raw.kind === "product" && typeof raw.productId === "string" && getProductById(raw.productId)) {
      const p = getProductById(raw.productId)!;
      lines.push({ kind: "product", productId: p.id, variantId: p.variants[0].id, qty });
    } else if (raw.kind === "bundle" && typeof raw.bundleId === "string" && Array.isArray(raw.items)) {
      const b = getBundle(raw.bundleId);
      const items = (raw.items as unknown[]).filter((i): i is string => typeof i === "string" && !!getProductById(i));
      if (b && items.length === b.slots) lines.push({ kind: "bundle", bundleId: b.id, items, qty });
    }
  }
  if (!lines.length) return NextResponse.json({ status: "error", message: "Invalid bag" }, { status: 400 });

  const result = await getCommerce().createCheckout(lines, {
    locale: body.locale === "ar" ? "ar" : "en",
    currency: "AED",
    discountCode: typeof body.discountCode === "string" ? body.discountCode.slice(0, 64) : undefined,
  });
  const code = result.status === "redirect" ? 200 : result.status === "not_configured" ? 503 : 502;
  return NextResponse.json(result, { status: code });
}
