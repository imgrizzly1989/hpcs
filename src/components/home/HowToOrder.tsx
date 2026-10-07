import Link from "next/link";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { buildWhatsAppLink } from "@/lib/whatsapp";

const steps = [
  { title: "Votre véhicule", text: "Marque, modèle, année et motorisation : donnez-nous le point de départ." },
  { title: "Votre sélection", text: "Parcourez le catalogue ou envoyez une photo et la référence de la pièce recherchée." },
  { title: "La vérification", text: "Partagez votre VIN sur WhatsApp. Compatibilité et disponibilité sont à confirmer avant commande." },
  { title: "Votre devis", text: "Recevez les conditions de votre demande et convenez des modalités de livraison au Maroc." },
];

export function HowToOrder() {
  return (
    <section className="order-editorial">
      <div className="mx-auto max-w-7xl px-4 md:px-6 py-16 md:py-20">
        <div className="order-heading">
          <div><p className="eyebrow">DE LA RECHERCHE À LA COMMANDE</p><h2>Moins de doute.<br />Plus de précision.</h2></div>
          <p>Une bonne commande commence par les bonnes informations. Nous vous accompagnons, pièce par pièce.</p>
        </div>
        <div className="order-steps">
          {steps.map((step, i) => <div key={step.title}><span>0{i + 1}</span><h3>{step.title}</h3><p>{step.text}</p></div>)}
        </div>
        <div className="order-actions">
          <a href={buildWhatsAppLink({})} target="_blank" rel="noopener noreferrer" className="editorial-button"><MessageCircle size={18} /> Commencer sur WhatsApp <ArrowUpRight size={18} /></a>
          <Link href="/verification-vin">Comprendre la vérification VIN →</Link>
        </div>
      </div>
    </section>
  );
}
