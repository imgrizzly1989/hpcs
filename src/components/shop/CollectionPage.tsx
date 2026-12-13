import { notFound } from "next/navigation";
import { brands } from "@/data/brands";
import { categories, carrosserieSubcategories } from "@/data/categories";
import { products } from "@/data/products";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { ShopListing } from "./ShopListing";
import { PAGE_SIZE } from "./shop";

const collections = {
  marque: brands,
  categorie: categories,
  "categorie/carrosserie": carrosserieSubcategories,
};
type Collection = keyof typeof collections;

function items(group: Collection, slug: string) {
  return products.filter((p) => {
    if (group === "marque") return p.compatibleVehicles.some((v) => v.brandSlug === slug);
    if (group === "categorie") return p.category === slug;
    return p.category === "carrosserie" && p.subcategory === slug;
  });
}

// Page one stays at the original landing URL with its guides and descriptions.
export function collectionPages(group: Collection) {
  return collections[group].flatMap(({ slug }) => {
    const pages = Math.ceil(items(group, slug).length / PAGE_SIZE);
    return Array.from({ length: Math.max(0, pages - 1) }, (_, i) => ({ slug, number: String(i + 2) }));
  });
}

export function collection(group: Collection, slug: string, number: string) {
  const entry = collections[group].find((item) => item.slug === slug);
  const page = Number(number);
  const list = items(group, slug);
  if (!entry || String(page) !== number || !Number.isInteger(page) || page < 2 || page > Math.ceil(list.length / PAGE_SIZE)) notFound();
  const path = `/${group}/${slug}`;
  const label = group === "marque" ? "Pièces " + entry.name : entry.name;
  const scope = group === "marque" ? { initialBrand: slug }
    : group === "categorie" ? { initialCategory: slug }
    : { initialCategory: "carrosserie", initialSubcategory: slug };
  return { path, label, page, scope, list };
}

type Listing = ReturnType<typeof collection>;

export function collectionMetadata({ path, label, page }: Listing) {
  return buildMetadata({
    title: `${label} au Maroc — Page ${page}`,
    description: `Catalogue CHINAPAL, ${label}, page ${page}. Sélectionnez les pièces à vérifier par VIN et préparez votre demande de devis au Maroc.`,
    path: `${path}/page/${page}`,
  });
}

export function CollectionPage({ path, label, page, scope, list }: Listing) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 md:px-6">
      <Breadcrumb items={[{ label: "Accueil", href: "/" }, { label, href: path }, { label: `Page ${page}` }]} />
      <h1 className="my-6 font-display text-3xl font-bold">{label} — Page {page}</h1>
      <ShopListing {...scope} path={path} page={page} baseProducts={list} />
    </div>
  );
}
