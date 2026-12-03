/**
 * Commerce adapter contract. The storefront talks ONLY to this interface, so
 * the demo catalogue can be swapped for Shopify (or another platform) without
 * touching UI code.
 */
import type { Product } from "@/lib/data/products";

export type CheckoutLine =
  | { kind: "product"; productId: string; variantId: string; qty: number }
  | { kind: "bundle"; bundleId: string; items: string[]; qty: number };

export type CheckoutResult =
  | { status: "redirect"; url: string }
  | { status: "not_configured" }
  | { status: "error"; message: string };

export type TrackResult =
  | { status: "found"; fulfillment: { carrier: string | null; trackingNumber: string | null; trackingUrl: string | null; state: string } }
  | { status: "not_found" }
  | { status: "not_configured" }
  | { status: "error"; message: string };

export type Inventory = Record<string, { available: boolean; quantity: number | null }>;

export interface CommerceAdapter {
  readonly name: "demo" | "shopify";
  /** True when real checkout can be created. */
  readonly checkoutEnabled: boolean;
  getProducts(): Promise<Product[]>;
  getProduct(slug: string): Promise<Product | undefined>;
  getInventory(): Promise<Inventory | null>;
  createCheckout(lines: CheckoutLine[], opts: { locale: "en" | "ar"; currency: string; discountCode?: string }): Promise<CheckoutResult>;
  trackOrder(orderNumber: string, email: string): Promise<TrackResult>;
  /** Hosted customer-account login URL (Shopify Customer Accounts), if configured. */
  customerLoginUrl(): string | null;
}
