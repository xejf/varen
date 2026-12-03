import "server-only";

/**
 * Fulfilment & supplier integration points (NOT connected).
 *
 * VAREN is designed for private-label dropshipping / third-party fulfilment.
 * Recommended flow once a supplier is chosen:
 *
 *   Shopify order created  ──webhook──▶  /api/webhooks/shopify (orders/create)
 *        │                                   │ verify HMAC (SHOPIFY_WEBHOOK_SECRET)
 *        │                                   ▼
 *        │                          forwardOrderToSupplier(order)
 *        │                                   │  supplier API / email / EDI
 *        ▼                                   ▼
 *   Shopify Fulfillment Orders  ◀──  supplier returns tracking  ──▶ customer notification (Shopify)
 *
 * Inventory sync: a scheduled job (Vercel Cron) calls syncInventoryFromSupplier()
 * and writes levels to Shopify via the Admin API (inventorySetQuantities).
 *
 * Every function below throws until implemented so nothing can silently pretend
 * to be connected.
 */

export type SupplierOrder = {
  orderId: string;
  orderName: string;
  shipping: { name: string; address1: string; address2?: string; city: string; country: string; phone?: string };
  lines: { sku: string; quantity: number; attributes?: Record<string, string> }[];
};

export class NotConfiguredError extends Error {
  constructor(what: string) {
    super(`${what} is not configured. See docs/INTEGRATIONS.md.`);
  }
}

export async function forwardOrderToSupplier(order: SupplierOrder): Promise<{ supplierReference: string }> {
  void order;
  throw new NotConfiguredError("Supplier order forwarding (SUPPLIER_API_URL / SUPPLIER_API_KEY)");
}

export async function syncInventoryFromSupplier(): Promise<{ updated: number }> {
  throw new NotConfiguredError("Supplier inventory sync");
}

export async function pushTrackingToShopify(orderId: string, tracking: { company: string; number: string; url?: string }) {
  void orderId;
  void tracking;
  throw new NotConfiguredError("Shopify fulfilment updates (SHOPIFY_ADMIN_TOKEN)");
}
