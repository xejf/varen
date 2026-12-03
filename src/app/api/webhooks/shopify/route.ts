import { NextResponse } from "next/server";
import { createHmac, timingSafeEqual } from "node:crypto";

/**
 * Shopify webhook receiver (orders/create, fulfillments/update …).
 * Verifies the HMAC signature, then hands off to fulfilment integrations.
 * Returns 503 until SHOPIFY_WEBHOOK_SECRET is configured.
 */
export async function POST(req: Request) {
  const secret = process.env.SHOPIFY_WEBHOOK_SECRET;
  if (!secret) return NextResponse.json({ status: "not_configured" }, { status: 503 });

  const raw = await req.text();
  const sent = req.headers.get("x-shopify-hmac-sha256") ?? "";
  const digest = createHmac("sha256", secret).update(raw, "utf8").digest("base64");
  const ok = sent.length === digest.length && timingSafeEqual(Buffer.from(sent), Buffer.from(digest));
  if (!ok) return NextResponse.json({ status: "unauthorized" }, { status: 401 });

  const topic = req.headers.get("x-shopify-topic");
  // TODO(supplier): on "orders/create" call forwardOrderToSupplier() from lib/commerce/fulfillment.
  // Intentionally not implemented until a supplier is confirmed.
  return NextResponse.json({ status: "received", topic, forwarded: false }, { status: 202 });
}
