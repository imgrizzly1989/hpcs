import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { FleetBreadcrumb } from "@/components/product/FleetBreadcrumb";
import { FleetQuote } from "@/components/product/FleetQuote";
import { ModelQuotes } from "@/components/product/ModelQuotes";
import { fleetGuides } from "@/data/fleet";
import { logoGroups } from "@/data/logoGroups";
import { buildMetadata } from "@/lib/seo";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export const metadata = buildMetadata({
  title: "Pièces de rechange poids lourds chinois au Maroc",
  description: "Pièces pour camions Shacman, Sinotruk, HOWO, SITRAK, Foton et Dongfeng au Maroc. Identifiez le modèle et préparez un devis de flotte avec le modèle Excel.",
  path: "/poids-lourds",
});

const makes = [...new Map(logoGroups.slice(0, 2).flatMap(g => g.items).map(m => [m.slug, m])).values()];
const otherMakes = makes.filter(m => !fleetGuides.some(g => g.slug === m.slug));

function quoteFor(name: string) {
  return buildWhatsAppLink({
    message: `Bonjour CHINAPAL, je souhaite un devis pour ${name}.\nModèle et année :\nVIN ou numéro de série :\nPièce, référence et quantité :\nVille :\nPouvez-vous vérifier la disponibilité ?`,
  });
}

export default function FleetPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <FleetBreadcrumb />
      <h1 className="my-5 max-w-3xl font-display text-3xl font-bold md:text-4xl">Pièces de rechange pour poids lourds chinois au Maroc</h1>
      <p className="max-w-3xl leading-relaxed">
        Choisissez le modèle indiqué sur la plaque de cabine pour vérifier les filtres, le freinage, la suspension ou les pièces de carrosserie.
        Pour plusieurs véhicules, <a className="font-semibold underline" href="#devis-flotte">préparez une liste par camion</a>.
      </p>

      <nav aria-label="Guides par marque de camion" className="my-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {fleetGuides.map(guide => {
          const make = makes.find(m => m.slug === guide.slug);
          return (
            <div key={guide.slug} id={guide.slug} className="flex scroll-mt-44 flex-col rounded-xl border bg-white hover:border-brand-red target:border-brand-red">
              <Link href={"/poids-lourds/" + guide.slug} className="flex flex-1 items-center gap-4 p-4">
                {make && <Image src={make.logo} width={80} height={48} alt="" unoptimized className="h-12 w-16 shrink-0 object-contain" />}
                <span className="flex-1">
                  <span className="block font-display text-lg font-bold">{guide.name}</span>
                  <span className="text-sm text-neutral-600">{guide.models}</span>
                </span>
                <ArrowRight className="h-4 w-4 shrink-0 text-brand-red" aria-hidden="true" />
              </Link>
              <a className="mx-4 border-t py-3 text-sm font-semibold text-brand-red hover:underline" href={quoteFor(guide.name)}>
                Devis {guide.name} sur WhatsApp
              </a>
            </div>
          );
        })}
      </nav>

      <section className="max-w-3xl">
        <h2 className="font-display text-xl font-bold">Quelles informations joindre au devis ?</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
          <li><strong>Pour une révision</strong>, indiquez le code moteur et détaillez les filtres à huile, à gasoil et à air sur des lignes séparées.</li>
          <li><strong>Pour les freins ou la suspension</strong>, précisez la position de l’essieu et le nombre de pièces ou de jeux. Distinguez la remorque du porteur.</li>
          <li><strong>Pour une benne ou un équipement</strong>, joignez la plaque du matériel concerné en plus de celle du camion.</li>
        </ul>
      </section>
      <div id="devis-flotte" className="scroll-mt-44"><FleetQuote /></div>

      <h2 className="font-display text-xl font-bold">Camions légers et utilitaires à Casablanca</h2>
      <p className="mt-2">
        Retrouvez les demandes pour <Link className="underline" href="/marque/jac">JAC X200</Link> et
        les <Link className="underline" href="/marque/dfsk">utilitaires DFSK</Link>. Pour un Forland, vérifiez le suffixe du modèle sur la plaque.
      </p>
      <div id="forland-l5" className="scroll-mt-44"><ModelQuotes slug="forland" truck /></div>
      <h2 className="mb-5 font-display text-2xl font-bold">Autres camions, utilitaires, autocars et matériel industriel</h2>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {otherMakes.map(m => {
          return (
            <section id={m.slug} key={m.slug} className="scroll-mt-44 rounded-xl border bg-white p-5 target:border-brand-red">
              <Image src={m.logo} width={100} height={40} alt="" className="h-10 w-24 object-contain object-left" unoptimized />
              <h3 className="my-3 text-xl font-bold">{m.name}</h3>
              {m.slug === "forland" && <Link className="mb-3 block text-sm underline" href="#forland-l5">Pièces Forland L5</Link>}
              {m.slug === "dfsk" && <Link className="mb-3 block text-sm underline" href="/marque/dfsk">K01, C31 et C35</Link>}
              <a href={quoteFor(m.name)} className="text-sm font-bold text-brand-red">Demander un devis {m.name} sur WhatsApp</a>
            </section>
          );
        })}
      </div>
      <p className="mt-8 text-sm text-neutral-600">Les marques et logos identifient les véhicules et équipements concernés. CHINAPAL est un fournisseur indépendant.</p>
    </div>
  );
}
