import { ModelQuotes } from "@/components/product/ModelQuotes";
import Link from "next/link";
import Image from "next/image";
import { fleetGuides } from "@/data/fleet";
import { logoGroups } from "@/data/logoGroups";
import { buildMetadata } from "@/lib/seo";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { FleetQuote } from "@/components/product/FleetQuote";

export const metadata = buildMetadata({
  title: "Pièces de rechange poids lourds chinois au Maroc",
  description: "Devis pour camions et flottes au Maroc. Pièces Shacman, Sinotruk HOWO, SITRAK, FAW, Foton et Dongfeng. Envoyez vos VIN, références et quantités.",
  path: "/poids-lourds",
});

export default function FleetPage() {
  const makes = [...new Map(logoGroups.slice(0, 2).flatMap(g => g.items).map(m => [m.slug, m])).values()];
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <Link href="/" className="text-sm font-bold text-brand-red">Accueil CHINAPAL</Link>
      <h1 className="my-5 max-w-3xl font-display text-4xl font-bold">Pièces de rechange pour poids lourds chinois au Maroc</h1>
      <p className="max-w-3xl leading-relaxed">Transporteurs, ateliers et responsables de parc, regroupez vos besoins en filtration, freinage, suspension, transmission et carrosserie. Pour les camions de chantier, précisez si la pièce appartient au châssis ou à l’équipement monté.</p>
      <p className="mt-3 max-w-3xl leading-relaxed">Pour l’entretien de votre parc de véhicules industriels, indiquez les quantités par camion et distinguez les pièces urgentes du stock de maintenance. Joignez les références constructeur relevées par votre atelier.</p>
      <h2 className="mt-6 text-xl font-bold">Pièces pour camions et utilitaires à Casablanca</h2>
      <p className="mt-2">Demandez le prix d’un kit de filtration pour camion chinois en précisant le filtre à huile, le filtre à gasoil et le filtre à air souhaités. Pour les utilitaires, consultez les <Link className="underline" href="/marque/jac">pièces JAC X200</Link> et les <Link className="underline" href="/marque/dfsk">pièces DFSK</Link>.</p>
      <div id="forland-l5" className="scroll-mt-44"><ModelQuotes slug="forland" truck /></div>
      <FleetQuote />
      <h2 className="mb-5 text-2xl font-bold">Camions, utilitaires, autocars et matériel industriel</h2>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {makes.map(m => {
          const guide = fleetGuides.find(g => g.slug === m.slug);
          const href = buildWhatsAppLink({message: `Bonjour CHINAPAL, demande professionnelle ${m.name}. Modèle et année, VIN ou numéro de série, pièce, référence, quantité et ville à préciser. Pouvez-vous vérifier la disponibilité ?`});
          return <section id={m.slug} key={m.slug} className="scroll-mt-44 rounded-xl border bg-white p-5 target:border-brand-red">
            <Image src={m.logo} width={100} height={40} alt="" className="h-10 w-24 object-contain object-left" unoptimized />
            <h3 className="my-3 text-xl font-bold">{m.name}</h3>
            {guide && <Link className="mb-3 block text-sm underline" href={"/poids-lourds/" + m.slug}>{guide.models}</Link>}
            {m.slug === "forland" && <Link className="mb-3 block text-sm underline" href="#forland-l5">Pièces Forland L5</Link>}
            {m.slug === "dfsk" && <Link className="mb-3 block text-sm underline" href="/marque/dfsk">K01, C31 et C35</Link>}
            <a href={href} className="text-sm font-bold text-brand-red">Demander un devis {m.name} sur WhatsApp</a>
          </section>;
        })}
      </div>
      <p className="mt-8 text-sm text-neutral-600">Les marques et logos identifient les véhicules et équipements concernés. CHINAPAL est un fournisseur indépendant.</p>
    </div>
  );
}
