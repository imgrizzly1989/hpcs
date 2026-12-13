import { commercialModels } from "@/data/commercialModels";
import { ModelQuotes } from "@/components/product/ModelQuotes";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { ShopListing } from "@/components/shop/ShopListing";
import { brands, getBrand } from "@/data/brands";
import { carrosserieModels } from "@/data/carrosserieModels";
import { categories } from "@/data/categories";
import { products } from "@/data/products";
import { buildMetadata } from "@/lib/seo";
import { getSeoModelsForBrand } from "@/data/seoModels";

export function generateStaticParams() {
  return brands.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const b = getBrand(params.slug);
  if (!b) return buildMetadata({ title: "Marque" });
  return buildMetadata({
    title: `Pièces de rechange ${b.name} au Maroc`,
    description: `Pièces détachées pour véhicules ${b.name} au Maroc. Devis WhatsApp, vérification VIN et livraison 24-72h partout au Maroc.`,
    path: `/marque/${b.slug}`,
  });
}

export default function BrandPage({ params }: { params: { slug: string } }) {
  const brand = getBrand(params.slug);
  if (!brand) notFound();
  const list = products.filter((p) => p.compatibleVehicles.some((v) => v.brandSlug === brand.slug));
  const catsAvailable = Array.from(new Set(list.map((p) => p.category)));
  const seoBrandModels = getSeoModelsForBrand(brand.slug);
  const bodyworkModels = carrosserieModels.filter((model) => model.brandSlug === brand.slug);

  return (
    <div className="mx-auto max-w-7xl px-4 md:px-6 py-8 md:py-12">
      <Breadcrumb items={[{ label: "Accueil", href: "/" }, { label: "Marques" }, { label: brand.name }]} />
      <div className="mt-4 flex flex-col gap-5 md:flex-row md:items-center">
        <div className="flex h-24 w-40 shrink-0 items-center justify-center rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm">
          <Image
            src={brand.logo}
            alt={`${brand.name} logo`}
            width={160}
            height={80}
            className="max-h-16 w-auto object-contain"
          />
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-red">Marque</p>
          <h1 className="mt-2 font-display text-3xl md:text-4xl font-bold tracking-tight text-brand-charcoal">Pièces de rechange {brand.name} au Maroc</h1>
          <p className="mt-2 max-w-3xl text-neutral-600 leading-relaxed">{brand.description}</p>
        </div>
      </div>

      {brand.slug === "great-wall" && <p className="mt-3">Pièces de rechange GWM au Maroc pour pick-up Great Wall. Précisez le type de cabine et la motorisation.</p>}
      {brand.slug === "dongfeng" && <Link className="mt-4 inline-block font-semibold underline" href="/poids-lourds/dongfeng">Filtres et freinage des camions Dongfeng Captain</Link>}
      <ModelQuotes slug={brand.slug} />
      <div className="flex flex-wrap gap-4 text-sm font-semibold underline">
        <Link href="/entretien-voiture">Entretien {brand.name} au Maroc</Link>
        {catsAvailable.includes("carrosserie") && <Link prefetch={false} href={"/boutique?q=" + encodeURIComponent("carrosserie " + brand.name)}>Carrosserie {brand.name}</Link>}
      </div>
      {catsAvailable.length > 0 && (
        <div className="mt-6 flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-widest text-neutral-500">Catégories disponibles :</span>
          {catsAvailable.map((cs) => {
            const c = categories.find((x) => x.slug === cs);
            if (!c) return null;
            return (
              <Link key={cs} href={`/categorie/${cs}`} className="rounded-full border border-neutral-300 bg-white px-3 py-1 text-xs font-semibold hover:border-brand-red hover:text-brand-red">
                {c.name}
              </Link>
            );
          })}
        </div>
      )}

      {bodyworkModels.length > 0 && (
        <section className="mt-6 rounded-2xl border bg-white p-5">
          <h2 className="font-display text-xl font-bold">Carrosserie par modèle</h2>
          <div className="mt-3 flex flex-wrap gap-3">
            {bodyworkModels.map((model) => (
              <Link key={model.slug} href={`/carrosserie/${model.slug}`} className="rounded-lg border px-4 py-3 font-semibold hover:border-brand-red hover:text-brand-red">
                Carrosserie {model.name}
              </Link>
            ))}
          </div>
        </section>
      )}
      {commercialModels.some(v => v.brand === brand.slug) && (
        <section className="mt-6 rounded-2xl border bg-white p-5">
          <h2 className="font-display text-xl font-bold">Utilitaires et camions sur demande</h2>
          <div className="mt-3 flex flex-wrap gap-3">
            {commercialModels.filter(v => v.brand === brand.slug).map(v => (
              <Link href={"/utilitaires/" + v.slug} key={v.slug} className="rounded-lg border px-4 py-3 font-semibold hover:border-brand-red hover:text-brand-red">{v.name}</Link>
            ))}
          </div>
        </section>
      )}
      {seoBrandModels.length > 0 && (
        <div className="mt-6 rounded-2xl border border-neutral-200 bg-white p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-red">Guides par modèle</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {seoBrandModels.map((item) => (
              <Link key={item.slug} href={`/modeles/${item.slug}`} className="rounded-full border border-neutral-300 bg-neutral-50 px-3 py-1 text-xs font-semibold hover:border-brand-red hover:text-brand-red">
                {item.h1}
              </Link>
            ))}
          </div>
        </div>
      )}

      <div className="mt-10">
        <ShopListing path={`/marque/${brand.slug}`} baseProducts={list} initialBrand={brand.slug} />
      </div>
    </div>
  );
}
