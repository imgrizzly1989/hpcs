import type { Product } from "@/types";

function normalize(value: string) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

export function searchProducts(products: Product[], query: string) {
  const normalized = normalize(query);
  if (!normalized) return [];
  const words = normalized.split(" ");
  const reference = words.join("");
  return products.filter((product) => {
    const vehicles = product.compatibleVehicles.map((v) => v.brandSlug + " " + v.modelSlug).join(" ");
    const text = normalize([product.name, product.category, product.reference, vehicles].join(" "));
    return words.every((word) => text.includes(word)) ||
      normalize(product.reference).replace(/ /g, "").includes(reference);
  });
}

// Offer a relevant guide when a phrase or a sourcing request has no SKU match.
const guides: [RegExp, string, string][] = [
  [/poids lourds?|camions?|shacman|sinotruk|howo|sitrak|foton/, "/poids-lourds", "Devis pour poids lourds et flottes"],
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
  return guides.find(([pattern]) => pattern.test(normalized));
}
