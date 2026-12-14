import Link from "next/link";
import { notFound } from "next/navigation";
import { commercialModels } from "@/data/commercialModels";
import { products } from "@/data/products";
import { ProductGrid } from "@/components/shop/ProductGrid";
import { buildMetadata } from "@/lib/seo";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export const generateStaticParams = () => commercialModels.map(({ slug }) => ({ slug }));

function findVehicle(slug: string) {
  return commercialModels.find(item => item.slug === slug) ?? notFound();
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const vehicle = findVehicle(params.slug);
  return buildMetadata({
    title: `Pièces ${vehicle.name} au Maroc`,
    path: "/utilitaires/" + vehicle.slug,
    description: vehicle.guide?.description ?? `Demandez un devis pour votre ${vehicle.name} au Maroc. Envoyez le numéro de châssis et une photo sur WhatsApp pour vérifier la référence.`,
  });
}

export default function CommercialPage({ params }: { params: { slug: string } }) {
  const vehicle = findVehicle(params.slug);
  const matches = products.filter(p => p.compatibleVehicles.some(v => v.brandSlug === vehicle.brand && v.modelSlug === vehicle.model));
  const { guide } = vehicle;
  const fields = ["Année", "Numéro de châssis (VIN)", "Pièce et référence éventuelle", ...(guide?.quoteFields ?? []), "Ville"];
  const message = [
    `Bonjour CHINAPAL, je recherche une pièce pour ${vehicle.name}.`,
    ...fields.map(field => `${field} : `),
    "Je joins une photo de la pièce. Merci de confirmer la compatibilité, la disponibilité et le prix.",
  ].join("\n");
  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <Link className="font-semibold text-brand-red" href={"/marque/" + vehicle.brand}>Toutes les pièces {vehicle.brand === "dfsk" ? "DFSK" : "Dongfeng"}</Link>
      <h1 className="my-5 font-display text-3xl font-bold">Pièces {vehicle.name} au Maroc</h1>
      <section className="max-w-3xl rounded-2xl border bg-white p-6">
        <h2 className="text-xl font-bold">{guide?.heading ?? "Identifier la bonne référence"}</h2>
        <p className="mt-3">{vehicle.note}</p>
        {guide && (
          <>
            <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed">
              {guide.checks.map(check => <li key={check}>{check}</li>)}
            </ul>
            <h3 className="mt-5 font-bold">Exemple de demande pour un {vehicle.name}</h3>
            <blockquote className="mt-2 border-l-4 border-brand-red bg-neutral-50 p-4 text-sm leading-relaxed">
              « {guide.example} »
            </blockquote>
          </>
        )}
        <p className="my-4">Envoyez l’année, le numéro de châssis (VIN), le nom de la pièce et une photo. Recherche sur demande, sous réserve de confirmation du fournisseur avant devis.</p>
        <a href={buildWhatsAppLink({ message })} className="inline-block rounded-xl bg-brand-red px-5 py-3 font-bold text-white">Demander un devis WhatsApp</a>
      </section>
      {guide && (
        <nav aria-label="Autres modèles Dongfeng Captain" className="mt-6 flex flex-wrap gap-4 font-semibold text-brand-red underline">
          <Link href="/poids-lourds/dongfeng">Guide des pièces pour camions Dongfeng</Link>
          {commercialModels.filter(item => item.brand === vehicle.brand && item.slug !== vehicle.slug).map(item => (
            <Link key={item.slug} href={`/utilitaires/${item.slug}`}>{item.name}</Link>
          ))}
        </nav>
      )}
      {matches.length > 0 && <section><h2 className="my-6 text-2xl font-bold">Références à vérifier par VIN</h2><ProductGrid products={matches} /></section>}
    </div>
  );
}
