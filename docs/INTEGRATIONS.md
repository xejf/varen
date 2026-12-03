# VAREN — Integrations Checklist

Nothing below is connected in the preview. Each integration is wired to an environment variable and **refuses honestly** (HTTP 503 `not_configured` + clear UI copy) until configured. No step simulates success.

## 1. Shopify (catalogue sync, checkout, accounts, orders)

| Need | Where to get it | Env var |
|---|---|---|
| Store domain | Shopify admin | `SHOPIFY_STORE_DOMAIN` (e.g. `varen.myshopify.com`) |
| Storefront API **private** token | Headless channel → Storefront API | `SHOPIFY_STOREFRONT_PRIVATE_TOKEN` (server only) |
| API version | — | `SHOPIFY_API_VERSION` (default `2025-10`) |
| Enable adapter | — | `COMMERCE_PROVIDER=shopify` |
| Show Buy Now / live checkout UI | — | `NEXT_PUBLIC_CHECKOUT_ENABLED=true` |
| Customer Accounts login URL | Settings → Customer accounts | `SHOPIFY_CUSTOMER_ACCOUNT_URL` |
| Admin API token (order tracking, inventory, fulfilment) | Custom app with `read_orders`, `read_fulfillments`, `write_inventory` | `SHOPIFY_ADMIN_TOKEN` (server only) |
| Webhook secret | Settings → Notifications → Webhooks | `SHOPIFY_WEBHOOK_SECRET` |

**Product setup in Shopify:** create one product per fragrance with the handle in `products.ts → shopifyHandle` (e.g. `midnight-oud-body-cream`), and one product per set (`signature-duo`, `signature-trio`, `complete-collection`). Bundle selections are passed as the line attribute `Fragrances`.

**Flow:** bag (localStorage) → `POST /api/checkout` (server validates against the catalogue) → `cartCreate` → redirect to Shopify-hosted checkout (`?locale=ar|en`). Payments, taxes, shipping rates and discount codes are then handled by Shopify.

Code: `src/lib/commerce/{types,index,demo,shopify}.ts`, `src/app/api/checkout/route.ts`.

## 2. Payments (inside Shopify checkout)
Confirm availability for your entity: Shopify Payments (UAE), or a gateway such as Checkout.com / Tap / Telr; Apple Pay & Google Pay; BNPL (Tabby, Tamara); Cash on Delivery. Then list them in `policies.paymentMethods` for display. **Live payments must not be enabled without founder approval.**

## 3. Supplier / fulfilment (private label or 3PL)
Required from the supplier:
- API base URL + key, or EDI/email order format → `SUPPLIER_API_URL`, `SUPPLIER_API_KEY`
- SKU mapping for each variant and set
- Inventory feed (API or CSV) and update frequency
- Carrier(s) and tracking-number format; SLA per country
- Returns address and policy

Wiring (stubs that throw until implemented): `src/lib/commerce/fulfillment.ts`
- `forwardOrderToSupplier()` — call from `/api/webhooks/shopify` on `orders/create`
- `syncInventoryFromSupplier()` — schedule with Vercel Cron
- `pushTrackingToShopify()` — creates the fulfilment so Shopify emails tracking

Alternatively, use a Shopify fulfilment app from your supplier and skip custom forwarding.

## 4. Customer notifications
Order confirmation, shipping and delivery emails/SMS are sent by Shopify notifications once checkout is live. Translate templates to Arabic in Shopify → Settings → Notifications.

## 5. Newsletter
Klaviyo: `KLAVIYO_PRIVATE_KEY`, `KLAVIYO_LIST_ID` (`src/lib/integrations/newsletter.ts`). Without them the form tells the visitor their email was **not** stored.

## 6. WhatsApp support
`NEXT_PUBLIC_WHATSAPP_NUMBER` in international format without `+` (e.g. `9715XXXXXXXX`). Enables footer, contact page, PDP and checkout links (`wa.me`, prefilled per locale).

## 7. Analytics & pixels (consent-gated)
`NEXT_PUBLIC_GA_ID`, `NEXT_PUBLIC_META_PIXEL_ID`, `NEXT_PUBLIC_TIKTOK_PIXEL_ID`. Load only after "Accept analytics". GA4 = analytics consent; Meta & TikTok = marketing consent. Events: `view_item`, `add_to_cart`, `begin_checkout`.

## 8. Regional configuration (`src/lib/config/store.ts`)
- `currencies` — enable SAR/KWD/QAR/BHD/OMR after adding `price.SAR` etc. to each product and bundle.
- `shippingZones` — rate, free-shipping threshold, delivery estimate per zone (all `null` = "Pending confirmation").
- `policies` — VAT inclusion, return window, COD.

## 9. Go-live switches
`NEXT_PUBLIC_SITE_URL` (canonical URLs, sitemap) and `NEXT_PUBLIC_ALLOW_INDEXING=true` (robots.txt currently disallows indexing for previews).
