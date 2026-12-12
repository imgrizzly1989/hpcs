"use client";

import { useState } from "react";
import type { Product } from "@/types";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { ProductCard } from "./ProductCard";

const choices = [
  ["Bloc gauche", /^rétroviseur.*gauche/i],
  ["Bloc droit", /^rétroviseur.*droit/i],
  ["Coque gauche", /^coque.*gauche/i],
  ["Coque droite", /^coque.*droit/i],
] as const;

export function MirrorGuide({ mirrors }: { mirrors: Product[] }) {
  const [selection, select] = useState(0);
  const [make, setMake] = useState("");
  const brands = [...new Set(mirrors.map(p => p.specs["Marque compatible"]).filter(Boolean))].sort();
  const results = mirrors.filter(p => choices[selection][1].test(p.name) && (!make || p.specs["Marque compatible"] === make));
  const href = buildWhatsAppLink({
    message: `Bonjour CHINAPAL, pouvez-vous identifier mon rétroviseur ${make} ? Modèle, année et VIN à compléter. Je joins des photos du côté concerné et de la prise si elle est visible. Merci de confirmer les options et le prix.`,
  });

  return (
    <section className="mt-8">
      <h2 className="font-display text-2xl font-bold">Que faut-il remplacer ?</h2>
      <div className="my-5 grid gap-4 md:grid-cols-3">
        {[
          ["Glace ou coque", "Si seul le miroir est fissuré, vérifiez le support et le dégivrage de la glace. Si seul le cache peint est cassé, comparez les clips de la coque."],
          ["Bloc complet", "Si le pied ou la charnière est cassé, demandez le bloc complet. Repérez la gauche ou la droite depuis le siège, face à la route."],
          ["Options et prise", "Réglage électrique et rabattement motorisé sont deux options distinctes. Précisez le chauffage, le clignotant, la caméra et la détection d’angle mort."],
        ].map(([title, detail]) => (
          <div key={title} className="rounded-xl border bg-white p-5">
            <h3 className="mb-2 font-bold text-brand-red">{title}</h3>
            <p className="text-sm leading-relaxed text-neutral-700">{detail}</p>
          </div>
        ))}
      </div>
      <div className="rounded-xl bg-neutral-100 p-5">
        <h3 className="font-bold">Quelles photos envoyer ?</h3>
        <p className="my-3 text-sm">Photographiez le rétroviseur entier et son étiquette. Si la prise est accessible, ajoutez une vue de face montrant les broches et une vue de profil montrant le détrompeur. Aucun démontage nécessaire. Le nombre de broches seul ne confirme pas la compatibilité.</p>
        <a href={href} className="inline-block rounded-lg bg-brand-charcoal px-4 py-3 text-sm font-bold text-white">Vérifier par photo et VIN sur WhatsApp</a>
      </div>
      <h2 className="mt-8 font-display text-2xl font-bold">Sélection par pièce et par côté</h2>
      <div className="my-4 flex flex-wrap gap-2">
        {choices.map(([label], i) => (
          <button key={label} aria-pressed={selection === i} onClick={() => select(i)}
            className="rounded-lg border bg-white px-4 py-2 text-sm font-semibold aria-pressed:bg-brand-red aria-pressed:text-white">{label}</button>
        ))}
        <select aria-label="Marque" className="rounded-lg border px-3 py-2 text-sm" value={make} onChange={e => setMake(e.target.value)}>
          <option value="">Toutes les marques</option>
          {brands.map(b => <option key={b}>{b}</option>)}
        </select>
      </div>
      <p aria-live="polite" className="mb-4 text-sm">{results.length ? results.length + " référence(s) à vérifier par VIN" : "Aucune référence affichée. Envoyez une photo sur WhatsApp pour une recherche."}</p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {results.map(product => <ProductCard key={product.id} product={product} />)}
      </div>
    </section>
  );
}
