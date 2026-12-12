import { modelRequests, partNames, truckRequests } from "@/data/partsRequests";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export function ModelQuotes({ slug, truck = false }: { slug: string; truck?: boolean }) {
  const requests = (truck ? truckRequests : modelRequests)[slug];
  if (!requests?.length) return null;
  function quote(subject: string) {
    return buildWhatsAppLink({message: `Bonjour CHINAPAL, je recherche des pièces pour ce véhicule.\nDemande : ${subject}\nAnnée et VIN :\nMotorisation :\nRéférence ou photo :\n${truck ? "Essieu et configuration :\\n" : ""}Quantité et ville :\nMerci de vérifier la compatibilité, le prix et la disponibilité.`});
  }
  return <section className="my-6 rounded-xl border bg-white p-5">
    <h2 className="font-display text-xl font-bold">{truck ? "Pièces par modèle de camion" : "Devis par modèle et par pièce"}</h2>
    <p className="my-2 text-sm text-neutral-600">Sélectionnez votre modèle pour préparer une demande WhatsApp. Chaque référence et sa disponibilité restent à confirmer par VIN.</p>
    {truck && <p className="mb-3 text-sm">Pour un filtre à gasoil de camion chinois, indiquez le code moteur. Pour le freinage, précisez le type de frein et l’essieu concerné.</p>}
    {requests.map(({name,parts,hint}) => <details key={name} className="border-t py-3">
      <summary className="cursor-pointer font-semibold">Pièces {name}</summary>
      {hint && <p className="mt-2 max-w-2xl text-sm">{hint}</p>}
      <div className="mt-3 flex flex-wrap gap-2">
        {parts?.map(key => {
          const subject = partNames[key] + " " + name;
          return <a key={key} href={quote(subject)} className="rounded-lg border px-3 py-2 text-sm hover:border-brand-red">{subject}</a>;
        })}
        <a className="rounded-lg bg-brand-red px-3 py-2 text-sm font-semibold text-white" href={quote(name)}>{parts ? "Autre pièce" : "Demander un devis"} · {name}</a>
      </div>
    </details>)}
  </section>;
}
