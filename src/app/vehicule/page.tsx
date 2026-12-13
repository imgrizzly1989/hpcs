import Link from "next/link";
import { CheckCircle2, MessageCircle, Search, ShieldCheck } from "lucide-react";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { VehicleSelector } from "@/components/home/VehicleSelector";
import { ProductGrid } from "@/components/shop/ProductGrid";
import { brands, getBrand } from "@/data/brands";
import { products } from "@/data/products";
import { seoModels } from "@/data/seoModels";
import { getVehiclesForBrand, vehicles } from "@/data/vehicles";
import { buildMetadata } from "@/lib/seo";
import { buildWhatsAppLink } from "@/lib/whatsapp";

const metadata = buildMetadata({
  title: "Recherche par véhicule chinois au Maroc",
  description:
    "Trouvez des pièces pour MG, Chery, Geely, Haval, BYD, DFSK, Jetour, Changan et autres voitures chinoises au Maroc. Vérification VIN/photo avant devis WhatsApp.",
  path: "/vehicule",
});

type Params = { searchParams: { brand?: string; model?: string; year?: string; engine?: string } };

export function generateMetadata({ searchParams }: Params) {
  const { brand, model, year, engine } = searchParams;
  return brand || model || year || engine ? { ...metadata, robots: { index: false, follow: true } } : metadata;
}

const priorityGuides = seoModels.slice(0, 10);

