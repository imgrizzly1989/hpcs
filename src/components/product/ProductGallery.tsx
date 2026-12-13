import Image from "next/image";
import type { Product } from "@/types";
import { ProductVisual } from "@/components/product/ProductVisual";
import { getProductImage } from "@/lib/productImage";
import { getBrand } from "@/data/brands";

export function ProductGallery({ product }: { product: Product }) {
  const photo = getProductImage(product.name);
  const firstCompat = product.compatibleVehicles[0];
  const brand = firstCompat ? getBrand(firstCompat.brandSlug) : undefined;

  return (
    <figure>
      <div className="relative aspect-square overflow-hidden rounded-2xl border border-neutral-200 bg-white">
        {photo ? (
          <Image
            src={photo}
            alt={`Illustration pour ${product.name}`}
            fill
            unoptimized
            className="object-contain p-6"
            priority
          />
        ) : (
          <ProductVisual product={product} size="gallery" />
        )}
        {photo && brand && (
          <div className="absolute right-3 top-3 z-10">
            <span className="inline-flex items-center gap-1.5 rounded-md border border-neutral-200 bg-white px-2 py-1 shadow-sm">
              <span className="relative block h-5 w-10">
                <Image src={brand.logo} alt={brand.name} fill sizes="40px" className="object-contain" />
              </span>
              <span className="text-xs font-bold text-neutral-700">{brand.name}</span>
            </span>
          </div>
        )}
        {photo && (
          <span className="absolute bottom-3 left-3 rounded-md border border-neutral-200 bg-white px-2 py-1 font-mono text-xs font-semibold text-neutral-700 shadow-sm">
            {product.reference}
          </span>
        )}
      </div>
      <figcaption className="mt-3 text-sm text-neutral-600">
        Illustration générique. La forme et les fixations peuvent varier selon votre véhicule.
      </figcaption>
    </figure>
  );
}
