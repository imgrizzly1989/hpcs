import { Target, Truck, MessageCircle, ShieldCheck, Users, BadgeCheck } from "lucide-react";

const items = [
  {
    Icon: Target,
    title: "Un catalogue dédié aux marques chinoises",
    text: "Retrouvez les références par marque, modèle et famille de pièces.",
  },
  {
    Icon: Truck,
    title: "Livraison depuis Casablanca",
    text: "Destination et modalités de livraison à confirmer avec votre devis.",
  },
  {
    Icon: MessageCircle,
    title: "Un échange direct sur WhatsApp",
    text: "Envoyez votre VIN, une photo ou votre référence pour préciser votre demande.",
  },
  {
    Icon: ShieldCheck,
    title: "Vérification avant commande",
    text: "La compatibilité doit être confirmée avec les informations de votre véhicule.",
  },
  {
    Icon: Users,
    title: "Service particuliers et garages",
    text: "Préparez une sélection de pièces pour votre véhicule ou votre atelier.",
  },
  {
    Icon: BadgeCheck,
    title: "Disponibilité sur demande",
    text: "Notre équipe confirme la disponibilité et les conditions avant votre commande.",
  },
];

export function WhyCHINAPAL() {
  return (
    <section className="mx-auto max-w-7xl px-4 md:px-6 py-16 md:py-24">
      <div className="mb-10">
        <p className="text-xs font-bold uppercase tracking-widest text-brand-red">POURQUOI CHINAPAL</p>
        <h2 className="mt-2 font-display text-3xl md:text-4xl font-bold tracking-tight text-brand-charcoal">
          Le bon interlocuteur pour les pièces chinoises
        </h2>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {items.map(({ Icon, title, text }) => (
          <div
            key={title}
            className="rounded-2xl border border-neutral-200 bg-white p-6 transition hover:shadow-xl"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-brand-red">
              <Icon className="h-6 w-6" />
            </span>
            <h3 className="mt-4 font-display text-lg font-bold text-brand-charcoal">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-neutral-600">{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
