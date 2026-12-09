import type { Product } from "@/types";

function normalize(value: string) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

export function searchProducts(products: Product[], query: string) {
  const normalized = normalize(query);
  if (!normalized) return [];
  const words = normalized.split(" ");
  const reference = words.join("");
  return products.filter((product) => {
    const vehicles = product.compatibleVehicles.map((v) => v.brandSlug + " " + v.modelSlug).join(" ");
    const text = normalize([product.name, product.category, product.reference, vehicles].join(" "));
    return words.every((word) => text.includes(word)) ||
      normalize(product.reference).replace(/ /g, "").includes(reference);
  });
}
