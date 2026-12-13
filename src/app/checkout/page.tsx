"use client";
import { useState } from "react";
import Link from "next/link";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Input, Textarea } from "@/components/ui/Input";
import { prepareCartQuote, WHATSAPP_NUMBER } from "@/lib/whatsapp";
import { useCart } from "@/store/cartStore";

export default function CheckoutPage() {
  const items = useCart((s) => s.items);
  const [vehicle, setVehicle] = useState("");
  const [city, setCity] = useState("");
  const { message, href } = prepareCartQuote(items, { vehicle, city });

  return (
    <div className="mx-auto max-w-5xl px-4 md:px-6 py-8 md:py-12">
      <Breadcrumb items={[{ label: "Accueil", href: "/" }, { label: "Ma demande", href: "/panier" }, { label: "Détails" }]} />
      <h1 className="mt-4 font-display text-3xl md:text-4xl font-bold tracking-tight text-brand-charcoal">Préparer ma demande de devis</h1>
      {items.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-neutral-200 bg-white p-6">
          <p>Votre demande est vide.</p>
          <Link href="/boutique" className="mt-3 inline-block font-semibold underline">Parcourir la boutique</Link>
        </div>
      ) : (
        <div className="mt-8 grid items-start gap-6 md:grid-cols-2">
          <fieldset className="min-w-0 space-y-4 rounded-2xl border border-neutral-200 bg-white p-6">
            <legend className="sr-only">Précisions facultatives</legend>
            <p className="text-sm text-neutral-600">Ces précisions facultatives seront incluses dans le message. Ajoutez votre VIN ou une photo directement dans WhatsApp si nécessaire.</p>
            <label className="block text-sm font-semibold">
              Modèle, année et motorisation
              <Input className="mt-1" name="vehicle" value={vehicle} onChange={(e) => setVehicle(e.target.value)} maxLength={100} placeholder="MG ZS 2022, 1.5 L" />
            </label>
            <label className="block text-sm font-semibold">
              Ville de livraison
              <Input className="mt-1" name="city" value={city} onChange={(e) => setCity(e.target.value)} maxLength={60} autoComplete="address-level2" placeholder="Casablanca" />
            </label>
            <Link href="/panier" className="inline-block text-sm font-semibold underline">Modifier les pièces ou les quantités</Link>
          </fieldset>
          <section className="min-w-0 rounded-2xl border border-neutral-200 bg-white p-6">
            <label htmlFor="quote-message" className="font-display text-lg font-bold text-brand-charcoal">Mon message</label>
            <Textarea id="quote-message" readOnly rows={10} className="mt-3" value={message} onFocus={(e) => e.currentTarget.select()} />
            <p className="mt-3 text-sm text-neutral-600" role="status">
              {href
                ? "WhatsApp ouvrira ce message prérempli. Vérifiez-le puis appuyez sur Envoyer dans la conversation."
                : "Votre message est trop long pour un lien prérempli. Copiez le texte complet ci-dessus, ouvrez WhatsApp puis collez-le dans la conversation avant de l’envoyer."}
            </p>
            <a
              href={href ?? `https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 block rounded-xl bg-green-700 px-4 py-3 text-center font-semibold text-white hover:bg-green-800"
            >
              {href ? "Continuer sur WhatsApp" : "Ouvrir WhatsApp pour coller le texte"}
            </a>
          </section>
        </div>
      )}
    </div>
  );
}
