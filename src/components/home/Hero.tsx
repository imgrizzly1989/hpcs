import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, MessageCircle, ShieldCheck, Truck, ScanLine } from "lucide-react";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export function Hero() {
  return (
    <section className="editorial-hero">
      <div className="hero-layout mx-auto max-w-7xl px-4 md:px-6">
        <div className="hero-copy">
          <p className="eyebrow"><span /> PIÈCES AUTOMOBILES CHINOISES · MAROC</p>
          <h1>La bonne pièce.<br />Le bon <span>partenaire.</span></h1>
          <p className="hero-description">Carrosserie, mécanique, entretien. Retrouvez les pièces pour votre voiture chinoise, avec vérification VIN avant devis et un accompagnement depuis Casablanca.</p>
          <div className="hero-actions">
            <Link href="/boutique" className="editorial-button">Explorer le catalogue <ArrowUpRight size={19} /></Link>
            <a href={buildWhatsAppLink({})} target="_blank" rel="noopener noreferrer" className="editorial-text-link"><MessageCircle size={19} /> Parler à un conseiller</a>
          </div>
          <div className="hero-note"><ShieldCheck size={18} /><span>Votre véhicule d’abord. La compatibilité se vérifie.</span></div>
        </div>
        <div className="hero-art">
          <div className="hero-art-top"><span>CHINAPAL / SÉLECTION CARROSSERIE</span><span>01 —</span></div>
          <div className="hero-image"><Image src="/images/products/carrosserie-editorial.webp" alt="Sélection illustrative de pièces de carrosserie CHINAPAL : pare-chocs, phares, calandre et rétroviseurs" fill sizes="(max-width: 767px) 100vw, 50vw" priority /></div>
          <div className="hero-art-bottom"><div><p>Le détail fait la différence.</p><span>Visuel illustratif · pièce à confirmer par VIN</span></div><Link href="/categorie/carrosserie" aria-label="Explorer la carrosserie"><ArrowUpRight size={25} /></Link></div>
        </div>
      </div>
      <div className="hero-service-strip mx-auto max-w-7xl px-4 md:px-6">
        <Link href="/verification-vin"><ScanLine size={21} /><div><strong>Vérification VIN</strong><span>Avant confirmation du devis</span></div></Link>
        <Link href="/livraison-retours"><Truck size={21} /><div><strong>Depuis Casablanca</strong><span>Livraison partout au Maroc</span></div></Link>
        <Link href="/panier"><MessageCircle size={21} /><div><strong>Un devis, une conversation</strong><span>Votre sélection sur WhatsApp</span></div></Link>
      </div>
    </section>
  );
}
