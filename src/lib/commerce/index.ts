import "server-only";
import { demoAdapter } from "./demo";
import { shopifyAdapter, shopifyConfigured } from "./shopify";
import type { CommerceAdapter } from "./types";

/**
 * Selects the active commerce backend.
 * COMMERCE_PROVIDER=shopify + Shopify credentials -> Shopify; otherwise demo.
 */
export function getCommerce(): CommerceAdapter {
  if (process.env.COMMERCE_PROVIDER === "shopify" && shopifyConfigured) return shopifyAdapter;
  return demoAdapter;
}

export type * from "./types";
