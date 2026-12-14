import type { Product } from "@/types";

interface PartGuide {
  heading: string;
  detail: string;
  meta: string;
  quote: string;
  links: { slug: string; label: string }[];
}

// A matching catalogue entry is a comparison, never proof of interchangeability.
// Only link an unambiguous match for the same vehicle, years and engine list.
function findPart(current: Product, catalogue: Product[], name: string) {
  if (current.compatibleVehicles.length !== 1) return;
  const [vehicle] = current.compatibleVehicles;
  const matches = catalogue.filter((p) => {
    if (p.name !== name || p.id === current.id || p.compatibleVehicles.length !== 1) return false;
    const [v] = p.compatibleVehicles;
    return v.brandSlug === vehicle.brandSlug && v.modelSlug === vehicle.modelSlug &&
      v.years[0] === vehicle.years[0] && v.years[1] === vehicle.years[1] &&
      v.engines.length === vehicle.engines.length && v.engines.every(e => vehicle.engines.includes(e));
  });
  return matches.length === 1 ? matches[0] : undefined;
}

export function partGuide(part: Product, catalogue: Product[]): PartGuide | undefined {
  const model = part.specs["Modèle"];
  if (!model) return;

  if (part.name === `Cache antibrouillard ${model}`) {
    const links = ["gauche", "droit"].flatMap(side => {
      const label = `Feu antibrouillard avant ${side}`;
      const lamp = findPart(part, catalogue, `${label} ${model}`);
      return lamp ? [{ slug: lamp.slug, label }] : [];
    });
    return {
      heading: "Cache seul ou feu antibrouillard ?",
      detail: "Le cache habille l’ouverture du pare-chocs. Si le verre du feu est aussi cassé, précisez si vous souhaitez un devis pour les deux pièces.",
      meta: "Vérifiez la forme, les clips et le côté du cache avant. Devis par photo et VIN au Maroc.",
      quote: "Côté gauche ou droit et année à préciser. Je peux joindre le VIN, une photo de l’ouverture du pare-chocs et des clips du cache.",
      links,
    };
  }

  const mirror = `Rétroviseur extérieur droit ${model}`;
  const electric = `Rétroviseur extérieur droit (électrique) ${model}`;
  if (part.name === mirror || part.name === electric) {
    const isElectric = part.name === electric;
    const peer = findPart(part, catalogue, isElectric ? mirror : electric);
    if (!peer) return;
    return {
      heading: isElectric ? "Quelles fonctions électriques vérifier ?" : "Comment identifier le rétroviseur droit ?",
      detail: isElectric
        ? "Le réglage électrique ne garantit pas le rabattement motorisé. Indiquez les commandes disponibles et joignez une photo de la prise pour comparer la forme et le nombre de broches."
        : "Cette fiche ne précise pas le mode de réglage. Vérifiez la commande du miroir dans l’habitacle et photographiez la base côté portière. Indiquez si vous cherchez le bloc complet, la glace ou la coque.",
      meta: isElectric
        ? "Comparez la prise, les broches et les options de rabattement avant le devis par VIN."
        : "Précisez la commande, le support et les éléments à remplacer. Devis au Maroc par VIN.",
      quote: isElectric
        ? "Je peux préciser l’année, le VIN, les fonctions électriques et joindre une photo du connecteur."
        : "Je peux préciser l’année, le VIN, le mode de réglage et joindre une photo de la base côté portière.",
      links: [{ slug: peer.slug, label: `${isElectric ? "Réglage à vérifier" : "Version électrique"} · ${peer.reference}` }],
    };
  }

  if (!/^(Phare avant|Feu arrière) (gauche|droit) /.test(part.name)) return;
  const peer = findPart(part, catalogue, part.name);
  const lighting = part.category === "eclairage";
  if (!peer || peer.category !== (lighting ? "carrosserie" : "eclairage")) return;
  const front = part.name.startsWith("Phare avant");
  const check = lighting
    ? (front ? "Étiquette et prise du phare" : "Connecteur et fonctions du feu")
    : (front ? "Contour et fixations du phare" : "Emplacement et fixations du feu");
  const detail = lighting
    ? front
      ? "Relevez le numéro complet du bloc, suffixe compris. Pour le branchement, repérez la prise principale du phare plutôt que celle d’une ampoule."
      : "Indiquez quelles fonctions sont regroupées dans le bloc, par exemple le clignotant ou le feu de recul. Si le porte-ampoules est accessible, relevez son numéro."
    : front
      ? "Après un choc, photographiez la jonction du phare avec la calandre et l’aile. Si une patte est cassée, montrez aussi son emplacement."
      : "Une vue arrière complète permet de situer le feu sur l’aile ou sur la partie ouvrante. Entourez le bloc à remplacer sur la photo si le feu est en plusieurs parties.";
  return {
    heading: check,
    detail: `${detail} Avant de choisir entre les deux codes CHINAPAL, faites confirmer la référence du fournisseur.`,
    meta: `${check} à vérifier sur photo. Devis par VIN au Maroc.`,
    quote: lighting
      ? "Je peux joindre l’année, le VIN et des photos de l’étiquette et de la prise du bloc."
      : "Je peux joindre l’année, le VIN et des photos du contour et des fixations sur le véhicule.",
    links: [{ slug: peer.slug, label: `${lighting ? "Fixations" : "Branchement"} · ${peer.reference}` }],
  };
}
