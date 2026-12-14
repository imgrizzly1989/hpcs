import { buildWhatsAppLink } from "@/lib/whatsapp";

export function FleetQuote({ name = "ma flotte", question }: { name?: string; question?: string }) {
  const message = `Bonjour CHINAPAL, demande de devis pour ${name}.\nSociété et ville :\nModèle, année et VIN :\n${question ? question + " :\n" : ""}Pièce / référence / quantité :\nDélai souhaité :\nJe joins les photos ou ma liste de pièces. Merci de confirmer les disponibilités et les prix.`;
  return (
    <section className="my-8 rounded-2xl bg-brand-charcoal p-6 text-white md:p-8">
      <h2 className="font-display text-2xl font-bold">Devis pour un véhicule ou une flotte</h2>
      <p className="my-4 max-w-3xl text-sm leading-relaxed">Envoyez votre liste Excel ou PDF par e-mail ou joignez-la dans WhatsApp. Prévoyez une ligne par pièce avec le modèle, le numéro de châssis, la référence si connue et la quantité. Ajoutez la ville de livraison et la date souhaitée.</p>
      <a href="/documents/devis-flotte-chinapal.xlsx" download className="mb-5 inline-flex text-sm font-semibold underline underline-offset-4">
        Télécharger le modèle Excel de demande de devis (XLSX)
      </a>
      <div className="flex flex-wrap items-center gap-4">
        <a className="rounded-lg bg-brand-red px-4 py-3 font-bold" href={buildWhatsAppLink({message})}>Devis WhatsApp</a>
        <a className="break-all text-sm font-bold underline" href={"mailto:contact@chinapieceauto.com?subject=" + encodeURIComponent("Devis pièces pour " + name)}>contact@chinapieceauto.com</a>
      </div>
      <p className="mt-4 text-xs text-neutral-300">Recherche sur demande. Compatibilité, stock, prix et délais à confirmer pour chaque référence.</p>
    </section>
  );
}