export default function VehiclesPage({ searchParams }: Params) {
  const { brand, model, year, engine } = searchParams;
  const brandData = brand ? getBrand(brand) : undefined;
  const modelData = brand && model ? getVehiclesForBrand(brand)?.models.find((m) => m.slug === model) : undefined;
  // Old selector links used a more specific label than the catalogue supports.
  // Keep that lookup scoped to these two models, with fitment subject to VIN.
  const engineFilter = brand === "chery" && (model === "tiggo-2-pro" || model === "tiggo-4-pro") && engine === "1.5L MPI"
    ? "1.5L"
    : engine;
  const matches = products.filter((p) =>
    p.compatibleVehicles.some((v) => {
      if (brand && v.brandSlug !== brand) return false;
      if (model && v.modelSlug !== model) return false;
      if (year) {
        const y = parseInt(year, 10);
        if (Number.isFinite(y) && (y < v.years[0] || y > v.years[1])) return false;
      }
      if (engineFilter && v.engines.length > 0 && !v.engines.includes(engineFilter)) return false;
      return true;
    })
  );
  const hasQuery = Boolean(brand);

  const vehicleName = modelData && brandData && modelData.name.startsWith(brandData.name)
    ? modelData.name
    : [brandData?.name, modelData?.name].filter(Boolean).join(" ");
  const details = [
    vehicleName,
    year && /^\d{4}$/.test(year) ? year : "",
    engineFilter && modelData?.engines.includes(engineFilter) ? engine : "",
  ].filter(Boolean).join(" · ");
  const whatsappHref = buildWhatsAppLink({
    message: `Bonjour CHINAPAL, je cherche une pièce pour ${details || "une voiture chinoise"} au Maroc. Je peux envoyer le VIN, une photo de la pièce ou la référence pour vérifier la compatibilité.`,
    path: "/vehicule",
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 md:px-6 md:py-12">
      <Breadcrumb items={[{ label: "Accueil", href: "/" }, { label: "Recherche par véhicule" }]} />

      <section className="mt-4 rounded-3xl border border-neutral-200 bg-white p-6 md:p-8">
        <p className="text-xs font-bold uppercase tracking-widest text-brand-red">Marques et modèles chinois au Maroc</p>
        <div className="mt-3 grid gap-6 lg:grid-cols-[1.5fr_0.9fr] lg:items-center">
          <div>
            <h1 className="font-display text-3xl font-bold tracking-tight text-brand-charcoal md:text-4xl">
              Pièces pour voitures chinoises : recherche par marque et modèle
            </h1>
            <p className="mt-4 max-w-3xl text-neutral-700 leading-relaxed">
              Sur les voitures chinoises au Maroc, une pièce peut changer selon l&apos;année, la finition, le marché d&apos;importation, le facelift, le connecteur ou même le côté gauche/droit. Cette page vous aide à partir du bon véhicule avant de demander un devis. Pour éviter les erreurs, envoyez toujours le VIN, une photo de la pièce démontée ou la référence visible avant commande.
            </p>
          </div>
          <div className="rounded-2xl border border-brand-red/20 bg-brand-red/5 p-5">
            <h2 className="font-display text-xl font-bold text-brand-charcoal">Avant de commander</h2>
            <ul className="mt-4 space-y-3 text-sm text-neutral-700">
              <li className="flex gap-2"><ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" /> VIN ou carte grise si disponible.</li>
              <li className="flex gap-2"><Search className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" /> Photo claire de la pièce, côté et connecteur.</li>
              <li className="flex gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" /> Confirmation de compatibilité avant prix et expédition.</li>
            </ul>
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 text-sm font-bold text-white hover:bg-[#1ebe57]">
              <MessageCircle className="h-4 w-4" /> Envoyer ma demande WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section className="mt-8 rounded-3xl border border-neutral-200 bg-neutral-50 p-6 md:p-8">
        <h2 className="font-display text-2xl font-bold tracking-tight text-brand-charcoal">Filtrer le catalogue par véhicule</h2>
        <p className="mt-2 text-sm leading-relaxed text-neutral-600">
          Utilisez le filtre pour une première orientation, puis validez toujours la référence par WhatsApp avec VIN, photo ou référence d&apos;origine.
        </p>
        <div className="mt-6">
          <VehicleSelector />
        </div>
        {hasQuery && (
          <div className="mt-8">
            <h3 className="font-display text-xl font-bold text-brand-charcoal">
              Résultats pour {vehicleName || brand}
              {year ? ` ${year}` : ""}
              {engine ? ` · ${engine}` : ""}
            </h3>
            <p className="mb-5 text-sm text-neutral-600">{matches.length} référence(s) à vérifier par VIN avant commande</p>
            {matches.length > 0 ? (
              <ProductGrid products={matches} />
            ) : (
              <div className="rounded-2xl border border-dashed border-neutral-300 bg-white p-8 text-center">
                <p className="text-neutral-600">Aucune référence publiée pour cette sélection. Envoyez le VIN ou une photo pour vérifier les possibilités avec notre équipe.</p>
                <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-brand-red hover:underline">
                  <MessageCircle className="h-4 w-4" /> Contactez-nous — on peut vérifier par VIN/photo
                </a>
              </div>
            )}
          </div>
        )}
      </section>

      <section className="mt-10">
        <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-brand-red">Accès rapides</p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-brand-charcoal">Guides modèles les plus demandés</h2>
          </div>
          <Link href="/verification-vin" className="text-sm font-bold text-brand-red hover:underline">
            Comment vérifier par VIN ?
          </Link>
        </div>
        <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {priorityGuides.map((guide) => {
            const brand = getBrand(guide.brandSlug);
            return (
              <Link key={guide.slug} href={`/modeles/${guide.slug}`} className="rounded-2xl border border-neutral-200 bg-white p-5 hover:border-brand-red hover:shadow-sm">
                <p className="text-xs font-bold uppercase tracking-widest text-neutral-500">{brand?.name ?? guide.brandSlug}</p>
                <h3 className="mt-2 font-display text-lg font-bold text-brand-charcoal">{guide.h1}</h3>
                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-neutral-600">{guide.description}</p>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="mt-12 rounded-3xl border border-neutral-200 bg-neutral-50 p-6 md:p-8">
        <p className="text-xs font-bold uppercase tracking-widest text-brand-red">Catalogue véhicules</p>
        <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-brand-charcoal">Marques chinoises prises en charge</h2>
        <p className="mt-3 max-w-4xl text-sm leading-relaxed text-neutral-700">
          CHINAPAL traite les demandes de pièces MG, Chery, Geely, Haval, BYD, DFSK, Jetour, Changan, Great Wall et autres marques chinoises présentes au Maroc. La liste sert d&apos;orientation : la disponibilité et la compatibilité exactes sont confirmées au cas par cas, pas automatiquement pour toutes les versions.
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {vehicles.map((group) => {
            const brand = brands.find((item) => item.slug === group.brandSlug);
            return (
              <article key={group.brandSlug} className="rounded-2xl border border-neutral-200 bg-white p-5">
                <Link href={`/marque/${group.brandSlug}`} className="font-display text-xl font-bold text-brand-charcoal hover:text-brand-red">
                  {brand?.name ?? group.brandSlug}
                </Link>
                <div className="mt-3 flex flex-wrap gap-2">
                  {group.models.map((model) => {
                    const guide = seoModels.find((item) => item.brandSlug === group.brandSlug && item.modelSlug === model.slug);
                    return guide ? (
                      <Link key={model.slug} href={`/modeles/${guide.slug}`} className="rounded-full border border-brand-red/30 bg-brand-red/5 px-3 py-1.5 text-xs font-semibold text-brand-red hover:bg-brand-red hover:text-white">
                        {model.name}
                      </Link>
                    ) : (
                      <span key={model.slug} className="rounded-full border border-neutral-200 bg-neutral-50 px-3 py-1.5 text-xs font-semibold text-neutral-700">
                        {model.name}
                      </span>
                    );
                  })}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="mt-10 rounded-3xl border border-neutral-200 bg-white p-6 md:p-8">
        <h2 className="font-display text-2xl font-bold tracking-tight text-brand-charcoal">Pourquoi on demande le VIN ou la photo ?</h2>
        <div className="mt-4 grid gap-4 text-sm leading-relaxed text-neutral-700 md:grid-cols-3">
          <p>Deux voitures du même modèle peuvent avoir des phares, pare-chocs, capteurs ou connecteurs différents selon l&apos;année et la finition.</p>
          <p>Les importations peuvent venir de marchés différents. Une référence vue sur internet ne suffit pas toujours pour le Maroc.</p>
          <p>Notre méthode est simple : vérifier d&apos;abord, proposer ensuite. C&apos;est comme ça qu&apos;on réduit les retours et les pièces mal commandées.</p>
        </div>
      </section>
    </div>
  );
}
