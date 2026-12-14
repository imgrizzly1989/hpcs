import { DEFAULT_WHATSAPP_NUMBER, getSiteUrl } from "@/lib/site";

const NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || DEFAULT_WHATSAPP_NUMBER;
const SITE = getSiteUrl();

export function buildWhatsAppLink(opts: {
  productName?: string;
  reference?: string;
  path?: string;
  message?: string;
  quoteHint?: string;
}) {
  let text = opts.message;
  if (!text) {
    if (opts.productName) {
      text = `Bonjour CHINAPAL, je souhaite obtenir le prix et la disponibilité de ${opts.productName}${opts.reference ? ` (réf: ${opts.reference})` : ""}.`;
      const hint = opts.quoteHint ?? "Année, VIN et côté à préciser. Je peux joindre une photo pour vérification.";
      text += `\n${hint}\n`;
      if (opts.path) text += ` Lien: ${SITE}${opts.path}`;
    } else {
      text = "Bonjour CHINAPAL, j'ai besoin d'une assistance pour choisir des pièces pour ma voiture.";
    }
  }
  return `https://wa.me/${NUMBER}?text=${encodeURIComponent(text)}`;
}

// Conservative URL budget for handoff to mobile apps. Never truncate a quote.
const MAX_QUOTE_URL_LENGTH = 2000;

export function prepareCartQuote(
  items: { name: string; reference: string; quantity: number }[],
  details: { vehicle?: string; city?: string } = {},
) {
  const vehicle = details.vehicle?.trim();
  const city = details.city?.trim();
  const message = [
    "Bonjour CHINAPAL, je souhaite un devis pour les pièces suivantes.",
    ...items.map((item) => `• ${item.name} (${item.reference}) × ${item.quantity}`),
    vehicle && `Véhicule — ${vehicle}`,
    city && `Livraison à ${city}`,
    "Merci de confirmer la compatibilité, la disponibilité et le prix.",
  ].filter(Boolean).join("\n");
  const href = buildWhatsAppLink({ message });
  return { message, href: items.length && href.length <= MAX_QUOTE_URL_LENGTH ? href : null };
}

export const WHATSAPP_NUMBER = NUMBER;
