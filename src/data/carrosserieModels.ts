import { getBrand } from "./brands";
import { carrosserieSubcategories } from "./categories";
import { products } from "./products";
import { vehicles } from "./vehicles";

// The model pages only display references grouped under a known subcategory.
const parts = products.filter(
  (p) => p.category === "carrosserie" && carrosserieSubcategories.some((s) => s.slug === p.subcategory),
);

const allModels = vehicles.flatMap(({ brandSlug, models }) => {
  const brandName = getBrand(brandSlug)?.name ?? brandSlug;
  return models.map(({ slug: modelSlug, name }) => ({
    slug: `${brandSlug}-${modelSlug}`,
    brandSlug,
    originalName: name,
    name: name.startsWith(brandName) ? name : `${brandName} ${name}`,
    products: parts.filter((p) => p.compatibleVehicles.some(
      (v) => v.brandSlug === brandSlug && v.modelSlug === modelSlug,
    )),
  }));
});

export const carrosserieModels = allModels.filter((model) => model.products.length > 0);

export function getCarrosserieModel(slug: string) {
  return allModels.find((m) => m.slug === slug);
}
