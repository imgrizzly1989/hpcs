import { BrandPanel } from "./BrandPanel";
import Link from "next/link";
import { ArrowRight, CarFront, ScanLine } from "lucide-react";
import { VehicleSelector } from "./VehicleSelector";

export function Hero() {
  return (
    <section className="retail-lead">
      <div className="retail-banner">
        <div className="retail-banner-copy">
          <h1>Pièces de rechange pour véhicules chinois au Maroc</h1>
          <Link href="/poids-lourds">Devis poids lourds <ArrowRight size={16} /></Link>
        </div>
        <BrandPanel />
      </div>
      <div className="retail-garage">
        <div className="garage-heading"><CarFront size={25}/><h2>Mon véhicule</h2></div>
        <div className="mb-4 flex flex-wrap justify-between gap-3 text-sm font-semibold underline">
          <Link href="/marques-chinoises">Marques et modèles</Link>
          <Link href="/ar" dir="rtl" lang="ar">قطع الغيار بالعربية</Link>
        </div>
        <VehicleSelector compact />
        <Link className="vin-link" href="/verification-vin"><ScanLine size={16}/> Vérifier une pièce avec mon VIN <ArrowRight size={15}/></Link>
        <Link className="vin-link" href="/boutique">Voir tout le catalogue <ArrowRight size={15}/></Link>
      </div>
    </section>
  );
}
