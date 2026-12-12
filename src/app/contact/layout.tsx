import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Contact et devis de pièces à Casablanca",
  description: "Contactez CHINAPAL à Casablanca pour identifier votre pièce par VIN ou photo, vérifier sa disponibilité et demander un devis WhatsApp au Maroc.",
  path: "/contact",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
