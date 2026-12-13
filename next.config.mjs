// Only previously published short paths redirect. New models use brand-prefixed
// URLs exclusively. Redirect before the Next 14 incremental HTML cache.
const legacyBodyworkPaths = {
  "chery": ["tiggo-2-pro", "tiggo-4-pro", "tiggo-7-pro", "tiggo-8-pro", "arrizo-5", "omoda-5"],
  "geely": ["coolray", "emgrand", "azkarra", "tugella", "gx3-pro", "monjaro"],
  "mg": ["mg5", "zs", "hs", "rx5", "one"],
  "dfsk": ["glory-500", "glory-580", "k01", "c31", "c35"],
  "great-wall": ["wingle", "poer", "steed"],
  "haval": ["jolion", "h6", "h2", "f7", "h9"],
  "jac": ["j7", "js3", "js4", "js6", "t6", "t8", "refine"],
  "byd": ["song", "song-plus", "atto-3", "seal-u", "dolphin", "han", "seal"],
  "baic": ["x25", "x35", "x55", "d20", "senova"],
  "dongfeng": ["ax7", "mage", "shine", "t5-evo", "rich-6", "s30"],
  "jetour": ["x70", "x70-plus", "x90", "dashing"],
  "faw": ["bestune-t33", "bestune-t77", "bestune-t99", "besturn-b30", "junpai"],
  "changan": ["cs35-plus", "cs55", "cs75", "eado", "alsvin"],
};

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 31536000,
  },
  reactStrictMode: true,
  async headers() {
    return ["/panier", "/favoris", "/checkout", "/compte", "/connexion", "/inscription"].map((source) => ({
      source,
      headers: [{ key: "X-Robots-Tag", value: "noindex, follow" }],
    }));
  },
  async redirects() {
    return [
      ...Object.entries(legacyBodyworkPaths).flatMap(([brand, models]) =>
        models.map((model) => ({
          source: "/carrosserie/" + model,
          destination: "/carrosserie/" + brand + "-" + model,
          permanent: true,
        })),
      ),
      { source: "/phares-maroc", destination: "/categorie/carrosserie/phares-feux", permanent: true },
      { source: "/pare-chocs-maroc", destination: "/categorie/carrosserie/pare-chocs", permanent: true },
      { source: "/retroviseurs-maroc", destination: "/categorie/carrosserie/retroviseurs", permanent: true },
    ];
  },
};
export default nextConfig;
