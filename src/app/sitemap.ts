import { fleetGuides } from "@/data/fleet";
import { commercialModels } from "@/data/commercialModels";
import type { MetadataRoute } from "next";
import { products } from "@/data/products";
import { brands } from "@/data/brands";
import { categories, carrosserieSubcategories } from "@/data/categories";
import { carrosserieModels } from "@/data/carrosserieModels";
import { seoCategories } from "@/data/seoCategories";
import { seoModels } from "@/data/seoModels";
import { seoPartModels } from "@/data/seoPartModels";
import { sitemapUpdates } from "@/data/sitemapUpdates";
import { seoCities } from "@/data/seoCities";
import { getSiteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  // Keep transactional/account utility pages out of XML sitemap; crawlers can still discover them,
  // but the sitemap should prioritize indexable SEO and trust pages.
  const staticPaths = [
    "", "/ar", "/marques-chinoises", "/entretien-voiture", "/poids-lourds", ...fleetGuides.map(g => "/poids-lourds/" + g.slug), "/boutique", "/vehicule", "/faq", "/contact", "/a-propos", "/livraison-retours",
    "/verification-vin", "/garages-carrosseries",
  ];
  return [
    ...staticPaths,
    ...commercialModels.map((v) => `/utilitaires/${v.slug}`),
    ...products.map((p) => `/produit/${p.slug}`),
    ...brands.map((b) => `/marque/${b.slug}`),
    ...categories.map((c) => `/categorie/${c.slug}`),
    ...carrosserieSubcategories.map((s) => `/categorie/carrosserie/${s.slug}`),
    ...carrosserieModels.map((m) => `/carrosserie/${m.slug}`),
    ...seoCategories.map((s) => `/pieces/${s.slug}`),
    ...seoModels.map((s) => `/modeles/${s.slug}`),
    ...seoPartModels.map((s) => `/recherche/${s.slug}`),
    ...seoCities.map((s) => `/pieces-voitures-chinoises/${s.slug}`),
  ].map((path) => ({ url: `${base}${path}`, lastModified: sitemapUpdates.get(path) }));
}
