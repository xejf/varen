import "server-only";

/**
 * Newsletter provider adapter (server-only).
 *
 * Supported once credentials exist:
 *  - Klaviyo:  KLAVIYO_PRIVATE_KEY + KLAVIYO_LIST_ID
 *  - Shopify:  customer marketing consent via Shopify Admin (see lib/commerce/shopify)
 *
 * With no provider configured this returns "not_configured" and the UI tells
 * the visitor honestly that their address was NOT stored.
 */
export async function subscribeNewsletter(email: string, locale: "en" | "ar"): Promise<"success" | "not_configured" | "error"> {
  const key = process.env.KLAVIYO_PRIVATE_KEY;
  const list = process.env.KLAVIYO_LIST_ID;
  if (!key || !list) return "not_configured";

  try {
    const res = await fetch("https://a.klaviyo.com/api/profile-subscription-bulk-create-jobs", {
      method: "POST",
      headers: {
        Authorization: `Klaviyo-API-Key ${key}`,
        "Content-Type": "application/vnd.api+json",
        accept: "application/vnd.api+json",
        revision: "2024-10-15",
      },
      body: JSON.stringify({
        data: {
          type: "profile-subscription-bulk-create-job",
          attributes: {
            profiles: {
              data: [
                {
                  type: "profile",
                  attributes: {
                    email,
                    properties: { locale },
                    subscriptions: { email: { marketing: { consent: "SUBSCRIBED" } } },
                  },
                },
              ],
            },
          },
          relationships: { list: { data: { type: "list", id: list } } },
        },
      }),
    });
    return res.ok ? "success" : "error";
  } catch {
    return "error";
  }
}
