import Link from "next/link";
import { ModelQuotes } from "@/components/product/ModelQuotes";
import { brands } from "@/data/brands";
import { fleetGuides } from "@/data/fleet";
import { buildMetadata } from "@/lib/seo";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export const metadata = buildMetadata({
  title: "Marques de voitures chinoises au Maroc",
  path: "/marques-chinoises",
  description: "Trouvez des pièces de rechange pour voitures chinoises, hybrides, pick-up et utilitaires au Maroc. Catalogue par marque et demande par VIN.",
});

const groups = [
  {title:"Carrosserie et éclairage",text:"Pour une aile, un phare ou un pare-chocs, photographiez la face du véhicule et les emplacements des capteurs. Indiquez la finition et le côté.",makes:["GAC","Exeed","Soueast","Seres"]},
  {title:"Équipement et entretien",text:"Indiquez le modèle, l’année et la motorisation. Pour une voiture hybride chinoise, distinguez le filtre à air du moteur thermique du filtre d’habitacle. Pour une électrique, précisez la version et le marché d’origine.",makes:["Deepal","Leapmotor","XPeng","Zeekr"]},
];

export default function Directory() {
  return <div className="mx-auto max-w-6xl px-4 py-10">
    <h1 className="font-display text-3xl font-bold md:text-4xl">Pièces auto par marque de voiture chinoise au Maroc</h1>
    <p className="my-4 max-w-3xl">Pour comparer le coût d’entretien de deux voitures chinoises au Maroc, demandez le prix du même panier de pièces pour chaque version. Les devis portent sur les pièces et leur livraison.</p>
    <h2 className="mt-8 text-xl font-bold">Catalogue par constructeur</h2>
    <div className="my-4 flex flex-wrap gap-3">{brands.map(b => <Link className="rounded-lg border bg-white px-4 py-3 font-semibold hover:text-brand-red" href={"/marque/"+b.slug} key={b.slug}>{b.slug === "great-wall" ? "GWM · Great Wall" : b.name}</Link>)}</div>
    <h2 className="mt-8 text-xl font-bold">Pièces sur demande pour SUV et voitures hybrides</h2>
    <div className="grid gap-x-4 md:grid-cols-3">{["tank","omoda","jaecoo"].map(slug=><div key={slug} id={slug} className="scroll-mt-44"><ModelQuotes slug={slug}/></div>)}</div>
    <div className="grid gap-5 md:grid-cols-2">{groups.map(g=><section key={g.title} className="rounded-xl border bg-white p-5">
      <h2 className="text-lg font-bold">{g.title}</h2><p className="my-3 text-sm">{g.text}</p>
      <div className="flex flex-wrap gap-2">{g.makes.map(make=><a key={make} id={make.toLowerCase()} className="scroll-mt-48 rounded-lg border px-3 py-2 text-sm font-semibold hover:text-brand-red target:border-brand-red" href={buildWhatsAppLink({message:`Bonjour CHINAPAL, je cherche des pièces ${make} au Maroc. Modèle, année, VIN, pièce et ville à préciser. Pouvez-vous vérifier la disponibilité ?`})}>Pièces {make} · WhatsApp</a>)}</div>
    </section>)}</div>
    <section className="my-8 rounded-xl bg-brand-charcoal p-6 text-white">
      <h2 className="text-xl font-bold">Camions, pick-up et utilitaires chinois</h2>
      <p className="my-3">Pour une demande groupée, séparez chaque véhicule par numéro de châssis. Précisez les quantités par essieu et la ville de livraison.</p>
      <div className="flex flex-wrap gap-4 underline">
        {fleetGuides.map(g=><Link key={g.slug} href={"/poids-lourds/"+g.slug}>{g.name}</Link>)}
        <Link href="/poids-lourds#forland">Forland L5</Link><Link href="/marque/jac">JAC X200</Link><Link href="/marque/dfsk">DFSK</Link><Link href="/marque/great-wall">GWM Poer</Link>
      </div>
    </section>
  </div>;
}
