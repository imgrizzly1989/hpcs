import Link from "next/link";
import { ArrowRight, CarFront, CircleDot, Filter, Cog, Lightbulb, Waves, Zap, Snowflake, Package, Navigation, Thermometer } from "lucide-react";
import { categories } from "@/data/categories";

const departments = [
  ["freinage", CircleDot, "Plaquettes et disques"],
  ["filtration", Filter, "Air, huile et habitacle"],
  ["carrosserie", CarFront, "Pare-chocs et rétroviseurs"],
  ["eclairage", Lightbulb, "Phares et feux"],
  ["moteur", Cog, "Courroies et distribution"],
  ["suspension", Waves, "Amortisseurs et rotules"],
  ["direction", Navigation, "Crémaillères et biellettes"],
  ["electricite", Zap, "Capteurs et allumage"],
  ["refroidissement", Thermometer, "Radiateurs et pompes"],
  ["climatisation", Snowflake, "Compresseurs et condenseurs"],
  ["accessoires", Package, "Équipement du véhicule"],
] as const;

export function CategoriesGrid() {
  return (
    <section className="retail-departments">
      <div className="department-heading"><h2>Les rayons pièces auto</h2><Link href="/boutique">Tout le catalogue <ArrowRight size={16}/></Link></div>
      <div className="department-grid">
        {departments.map(([slug, Icon, detail]) => (
          <Link key={slug} href={`/categorie/${slug}`}>
            <Icon aria-hidden size={24}/><div><strong>{categories.find((c) => c.slug === slug)?.name}</strong><small>{detail}</small></div>
          </Link>
        ))}
      </div>
    </section>
  );
}
