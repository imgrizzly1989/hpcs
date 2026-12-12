import { SocialLinks } from "./SocialLinks";
import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, MessageCircle, Mail, Lock } from "lucide-react";
import { brands } from "@/data/brands";
import { carrosserieSubcategories } from "@/data/categories";
import { buildWhatsAppLink, WHATSAPP_NUMBER } from "@/lib/whatsapp";

export function Footer() {
  return (
    <footer className="site-footer mt-20 bg-brand-charcoal text-neutral-300">
      <div className="mx-auto max-w-7xl px-4 md:px-6 py-16">
        <div className="grid gap-10 md:grid-cols-5">
          <div>
            <div className="brand-wordmark">CHINA<span>PAL</span><i /></div>
            <p className="mt-3 text-sm leading-relaxed text-neutral-400">
              Pièces de rechange pour voitures et poids lourds de marques chinoises au Maroc.
            </p>
            <ul className="mt-5 space-y-2 text-sm text-neutral-400">
              <li className="flex items-start gap-2"><MapPin className="h-4 w-4 mt-0.5 text-brand-red shrink-0" /> Casablanca, Maroc</li>
              <li className="flex items-start gap-2"><Phone className="h-4 w-4 mt-0.5 text-brand-red shrink-0" /> +212 6 50 54 29 99</li>
              <li className="flex items-start gap-2"><Mail className="h-4 w-4 mt-0.5 text-brand-red shrink-0" /> <a className="break-all hover:underline" href="mailto:contact@chinapieceauto.com">contact@chinapieceauto.com</a></li>
              <li className="flex items-start gap-2"><span className="mt-0.5 text-brand-red shrink-0">◷</span> Lun-Sam : 09:00-18:30</li>
            </ul>
            <SocialLinks />
            <a
              href={buildWhatsAppLink({})}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-4 py-2 text-sm font-bold text-white hover:bg-[#1ebe57]"
              aria-label={`WhatsApp +${WHATSAPP_NUMBER}`}
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp
            </a>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-white">Navigation</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link href="/marques-chinoises" className="hover:text-brand-red">Marques et modèles</Link></li>
              <li><Link href="/ar" lang="ar" dir="rtl" className="hover:text-brand-red">قطع غيار السيارات الصينية</Link></li>
              <li><Link href="/entretien-voiture" className="hover:text-brand-red">Entretien et révision</Link></li>
              <li><Link href="/poids-lourds" className="hover:text-brand-red">Poids lourds et flottes</Link></li>
              <li><Link href="/boutique" className="hover:text-brand-red">Boutique</Link></li>
              <li><Link href="/vehicule" className="hover:text-brand-red">Choisir ma voiture</Link></li>
              <li><Link href="/pieces/pare-choc-maroc" className="hover:text-brand-red">Pare-chocs Maroc</Link></li>
              <li><Link href="/pieces/phares-maroc" className="hover:text-brand-red">Phares Maroc</Link></li>
              <li><Link href="/pieces/filtres-maroc" className="hover:text-brand-red">Filtres Maroc</Link></li>
              <li><Link href="/verification-vin" className="hover:text-brand-red">Vérification VIN</Link></li>
              <li><Link href="/garages-carrosseries" className="hover:text-brand-red">Garages & carrosseries</Link></li>
              <li><Link href="/faq" className="hover:text-brand-red">FAQ</Link></li>
              <li><Link href="/contact" className="hover:text-brand-red">Contact</Link></li>
              <li><Link href="/a-propos" className="hover:text-brand-red">À propos</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-white">Marques chinoises</h3>
            <ul className="mt-4 grid grid-cols-2 gap-y-2 text-sm">
              {brands.map((b) => (
                <li key={b.slug}>
                  <Link href={`/marque/${b.slug}`} className="inline-flex items-center gap-2 hover:text-brand-red">
                    <span className="flex h-5 w-8 shrink-0 items-center justify-center rounded bg-white/5 p-0.5">
                      <Image src={b.logo} alt={`${b.name} logo`} width={32} height={16} className="max-h-4 w-auto object-contain" />
                    </span>
                    {b.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-white">Carrosserie</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link href="/categorie/carrosserie" className="font-semibold hover:text-brand-red">Voir tout →</Link></li>
              {carrosserieSubcategories.map((s) => (
                <li key={s.slug}>
                  <Link href={`/categorie/carrosserie/${s.slug}`} className="hover:text-brand-red">{s.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-white">Informations légales</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link href="/mentions-legales" className="hover:text-brand-red">Mentions légales</Link></li>
              <li><Link href="/confidentialite" className="hover:text-brand-red">Politique de confidentialité</Link></li>
              <li><Link href="/conditions" className="hover:text-brand-red">Conditions générales de vente</Link></li>
              <li><Link href="/livraison-retours" className="hover:text-brand-red">Conditions de livraison</Link></li>
              <li><Link href="/livraison-retours" className="hover:text-brand-red">Politique de retours</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-neutral-500 md:flex-row">
          <p>© 2026 CHINAPAL — Chinapal Auto Parts</p>
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 text-neutral-500">
              <Lock className="h-3.5 w-3.5" /> Site sécurisé
            </span>
            <a href={buildWhatsAppLink({})} target="_blank" rel="noopener noreferrer" className="hover:text-white">WhatsApp</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
