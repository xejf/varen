import { contact } from "@/lib/config/store";
import type { Locale } from "@/lib/i18n/config";

/** Returns a wa.me deep link, or null when no WhatsApp number is configured. */
export function whatsappHref(locale: Locale, message?: string) {
  if (!contact.whatsapp) return null;
  const text =
    message ??
    (locale === "ar" ? "مرحباً ڤارين، لدي استفسار." : "Hello VAREN, I have a question.");
  return `https://wa.me/${contact.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;
}
