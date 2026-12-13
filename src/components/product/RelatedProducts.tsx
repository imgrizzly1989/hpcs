import { products } from "@/data/products";
import { ProductCard } from "./ProductCard";
import type { Product } from "@/types";

export function RelatedProducts({ current }: { current: Product }) {
  const sameVehicle = products.filter((p) =>
    p.id !== current.id && p.name !== current.name &&
    p.compatibleVehicles.some((v) => current.compatibleVehicles.some((other) =>
      v.brandSlug === other.brandSlug && v.modelSlug === other.modelSlug &&
      v.years[0] <= other.years[1] && v.years[1] >= other.years[0]
    ))
  );
  const rank = (p: Product) => p.category !== current.category ? 2 : p.subcategory !== current.subcategory ? 1 : 0;
  const related = sameVehicle.sort((a, b) => rank(a) - rank(b)).slice(0, 4);
  if (related.length === 0) return null;
  return (
    <section className="mt-16">
      <h2 className="mb-6 font-display text-2xl md:text-3xl font-bold tracking-tight text-brand-charcoal">Autres pièces pour ce modèle</h2>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {related.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
    </section>
  );
}
