import Link from "next/link";
import Image from "next/image";
import { brandDestination, logoGroups } from "@/data/logoGroups";

// Prefer the fleet destination when a brand spans several segments.
const makes = new Map<string, { name: string; logo: string; href: string }>();
logoGroups.forEach(({ items }, group) => {
  for (const { slug, name, logo } of items) {
    if (!makes.has(slug)) makes.set(slug, { name, logo, href: brandDestination(slug, group) });
  }
});

export function BrandPanel() {
  return (
    <nav id="marques" aria-label="Toutes les marques" className="brand-marks">
      {Array.from(makes, ([slug, { name, logo, href }]) => (
        <Link prefetch={false} key={slug} href={href}>
          <Image src={logo} width={86} height={30} unoptimized alt="" />
          <span>{name}</span>
        </Link>
      ))}
    </nav>
  );
}
