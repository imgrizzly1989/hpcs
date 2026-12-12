import Link from "next/link";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { Breadcrumb } from "@/components/ui/Breadcrumb";

export const metadata = buildMetadata({
  title: "Entretien voiture au Maroc | Prix des pièces",
  description: "Préparez la révision de votre voiture chinoise. Demandez le prix des filtres, des freins et des amortisseurs par VIN, avec livraison au Maroc.",
  path: "/entretien-voiture",
});

const jobs = [
  ["Filtres de révision", "Précisez la motorisation et le kilométrage. Reprenez la liste du carnet d’entretien pour distinguer filtre à huile, filtre à air et filtre d’habitacle.", "/pieces/filtres-maroc"],
  ["Plaquettes et disques de frein", "Indiquez avant ou arrière. Pour comparer le prix, demandez le nombre de disques et de jeux de plaquettes compris dans le devis.", "/pieces/freinage-maroc"],
  ["Amortisseurs de voiture", "Précisez le côté et l’essieu, puis indiquez si votre garage a inclus les coupelles ou les butées sur sa liste.", "/pieces/suspension-maroc"],
  ["Crémaillère et direction", "Joignez la référence exacte et le type d’assistance figurant sur le devis de réparation. Recherche sur demande.", "/categorie/direction"],
  ["Antigel et refroidissement", "Relevez la spécification constructeur et le volume souhaité pour comparer le prix par litre. Disponibilité à confirmer.", "/categorie/refroidissement"],
  ["Éclairage et optiques", "Une photo du bloc optique permet de distinguer la version et le côté. Précisez si vous recherchez le phare complet ou un élément séparé.", "/pieces/phares-maroc"],
];

export default function Maintenance() {
  const message = "Bonjour CHINAPAL, je souhaite un devis détaillé pour ma révision.\nMarque, modèle et année :\nVIN et moteur :\nKilométrage :\nPièces et quantités :\nVille :\nJe peux joindre la liste de mon garage.";
  return <div className="mx-auto max-w-6xl px-4 py-10">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(breadcrumbJsonLd([{name:"Accueil",url:"/"},{name:"Entretien voiture",url:"/entretien-voiture"}]))}} />
    <Breadcrumb items={[{label:"Accueil",href:"/"},{label:"Entretien voiture"}]} />
    <h1 className="my-5 max-w-4xl font-display text-3xl font-bold md:text-5xl">Quel est le prix des pièces pour l’entretien de votre voiture au Maroc ?</h1>
    <p className="max-w-3xl leading-relaxed">Pour comparer le coût d’une révision, séparez les pièces, la livraison et la main-d’œuvre. CHINAPAL chiffre les pièces de rechange pour voitures chinoises à partir du numéro de châssis (VIN). Votre garage chiffre le diagnostic et la pose.</p>
    <a className="my-6 inline-flex rounded-lg bg-brand-red px-5 py-3 font-bold text-white" href={buildWhatsAppLink({message})}>Envoyer ma liste de pièces sur WhatsApp</a>
    <h2 className="mb-3 text-xl font-bold">Quel kit d’entretien pour une voiture chinoise ?</h2>
    <p className="mb-5 max-w-3xl">Demandez le prix du filtre à huile séparément pour le moteur thermique. Distinguez le filtre à air du moteur et le filtre d’habitacle. Pour une hybride, précisez la version exacte. Pour l’entretien d’une voiture électrique, reprenez la liste du constructeur.</p>
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {jobs.map(([name, note, href]) => <section key={href} className="rounded-xl border bg-white p-5">
        <h2 className="text-lg font-bold"><Link className="underline underline-offset-4 hover:text-brand-red" href={href}>{name}</Link></h2>
        <p className="mt-3 text-sm leading-relaxed text-neutral-700">{note}</p>
      </section>)}
    </div>
    <section className="mt-8 rounded-xl bg-brand-charcoal p-6 text-white">
      <h2 className="text-xl font-bold">Du diagnostic de la voiture au devis de pièces</h2>
      <p className="my-3 max-w-3xl">Envoyez la page du rapport de diagnostic qui précise les pièces à remplacer. Masquez vos coordonnées personnelles. Un code défaut seul ne permet pas de choisir une référence.</p>
      <div className="flex flex-wrap gap-5 font-semibold underline">
        <Link href="/garages-carrosseries">Ateliers et garages</Link>
        <Link href="/poids-lourds">Entretien de flottes et poids lourds</Link>
        <Link href="/verification-vin">Vérification par VIN</Link>
      </div>
    </section>
  </div>;
}
