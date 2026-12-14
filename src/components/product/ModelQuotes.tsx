import { modelRequests, partNames, truckRequests, type Part } from "@/data/partsRequests";
import { buildWhatsAppLink } from "@/lib/whatsapp";

const truckFields: Partial<Record<Part, string>> = {
  oil: "Code moteur et référence du filtre",
  diesel: "Code moteur et référence du filtre primaire ou secondaire",
  air: "Code moteur, référence et dimensions du filtre",
  mirror: "Côté, glace ou bloc complet et options électriques",
  lamp: "Côté, référence sur l’étiquette et photo du connecteur",
  shock: "Tonnage, essieu, côté et photos des fixations",
  leaf: "Tonnage, essieu, largeur et épaisseur de la lame",
  lining: "Essieu, dimensions et nombre de jeux",
  clutch: "Gamme si connue et code de boîte",
};

export function ModelQuotes({ slug, truck = false }: { slug: string; truck?: boolean }) {
  const requests = (truck ? truckRequests : modelRequests)[slug];
  if (!requests?.length) return null;
  function quote(subject: string, part?: Part) {
    const details = part && truckFields[part];
    const message = [
      "Bonjour CHINAPAL, je recherche des pièces pour ce véhicule.",
      `Demande : ${subject}`,
      "Année et VIN :",
      "Motorisation :",
      "Référence ou photo :",
      ...(truck ? [`${details ?? "Essieu et configuration"} :`] : []),
      "Quantité et ville :",
      "Merci de vérifier la compatibilité, le prix et la disponibilité.",
    ].join("\n");
    return buildWhatsAppLink({ message });
  }
  return <section className="my-6 rounded-xl border bg-white p-5">
    <h2 className="font-display text-xl font-bold">{truck ? "Pièces par modèle de camion" : "Devis par modèle et par pièce"}</h2>
    <p className="my-2 text-sm text-neutral-600">Sélectionnez votre modèle pour préparer une demande WhatsApp. Chaque référence et sa disponibilité restent à confirmer par VIN.</p>
    {requests.map(({name,parts,hint}) => <details key={name} className="border-t py-3">
      <summary className="cursor-pointer font-semibold">Pièces {name}</summary>
      {hint && <p className="mt-2 max-w-2xl text-sm">{hint}</p>}
      <div className="mt-3 flex flex-wrap gap-2">
        {parts?.map(key => {
          const subject = partNames[key] + " " + name;
          return <a key={key} href={quote(subject, key)} className="rounded-lg border px-3 py-2 text-sm hover:border-brand-red">{subject}</a>;
        })}
        <a className="rounded-lg bg-brand-red px-3 py-2 text-sm font-semibold text-white" href={quote(name)}>{parts ? "Autre pièce" : "Demander un devis"} · {name}</a>
      </div>
    </details>)}
  </section>;
}
