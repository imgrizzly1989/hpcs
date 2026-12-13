import Link from "next/link";
import { notFound } from "next/navigation";
import type { Product } from "@/types";
import { ShopClient } from "./ShopClient";
import { PAGE_SIZE, type ShopScope } from "./shop";

interface Props extends ShopScope {
  baseProducts: Product[];
  page?: number;
  path: string;
}

// Only the current page crosses the server/client boundary as full products.
// Facet counts and the scoped IDs keep filters accurate across all pages.
export function ShopListing({ baseProducts, page = 1, path, ...scope }: Props) {
  const total = baseProducts.length;
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  if (!Number.isSafeInteger(page) || page < 1 || page > pages) notFound();

  const categories: Record<string, number> = {};
  const brands: Record<string, number> = {};
  const subs: Record<string, number> = {};
  for (const p of baseProducts) {
    categories[p.category] = (categories[p.category] ?? 0) + 1;
    for (const brand of new Set(p.compatibleVehicles.map((v) => v.brandSlug))) {
      brands[brand] = (brands[brand] ?? 0) + 1;
    }
    if (p.subcategory) subs[p.subcategory] = (subs[p.subcategory] ?? 0) + 1;
  }

  const start = (page - 1) * PAGE_SIZE;
  const href = (n: number) => {
    if (n === 1) return path;
    if (path.startsWith("/boutique")) return path + (path.includes("?") ? "&" : "?") + "page=" + n;
    return path + "/page/" + n;
  };
  const navClass = "rounded-xl border border-neutral-300 px-4 py-3 text-sm font-semibold hover:border-brand-red hover:text-brand-red";
  return (
    <ShopClient
      key={path + ":" + page}
      {...scope}
      pageProducts={baseProducts.slice(start, start + PAGE_SIZE)}
      productIds={baseProducts.map((p) => p.id)}
      counts={{ categories, brands, subs }}
    >
      {pages > 1 && (
        <nav aria-label="Pagination du catalogue" className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {page > 1 && <Link prefetch={false} rel="prev" className={navClass} href={href(page - 1)}>Précédente</Link>}
          <span className="text-sm text-neutral-600">Page {page} sur {pages}</span>
          {page < pages && <Link prefetch={false} rel="next" className={navClass} href={href(page + 1)}>Suivante</Link>}
        </nav>
      )}
    </ShopClient>
  );
}
