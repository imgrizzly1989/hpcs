import Image from "next/image";
import type { Product } from "@/types";
import { getProductImage } from "@/lib/productImage";
import { ProductVisual } from "./ProductVisual";

export function ProductGallery({ product }: { product: Product }) {
  const photo = getProductImage(product.name, product.category);
  return (
    <figure className="part-figure">
      <div className="part-figure-image">
        {photo ? <Image src={photo} alt={`Illustration du rayon ${product.category}`} sizes="(max-width: 767px) 100vw, 48vw" fill priority className="object-contain" /> : <ProductVisual product={product} size="gallery" />}
      </div>
      <figcaption>Visuel illustratif <span>Réf. {product.reference}</span></figcaption>
    </figure>
  );
}
