import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CarFront, ScanLine } from "lucide-react";
import { VehicleSelector } from "./VehicleSelector";

export function Hero() {
  return (
    <section className="retail-lead">
      <div className="retail-banner">
        <Image src="/images/products/carrosserie-editorial.webp" alt="" fill priority sizes="(max-width: 800px) 100vw, 65vw" />
        <div className="retail-banner-copy">
          <h1>Les pièces pour votre voiture chinoise.</h1>
          <p>Freinage, filtration et carrosserie. Retrouvez votre référence au Maroc.</p>
          <Link href="/boutique">Explorer les pièces <ArrowRight size={18} /></Link>
        </div>
      </div>
      <div className="retail-garage">
        <div className="garage-heading"><CarFront size={25}/><h2>Mon véhicule</h2></div>
        <VehicleSelector compact />
        <Link className="vin-link" href="/verification-vin"><ScanLine size={16}/> Vérifier une pièce avec mon VIN <ArrowRight size={15}/></Link>
      </div>
    </section>
  );
}
