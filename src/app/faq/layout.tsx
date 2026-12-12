import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Questions sur les pièces, le VIN et la livraison",
  description: "Comment vérifier une référence, demander un devis et organiser une livraison au Maroc ? Retrouvez les réponses de CHINAPAL sur les pièces et garanties.",
  path: "/faq",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
