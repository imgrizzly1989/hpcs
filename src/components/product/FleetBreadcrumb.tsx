import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { breadcrumbJsonLd } from "@/lib/seo";

export function FleetBreadcrumb({ guide }: { guide?: { name: string; slug: string } }) {
  const trail = [
    { name: "Accueil", url: "/" },
    { name: "Poids lourds", url: "/poids-lourds" },
  ];
  if (guide) trail.push({ name: guide.name, url: "/poids-lourds/" + guide.slug });
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd(trail)) }} />
      <Breadcrumb items={trail.map(({ name, url }) => ({ label: name, href: url }))} />
    </>
  );
}
