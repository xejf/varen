import "server-only";
import { getProduct, getProductById, products } from "@/lib/data/products";
import { getBundle } from "@/lib/data/bundles";
import type { CheckoutLine, CommerceAdapter, Inventory } from "./types";

/**
 * Shopify Storefront API adapter (server-only — tokens never reach the browser).
 *
 * Required env:
 *   SHOPIFY_STORE_DOMAIN              e.g. varen.myshopify.com
 *   SHOPIFY_STOREFRONT_PRIVATE_TOKEN  Storefront API private access token
 * Optional:
 *   SHOPIFY_API_VERSION               defaults to 2025-10
 *   SHOPIFY_CUSTOMER_ACCOUNT_URL      hosted Customer Accounts login URL
 *   SHOPIFY_ADMIN_TOKEN               Admin API token (order tracking lookups)
 *
 * Mapping: each catalogue product's `shopifyHandle` must exist in Shopify with
 * one variant per entry in `variants`. Bundles map to Shopify bundle products
 * (handle = bundle.shopifyHandle); the chosen fragrances are sent as line
 * attributes so fulfilment / the supplier sees the selection.
 */
const domain = process.env.SHOPIFY_STORE_DOMAIN;
const token = process.env.SHOPIFY_STOREFRONT_PRIVATE_TOKEN;
const version = process.env.SHOPIFY_API_VERSION || "2025-10";

export const shopifyConfigured = Boolean(domain && token);

async function storefront<T>(query: string, variables: Record<string, unknown> = {}): Promise<T> {
  const res = await fetch(`https://${domain}/api/${version}/graphql.json`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Shopify-Storefront-Private-Token": token!,
    },
    body: JSON.stringify({ query, variables }),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Shopify ${res.status}`);
  const json = (await res.json()) as { data?: T; errors?: { message: string }[] };
  if (json.errors?.length) throw new Error(json.errors.map((e) => e.message).join("; "));
  return json.data as T;
}

/** Resolve handle -> first variant GID (cached per process). */
const variantCache = new Map<string, string>();
async function variantIdForHandle(handle: string): Promise<string | null> {
  if (variantCache.has(handle)) return variantCache.get(handle)!;
  const data = await storefront<{ product: { variants: { nodes: { id: string }[] } } | null }>(
    `query($handle: String!) { product(handle: $handle) { variants(first: 1) { nodes { id } } } }`,
    { handle },
  );
  const id = data.product?.variants.nodes[0]?.id ?? null;
  if (id) variantCache.set(handle, id);
  return id;
}

async function toCartLines(lines: CheckoutLine[]) {
  const out: { merchandiseId: string; quantity: number; attributes?: { key: string; value: string }[] }[] = [];
  for (const l of lines) {
    if (l.kind === "product") {
      const p = getProductById(l.productId);
      if (!p) continue;
      const id = await variantIdForHandle(p.shopifyHandle);
      if (!id) throw new Error(`Missing Shopify product for handle "${p.shopifyHandle}"`);
      out.push({ merchandiseId: id, quantity: l.qty });
    } else {
      const b = getBundle(l.bundleId);
      if (!b) continue;
      const id = await variantIdForHandle(b.shopifyHandle);
      if (!id) throw new Error(`Missing Shopify bundle for handle "${b.shopifyHandle}"`);
      out.push({
        merchandiseId: id,
        quantity: l.qty,
        attributes: [{ key: "Fragrances", value: l.items.map((i) => getProductById(i)?.latinName ?? i).join(", ") }],
      });
    }
  }
  return out;
}

export const shopifyAdapter: CommerceAdapter = {
  name: "shopify",
  checkoutEnabled: true,
  async getProducts() {
    return products; // editorial data stays local; price/inventory merged via getInventory()
  },
  async getProduct(slug) {
    return getProduct(slug);
  },
  async getInventory(): Promise<Inventory> {
    const handles = products.map((p) => p.shopifyHandle);
    const q = handles.map((h, i) => `p${i}: product(handle: "${h}") { availableForSale totalInventory }`).join("\n");
    const data = await storefront<Record<string, { availableForSale: boolean; totalInventory: number | null } | null>>(`{ ${q} }`);
    return Object.fromEntries(
      products.map((p, i) => [p.id, { available: !!data[`p${i}`]?.availableForSale, quantity: data[`p${i}`]?.totalInventory ?? null }]),
    );
  },
  async createCheckout(lines, { locale, discountCode }) {
    try {
      const cartLines = await toCartLines(lines);
      const data = await storefront<{
        cartCreate: { cart: { checkoutUrl: string } | null; userErrors: { message: string }[] };
      }>(
        `mutation($input: CartInput!) { cartCreate(input: $input) { cart { checkoutUrl } userErrors { message } } }`,
        {
          input: {
            lines: cartLines,
            discountCodes: discountCode ? [discountCode] : [],
            buyerIdentity: { countryCode: "AE" },
            attributes: [{ key: "locale", value: locale }],
          },
        },
      );
      const err = data.cartCreate.userErrors[0]?.message;
      if (err || !data.cartCreate.cart) return { status: "error", message: err ?? "Cart could not be created" };
      const url = new URL(data.cartCreate.cart.checkoutUrl);
      url.searchParams.set("locale", locale);
      return { status: "redirect", url: url.toString() };
    } catch (e) {
      return { status: "error", message: (e as Error).message };
    }
  },
  async trackOrder(orderNumber, email) {
    const admin = process.env.SHOPIFY_ADMIN_TOKEN;
    if (!admin) return { status: "not_configured" };
    try {
      const name = orderNumber.startsWith("#") ? orderNumber : `#${orderNumber}`;
      const res = await fetch(`https://${domain}/admin/api/${version}/graphql.json`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-Shopify-Access-Token": admin },
        body: JSON.stringify({
          query: `query($q: String!) { orders(first: 1, query: $q) { nodes { email displayFulfillmentStatus fulfillments(first: 1) { trackingInfo(first: 1) { company number url } } } } }`,
          variables: { q: `name:${name}` },
        }),
        cache: "no-store",
      });
      const json = (await res.json()) as {
        data?: { orders: { nodes: { email: string | null; displayFulfillmentStatus: string; fulfillments: { trackingInfo: { company: string | null; number: string | null; url: string | null }[] }[] }[] } };
      };
      const o = json.data?.orders.nodes[0];
      // Only reveal an order when the email matches.
      if (!o || o.email?.toLowerCase() !== email.toLowerCase()) return { status: "not_found" };
      const info = o.fulfillments[0]?.trackingInfo[0];
      return {
        status: "found",
        fulfillment: { carrier: info?.company ?? null, trackingNumber: info?.number ?? null, trackingUrl: info?.url ?? null, state: o.displayFulfillmentStatus },
      };
    } catch (e) {
      return { status: "error", message: (e as Error).message };
    }
  },
  customerLoginUrl() {
    return process.env.SHOPIFY_CUSTOMER_ACCOUNT_URL || null;
  },
};
