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
  const dfsk = normalized.match(/\bdfsk (k01|c31|c35)\b/);
  if (dfsk) return link("/utilitaires/dfsk-" + dfsk[1], "Vérifier la pièce sur cet utilitaire");
  const captain = normalized.match(/\bcaptain ?(3400|3500(?: ?l)?|7500)\b/);
  if (captain) {
    // The 3500 guide explains the L suffix. It does not establish shared fitment.
    const version = captain[1].slice(0, 4);
    return link("/utilitaires/dongfeng-captain-" + version, "Vérifier la version du Dongfeng Captain " + version);
  }
  // Prefer the family or model over an umbrella make such as Sinotruk.
  if (/\b(howo|sitrak|c ?7h)\b/.test(normalized)) {
    const howo = /\bhowo\b/.test(normalized);
    const sitrak = /\b(sitrak|c ?7h)\b/.test(normalized);
    if (howo && sitrak) return link("/poids-lourds/sinotruk", "Comparer les gammes HOWO et SITRAK");
    if (sitrak) return link("/poids-lourds/sitrak", "Vérifier une pièce SITRAK C7H");
    return link("/poids-lourds/howo", "Demander une pièce Sinotruk HOWO");
  }
  if (/\b(shacman|[fxm] ?3000)\b/.test(normalized)) return link("/poids-lourds/shacman", "Identifier les pièces Shacman");
  if (/\b(foton|auman|aumark)\b/.test(normalized)) return link("/poids-lourds/foton", "Demander une pièce Foton Auman ou Aumark");
  if (/\bsinotruk\b/.test(normalized)) return link("/poids-lourds/sinotruk", "Identifier votre gamme Sinotruk");
  if (/\bdongfeng\b/.test(normalized) && /captain|gasoil|camion/.test(normalized)) {
    return link("/poids-lourds/dongfeng", "Identifier les pièces de camion Dongfeng");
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
