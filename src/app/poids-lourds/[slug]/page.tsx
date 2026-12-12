import { ModelQuotes } from "@/components/product/ModelQuotes";
import Link from "next/link";
import { notFound } from "next/navigation";
import { fleetGuides } from "@/data/fleet";
import { commercialModels } from "@/data/commercialModels";
import { FleetQuote } from "@/components/product/FleetQuote";
import { buildMetadata } from "@/lib/seo";

export const generateStaticParams = () => fleetGuides.map(({slug}) => ({slug}));
const findGuide = (slug: string) => fleetGuides.find(g => g.slug === slug) ?? notFound();

export function generateMetadata({params}: {params: {slug: string}}) {
  const g = findGuide(params.slug);
  return buildMetadata({
    title: g.title,
    path: "/poids-lourds/" + g.slug,
    description: `Devis de pièces pour ${g.name} au Maroc. ${g.models}. Joignez les photos, références et quantités pour votre flotte.`,
  });
}

export default function TruckPage({params}: {params: {slug: string}}) {
  const g = findGuide(params.slug);
  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <Link href="/poids-lourds" className="font-bold text-brand-red">Toutes les marques de poids lourds</Link>
      <h1 className="my-6 font-display text-4xl font-bold">{g.title}</h1>
      <h2 className="mb-4 text-xl font-bold">{g.models}</h2>
      <p className="leading-relaxed">{g.need}</p>
      <p className="my-4 leading-relaxed">{g.example}</p>
      {g.slug === "dongfeng" && commercialModels.filter(m => m.brand === g.slug).map(m => <Link className="mr-4 inline-block underline" key={m.slug} href={"/utilitaires/" + m.slug}>{m.name}</Link>)}
      {g.slug === "sinotruk" && <div className="flex gap-5 underline"><Link href="/poids-lourds/howo">Pièces HOWO</Link><Link href="/poids-lourds/sitrak">Pièces SITRAK</Link></div>}
      <ModelQuotes slug={g.slug} truck />
      <FleetQuote name={g.name} />
    </div>
  );
}
