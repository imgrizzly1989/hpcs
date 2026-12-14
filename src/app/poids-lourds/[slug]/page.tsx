import Link from "next/link";
import { notFound } from "next/navigation";
import { FleetBreadcrumb } from "@/components/product/FleetBreadcrumb";
import { FleetQuote } from "@/components/product/FleetQuote";
import { ModelQuotes } from "@/components/product/ModelQuotes";
import { commercialModels } from "@/data/commercialModels";
import { fleetGuides } from "@/data/fleet";
import { buildMetadata } from "@/lib/seo";

type Props = { params: { slug: string } };
export const generateStaticParams = () => fleetGuides.map(({ slug }) => ({ slug }));
const findGuide = (slug: string) => fleetGuides.find(g => g.slug === slug) ?? notFound();

export function generateMetadata({ params }: Props) {
  const guide = findGuide(params.slug);
  return buildMetadata({
    title: guide.title,
    path: "/poids-lourds/" + guide.slug,
    description: guide.description,
  });
}

function ModelLinks({ slug }: { slug: string }) {
  const linkClass = "font-semibold text-brand-red underline underline-offset-4";
  if (slug === "sinotruk") {
    return (
      <nav aria-label="Gammes Sinotruk" className="my-5 grid gap-3 sm:grid-cols-2">
        <Link href="/poids-lourds/howo" className="rounded-xl border bg-white p-4 hover:border-brand-red">
          <span className={linkClass}>Pièces HOWO</span>
          <span className="mt-1 block text-sm">Identifier les freins et l’essieu du porteur ou de la remorque.</span>
        </Link>
        <Link href="/poids-lourds/sitrak" className="rounded-xl border bg-white p-4 hover:border-brand-red">
          <span className={linkClass}>Pièces SITRAK C7H</span>
          <span className="mt-1 block text-sm">Vérifier les options de cabine et les filtres de révision.</span>
        </Link>
      </nav>
    );
  }
  if (slug === "howo" || slug === "sitrak") {
    return <Link href="/poids-lourds/sinotruk" className={linkClass}>Comment identifier votre gamme Sinotruk ?</Link>;
  }
  if (slug === "dongfeng") {
    return (
      <nav aria-label="Versions du Captain" className="flex flex-wrap gap-4">
        {commercialModels.filter(m => m.brand === slug).map(m => (
          <Link key={m.slug} href={"/utilitaires/" + m.slug} className={linkClass}>{m.name}</Link>
        ))}
      </nav>
    );
  }
  return null;
}

export default function TruckPage({ params }: Props) {
  const guide = findGuide(params.slug);
  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <FleetBreadcrumb guide={guide} />
      <h1 className="my-6 font-display text-3xl font-bold md:text-4xl">{guide.title}</h1>
      <h2 className="mb-3 text-xl font-bold">{guide.heading}</h2>
      <p className="mb-4 leading-relaxed">{guide.need}</p>
      <ModelLinks slug={guide.slug} />
      <p className="my-4 leading-relaxed">{guide.example}</p>
      <ModelQuotes slug={guide.slug} truck />
      <section className="my-6">
        <h2 className="text-lg font-bold">Exemple de demande pour {guide.name}</h2>
        <blockquote className="mt-2 border-l-4 border-brand-red bg-white p-4 leading-relaxed">
          « {guide.request} »
        </blockquote>
      </section>
      <FleetQuote name={guide.name} question={guide.question} />
    </div>
  );
}
