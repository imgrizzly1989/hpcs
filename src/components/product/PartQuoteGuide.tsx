import Link from "next/link";
import { buildWhatsAppLink } from "@/lib/whatsapp";

const topics = {
  "suspension-maroc": {
    heading: "Quel est le prix d’un amortisseur de voiture au Maroc ?",
    detail: "Pour comparer deux devis, vérifiez si le montant concerne une pièce, une paire ou un ensemble avec coupelles. Précisez l’essieu avant ou arrière, le côté et la référence relevée par votre mécanicien. La pose et le contrôle du carrossage se chiffrent séparément au garage.",
    request: "des amortisseurs", fields: "Essieu, côté, quantité et référence",
  },
  "freinage-maroc": {
    heading: "Prix des plaquettes et disques de frein au Maroc",
    detail: "Un jeu de plaquettes et une paire de disques correspondent à deux lignes de devis. Indiquez l’essieu et joignez la référence ou les dimensions relevées par le garage. Pour un poids lourd, précisez aussi la configuration des essieux.",
    request: "des pièces de freinage", fields: "Essieu, disques ou plaquettes, nombre de jeux",
  },
  "filtres-maroc": {
    heading: "Combien coûte un filtre à huile pour votre révision ?",
    detail: "Le prix dépend du moteur et du type de filtre. Pour une révision de voiture, indiquez si vous souhaitez uniquement le filtre à huile ou aussi les filtres à air, à carburant et d’habitacle prévus par votre atelier.",
    request: "des filtres de révision", fields: "Motorisation et liste des filtres",
  },
  "phares-maroc": {
    heading: "Quelle optique de voiture commander ?",
    detail: "Précisez si votre garage demande une ampoule, un feu de croisement ou un bloc optique complet. Joignez une photo du phare avant, de son étiquette et des fixations visibles. Deux versions d’un même modèle peuvent avoir des prises différentes.",
    request: "une optique avant", fields: "Côté, type d’éclairage et référence",
  },
  "feu-arriere-maroc": {
    heading: "Feu arrière sur le hayon ou sur l’aile ?",
    detail: "Sur certaines voitures, le feu arrière se compose de deux blocs. Une photo prise de dos permet de repérer la partie fixée au hayon et celle fixée à l’aile. Indiquez le côté gauche ou droit dans le sens de la marche.",
    request: "un feu arrière", fields: "Côté et emplacement sur le hayon ou l’aile",
  },
  direction: {
    heading: "Crémaillère de direction pour voiture chinoise",
    detail: "Recherche sur demande. Envoyez la référence de la crémaillère, le type d’assistance et le numéro de châssis. Si votre rapport de diagnostic automobile mentionne une biellette ou une rotule seule, précisez la pièce demandée par le garage avant de chiffrer l’ensemble.",
    request: "une pièce de direction", fields: "Crémaillère, biellette ou rotule, type d’assistance et référence",
  },
  refroidissement: {
    heading: "Antigel pour voiture au Maroc, comment demander un prix ?",
    detail: "Pour une recherche sur demande, indiquez la spécification du liquide de refroidissement donnée par le constructeur, le volume et le conditionnement souhaité. Pour un collier de serrage automobile, ajoutez le diamètre et une photo de la durite concernée.",
    request: "une référence pour le circuit de refroidissement", fields: "Pièce ou liquide, spécification, dimensions ou volume",
  },
  tolerie: {
    heading: "Prix des pièces de tôlerie automobile au Maroc",
    detail: "Pour un capot de voiture, une aile ou une porte, indiquez le type de carrosserie, l’année et le côté. Après un choc, distinguez la pièce extérieure du renfort de pare-chocs. Le devis CHINAPAL couvre les pièces. Le redressage, la peinture et la pose relèvent de votre atelier.",
    request: "des pièces de tôlerie", fields: "Éléments de carrosserie, côté, version et quantité",
  },
};

export function PartQuoteGuide({ topic }: { topic: string }) {
  if (!Object.hasOwn(topics, topic)) return null;
  const item = topics[topic as keyof typeof topics];
  const message = `Bonjour CHINAPAL, je souhaite un devis pour ${item.request}.\nModèle et année :\nVIN :\n${item.fields} :\nVille :\nMerci de confirmer le prix et la disponibilité.`;
  return (
    <section className="mt-6 rounded-xl border border-neutral-200 bg-white p-5">
      <h2 className="font-display text-xl font-bold">{item.heading}</h2>
      <p className="my-3 max-w-4xl text-sm leading-relaxed text-neutral-700">{item.detail}</p>
      <div className="flex flex-wrap items-center gap-4 text-sm font-semibold">
        <a className="rounded-lg bg-brand-red px-4 py-3 text-white" href={buildWhatsAppLink({message})}>Demander le prix sur WhatsApp</a>
        <Link className="underline" href="/entretien-voiture">Préparer une révision</Link>
        <Link className="underline" href="/poids-lourds">Devis pour poids lourds</Link>
      </div>
    </section>
  );
}
