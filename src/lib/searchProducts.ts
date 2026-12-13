import type { Product } from "@/types";

function normalize(value: string) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9\u0600-\u06ff]+/g, " ").trim();
}

export function searchProducts(products: Product[], query: string) {
  const normalized = normalize(query)
    .replace(/\bgwm\b/g, "great wall")
    .replace(/\b(pieces?|de rechange|maroc|prix|pour|voitures?|auto|les|des|de|a)\b/g, " ")
    .replace(/\s+/g, " ").trim();
  if (!normalized) return [];
  const sealSedan = /\bbyd seal(?! u\b)(?: |$)/.test(normalized);
  const baseSong = /\bsong\b/.test(normalized) && !/\bplus\b/.test(normalized);
  const words = normalized.split(" ");
  const reference = words.join("");
  return products.filter((product) => {
    if (baseSong && !product.compatibleVehicles.some(v => v.brandSlug === "byd" && v.modelSlug === "song")) return false;
    if (sealSedan && !product.compatibleVehicles.some(v => v.brandSlug === "byd" && v.modelSlug === "seal")) return false;
    const vehicles = product.compatibleVehicles.map((v) => v.brandSlug + " " + v.modelSlug).join(" ");
    const text = normalize([product.name, product.category, product.reference, vehicles].join(" "));
    const tokens = text.split(" ");
    return words.every(word => tokens.some(token => token === word || token === word + "s" || word === token + "s")) ||
      normalize(product.reference).replace(/ /g, "").includes(reference);
  });
}

// Offer a relevant guide when a phrase or a sourcing request has no SKU match.
const guides: [RegExp, string, string][] = [
  [/الشاحنات/, "/ar", "قطع غيار الشاحنات الصينية"],
  [/[\u0600-\u06ff]/, "/ar", "قطع غيار السيارات الصينية"],
  [/grossiste|importateur|fournisseur/, "/garages-carrosseries", "Devis pour professionnels"],
  [/origine|originales?|oem/, "/verification-vin", "Vérifier une référence constructeur"],
  [/forland/, "/poids-lourds#forland-l5", "Pièces Forland L5"],
  [/pick up/, "/marque/great-wall", "Pièces de pick-up Great Wall"],
  [/poids lourds?|camions?|utilitaires?/, "/poids-lourds", "Devis pour poids lourds et flottes"],
  [/cremaillere|direction/, "/categorie/direction", "Rechercher une crémaillère par VIN"],
  [/antigel|liquide de refroidissement|collier de serrage/, "/categorie/refroidissement", "Demander une référence de refroidissement"],
  [/amortisseur|suspension/, "/pieces/suspension-maroc", "Prix et références des amortisseurs"],
  [/plaquette|disque de frein/, "/pieces/freinage-maroc", "Comparer les pièces de freinage"],
  [/tolerie|capot|renfort/, "/categorie/carrosserie/tolerie", "Devis de tôlerie"],
  [/atelier|garage|accidente/, "/garages-carrosseries", "Devis de pièces pour ateliers"],
  [/carrosserie/, "/categorie/carrosserie", "Catalogue de carrosserie"],
  [/feux? arriere/, "/pieces/feu-arriere-maroc", "Identifier un feu arrière"],
  [/optique|phare/, "/pieces/phares-maroc", "Comparer les optiques avant"],
  [/retroviseur/, "/pieces/retroviseur-maroc", "Choisir un rétroviseur"],
  [/entretien|revision|diagnostic/, "/entretien-voiture", "Préparer un devis de révision"],
];

export function guideForQuery(query: string) {
  const normalized = normalize(query);
  const link = (path: string, label: string) => ({ path, label });
  const guide = guides.find(([pattern]) => pattern.test(normalized));
  if (guide && /[\u0600-\u06ff]/.test(normalized)) return link(guide[1], guide[2]);
  const model = normalized.match(/\b(dongfeng captain (?:3400|3500|7500)|dfsk (?:k01|c31|c35))\b/);
  if (model) return link("/utilitaires/" + model[1].replaceAll(" ", "-"), "Vérifier la pièce sur cet utilitaire");
  const truck = normalized.match(/\b(howo|shacman|sitrak|sinotruk|foton|dongfeng)\b/);
  if (truck && (truck[1] !== "dongfeng" || /captain|gasoil|camion/.test(normalized))) {
    const slug = normalized.includes("howo") ? "howo" : truck[1];
    return link("/poids-lourds/" + slug, "Demander une pièce pour ce camion");
  }
  const make = normalized.match(/\b(byd|gwm|great wall|geely|changan|chery|mg3?|haval|jetour|dfsk|dongfeng|jac|baic|faw)\b/);
  if (make) {
    const slug = make[1].replace(/^mg3$/, "mg").replace(/^(gwm|great wall)$/, "great-wall");
    return link("/marque/" + slug, "Voir les demandes par modèle et vérifier le VIN");
  }
  const extra = normalized.match(/\b(gac|omoda|jaecoo|exeed|deepal|seres|leapmotor|tank|xpeng|soueast|zeekr)\b/);
  if (extra) return link("/marques-chinoises#" + extra[1], "Recherche de pièces sur demande");
  if (guide) return link(guide[1], guide[2]);
  const city = normalized.match(/\b(casablanca|rabat|tanger|marrakech|agadir|fes|meknes|oujda|kenitra|tetouan|el jadida)\b/);
  if (city) return link("/pieces-voitures-chinoises/" + city[1].replace(" ", "-"), "Pièces et livraison dans votre ville");
  if (/filtre/.test(normalized)) return link("/pieces/filtres-maroc", "Choisir ses filtres");
  if (/chinois|marques/.test(normalized)) return link("/marques-chinoises", "Voir les marques de véhicules chinois");
  if (/^(vente )?pieces? (auto|automobiles?|de rechange)/.test(normalized)) return link("/boutique", "Parcourir le catalogue");
  return undefined;
}
