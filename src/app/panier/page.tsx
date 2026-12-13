"use client";
import Link from "next/link";
import Image from "next/image";
import { getProductImage } from "@/lib/productImage";
import { Minus, Plus, Trash2, MessageCircle, Package } from "lucide-react";
import { useCart } from "@/store/cartStore";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { prepareCartQuote } from "@/lib/whatsapp";

function PartThumbnail({ name }: { name: string }) {
  const image = getProductImage(name);
  return (
    <div className="relative flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-neutral-200 bg-white">
      {image ? (
        <Image src={image} alt={`Illustration pour ${name}`} fill unoptimized className="object-contain p-1" />
      ) : (
        <Package className="h-8 w-8 text-neutral-400" strokeWidth={1.5} />
      )}
    </div>
  );
}

export default function CartPage() {
  const items = useCart((s) => s.items);
  const setQty = useCart((s) => s.setQty);
  const remove = useCart((s) => s.remove);

  const { href: waHref } = prepareCartQuote(items);

  return (
    <div className="mx-auto max-w-7xl px-4 md:px-6 py-8 md:py-12">
      <Breadcrumb items={[{ label: "Accueil", href: "/" }, { label: "Ma demande de devis" }]} />
      <h1 className="mt-4 font-display text-3xl md:text-4xl font-bold tracking-tight text-brand-charcoal">Ma demande de devis</h1>
      <p className="mt-2 text-neutral-600 leading-relaxed">Vérifiez les références et les quantités avant de demander un devis.</p>

      {items.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-dashed border-neutral-300 bg-neutral-50 p-12 text-center">
          <p className="text-neutral-600">Votre demande est vide.</p>
          <Link href="/boutique" className="mt-4 inline-block rounded-xl bg-brand-red px-5 py-3 font-semibold text-white">Parcourir la boutique</Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_380px]">
          <div className="space-y-3">
            {items.map((it) => (
              <div key={it.id} className="quote-item flex items-center gap-4 rounded-2xl border border-neutral-200 bg-white p-4">
                <PartThumbnail name={it.name} />
                <div className="flex-1 min-w-0">
                  <Link href={`/produit/${it.slug}`} className="line-clamp-2 text-sm font-semibold text-brand-charcoal hover:text-brand-red">{it.name}</Link>
                  <p className="mt-0.5 text-xs text-neutral-500">Réf : {it.reference}</p>
                  <p className="mt-1 text-xs text-neutral-500">Prix sur demande</p>
                </div>
                <div className="flex items-center rounded-xl border border-neutral-300">
                  <button aria-label="-" onClick={() => setQty(it.id, it.quantity - 1)} className="h-9 w-9 flex items-center justify-center"><Minus className="h-3.5 w-3.5" /></button>
                  <span className="w-8 text-center text-sm font-semibold">{it.quantity}</span>
                  <button aria-label="+" onClick={() => setQty(it.id, it.quantity + 1)} className="h-9 w-9 flex items-center justify-center"><Plus className="h-3.5 w-3.5" /></button>
                </div>
                <button aria-label="Retirer" onClick={() => remove(it.id)} className="rounded-lg p-2 text-neutral-500 hover:bg-red-50 hover:text-brand-red">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>

          <aside className="rounded-2xl border border-neutral-200 bg-white p-6 h-fit lg:sticky lg:top-28">
            <h2 className="font-display text-lg font-bold text-brand-charcoal">Envoyer ma demande</h2>
            <p className="mt-2 text-sm text-neutral-600 leading-relaxed">
              {waHref
                ? "Le message reprend votre liste de pièces. Pour l’envoyer, confirmez dans WhatsApp."
                : "La liste est trop longue pour un lien prérempli. À l’étape suivante, vous pourrez copier le message complet dans WhatsApp."}
            </p>
            <div className="mt-4 text-sm">
              <div className="flex justify-between text-neutral-600">
                <span>Articles</span>
                <span className="font-semibold text-brand-charcoal">{items.reduce((a, b) => a + b.quantity, 0)}</span>
              </div>
            </div>
            {waHref && (
              <a href={waHref} target="_blank" rel="noopener noreferrer" className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-green-700 px-4 py-3 text-center font-semibold text-white hover:bg-green-800">
                <MessageCircle className="h-5 w-5 shrink-0" />
                Envoyer ma demande sur WhatsApp
              </a>
            )}
            <Link href="/checkout" className="mt-4 block text-center text-sm font-semibold underline hover:text-brand-red">
              {waHref ? "Préciser mon véhicule ou ma ville avant l’envoi" : "Préparer le message à copier"}
            </Link>
            <Link href="/boutique" className="mt-2 block text-center text-xs font-semibold text-neutral-500 hover:text-brand-red">
              Continuer mes recherches
            </Link>
          </aside>
        </div>
      )}
    </div>
  );
}
