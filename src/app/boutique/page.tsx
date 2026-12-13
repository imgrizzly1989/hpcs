import { seoCities } from "@/data/seoCities";
import { products } from "@/data/products";
import { guideForQuery, searchProducts } from "@/lib/searchProducts";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { ShopListing } from "@/components/shop/ShopListing";
import { buildMetadata } from "@/lib/seo";
import { buildWhatsAppLink } from "@/lib/whatsapp";

type Params = { searchParams: { q?: string | string[]; page?: string | string[] } };

function getListing({ q, page }: Params["searchParams"]) {
  const query = (Array.isArray(q) ? q[0] : q)?.trim() ?? "";
  const number = page === undefined ? 1 : typeof page === "string" && /^[1-9]\d*$/.test(page) ? Number(page) : NaN;
  return { query, number };
}

export function generateMetadata({ searchParams }: Params) {
  const { query, number } = getListing(searchParams);
  const nextPage = !query && number > 1;
  const metadata = buildMetadata({
    title: nextPage ? `Catalogue de pièces auto au Maroc — Page ${number}` : "Catalogue de pièces de rechange auto au Maroc",
    description: nextPage
      ? `Catalogue CHINAPAL, page ${number}. Comparez les pièces pour véhicules chinois et demandez un devis avec vérification par VIN au Maroc.`
      : "Boutique CHINAPAL : catalogue complet de pièces pour voitures chinoises au Maroc. Chery, Geely, MG, Haval, BYD. Devis WhatsApp, livraison 24-72h.",
    path: nextPage ? `/boutique?page=${number}` : "/boutique",
  });
  return query ? { ...metadata, robots: { index: false, follow: true } } : metadata;
}

export default function BoutiquePage({ searchParams }: Params) {
  const { query, number } = getListing(searchParams);
  const matches = query ? searchProducts(products, query) : products;
  const guide = number === 1 && matches.length === 0 ? guideForQuery(query) : undefined;
  return (
    <div className="mx-auto max-w-7xl px-4 md:px-6 py-8 md:py-12">
      <Breadcrumb items={[{ label: "Accueil", href: "/" }, { label: "Boutique" }]} />
      <div className="catalog-heading mt-4">
        <p className="text-xs font-bold uppercase tracking-widest text-brand-red">NOTRE CATALOGUE</p>
        <h1 className="mt-2 font-display text-3xl md:text-4xl font-bold tracking-tight text-brand-charcoal">{query ? "Résultats de recherche" : "Catalogue de pièces de rechange auto"}</h1>
        <p className="mt-2 text-neutral-600 leading-relaxed max-w-2xl">{query ? <>Recherche pour « {query} » · <Link href="/boutique" className="underline">Effacer</Link></> : <>Filtrez par marque, modèle ou catégorie. Pour un devis, consultez les <Link href="/entretien-voiture" className="underline">pièces de révision</Link> ou les <Link href="/poids-lourds" className="underline">pièces pour camions chinois</Link>.</>}</p>
      </div>
      <div className="mt-10">
        {guide ? (
          <section lang={guide.path === "/ar" ? "ar" : "fr"} dir={guide.path === "/ar" ? "rtl" : "ltr"} className="rounded-xl border bg-white p-5">
            <h2 className="font-bold">{guide.path === "/ar" ? "البحث عن قطع الغيار في المغرب" : "Trouver la bonne référence"}</h2>
            <Link className="mt-3 inline-block font-semibold text-brand-red underline" href={guide.path}>{guide.label}</Link>
          </section>
        ) : <ShopListing path={query ? "/boutique?q=" + encodeURIComponent(query) : "/boutique"} page={number} baseProducts={matches} />}
      </div>

      {!query && <section className="mt-8 rounded-xl border bg-white p-5">
        <h2 className="text-xl font-bold">Pièces de rechange en ligne au Maroc</h2>
        <p className="mt-3">Pour une demande de pièces détachées pour voitures chinoises, indiquez la référence OEM si vous la connaissez. Sélectionnez votre ville pour préparer la livraison depuis Casablanca.</p>
        <div className="mt-3 flex flex-wrap gap-4 text-sm font-semibold underline">
          {seoCities.map(city => <Link key={city.slug} href={"/pieces-voitures-chinoises/"+city.slug}>Pièces auto à {city.city}</Link>)}
        </div>
      </section>}
      {/* Shop footer CTA */}
      <div className="mt-16 rounded-3xl bg-brand-charcoal p-8 md:p-12 text-center text-white">
        <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight">Vous ne trouvez pas votre pièce ?</h2>
        <p className="mt-3 text-neutral-300 max-w-2xl mx-auto leading-relaxed">
          Envoyez-nous le numéro de châssis (VIN) de votre véhicule et la pièce recherchée — nous vérifierons la référence et la disponibilité.
        </p>
        <a
          href={buildWhatsAppLink({ message: `Bonjour CHINAPAL, je cherche une pièce. Demande : ${query.slice(0,160)}\nVIN, année et ville à préciser. Merci de confirmer le prix et la disponibilité.` })}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-6 py-3 font-bold text-white hover:bg-[#1ebe57]"
        >
          <MessageCircle className="h-5 w-5" />
          Contacter CHINAPAL sur WhatsApp
        </a>
        <p className="mt-4 text-xs text-neutral-400">
          Ou consultez <Link href="/faq" className="underline hover:text-white">notre FAQ</Link> pour les questions fréquentes.
        </p>
      </div>
    </div>
  );
}

