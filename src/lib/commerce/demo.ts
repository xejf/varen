import "server-only";
import { getProduct, products } from "@/lib/data/products";
import type { CommerceAdapter } from "./types";

/**
 * Demo adapter: serves the centralized catalogue and refuses every operation
 * that would require a real backend. It never fakes orders or payments.
 */
export const demoAdapter: CommerceAdapter = {
  name: "demo",
  checkoutEnabled: false,
  async getProducts() {
    return products;
  },
  async getProduct(slug) {
    return getProduct(slug);
  },
  async getInventory() {
    return null; // unknown until a platform is connected
  },
  async createCheckout() {
    return { status: "not_configured" };
  },
  async trackOrder() {
    return { status: "not_configured" };
  },
  customerLoginUrl() {
    return null;
  },
};
