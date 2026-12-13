import type { Metadata } from "next";
import type { Product, FaqEntry } from "@/types";
import { getProductImage } from "@/lib/productImage";
import { getSiteUrl, socialProfiles } from "@/lib/site";

const SITE = getSiteUrl();

export function buildMetadata(opts: { title: string; description?: string; path?: string; image?: string | null }): Metadata {
  const description =
    opts.description ??
    "CHINAPAL : pièces automobiles compatibles pour voitures chinoises au Maroc. Chery, Geely, MG, Haval, BYD, DFSK et plus. Devis WhatsApp, livraison 24-72h.";
  // Keep full part names. Drop optional qualifiers or the site suffix first.
  const [subject, detail] = opts.title.split(" | ");
  const title = detail && !detail.includes("CHINAPAL") && opts.title.length <= 49
    ? opts.title
    : subject;
  const image = opts.image
    ? { url: SITE + opts.image, alt: "Illustration pour " + subject }
    : { url: SITE + "/images/chinapal-logo.jpg", width: 1200, height: 630, alt: "CHINAPAL pièces automobiles chinoises au Maroc" };
  const url = `${SITE}${opts.path ?? "/"}`;
  return {
    title: title.length > 49 ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: opts.title,
      description,
      url,
      type: "website",
      locale: "fr_MA",
      siteName: "CHINAPAL",
      images: [image],
    },
    twitter: { card: "summary_large_image", title: opts.title, description, images: [image.url] },
  };
}

export function productJsonLd(p: Product) {
  // NOTE: intentionally no price offers since we show "Prix sur demande".
  const image = getProductImage(p.name);
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    image: image ? [SITE + image] : undefined,
    description: p.description,
    sku: p.reference,
    brand: { "@type": "Brand", name: "CHINAPAL" },
    // No Offer object here: prices are intentionally quote-only after VIN/photo validation.
    // Adding a fake numeric price would be misleading; omitting offers avoids invalid Product structured data.
  };
}

export function faqJsonLd(entries: FaqEntry[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: entries.map((e) => ({
      "@type": "Question",
      name: e.q,
      acceptedAnswer: { "@type": "Answer", text: e.a },
    })),
  };
}

export function breadcrumbJsonLd(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${SITE}${it.url}`,
    })),
  };
}

export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "AutoPartsStore",
    name: "CHINAPAL",
    url: SITE,
    email: "contact@chinapieceauto.com",
    telephone: "+212650542999",
    areaServed: ["Casablanca", "Rabat", "Tanger", "Marrakech", "Fès", "Agadir", "Meknès", "Oujda", "Kénitra", "Tétouan", "El Jadida"],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "09:00",
        closes: "18:30",
      },
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: "+212650542999",
        contactType: "customer service",
        areaServed: "MA",
        availableLanguage: ["fr", "ar"],
      },
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Casablanca",
      addressCountry: "MA",
    },
    description:
      "Spécialiste basé à Casablanca pour la vérification, le sourcing et la livraison de pièces compatibles pour voitures chinoises au Maroc : carrosserie, éclairage, freinage, suspension, filtration et pièces moteur.",
    image: `${SITE}/images/chinapal-logo.jpg`,
    priceRange: "Prix sur demande",
    sameAs: ["https://wa.me/212650542999", ...socialProfiles.map(profile => profile.url)],
    serviceArea: {
      "@type": "Country",
      name: "Maroc",
    },
  };
}
