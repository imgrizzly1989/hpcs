"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { brandDestination, logoGroups } from "@/data/logoGroups";

export function BrandPanel() {
  const [active, setActive] = useState(0);
  return (
    <nav aria-label="Marques par type de véhicule" className="brand-panel">
      <div className="brand-switch">
        {logoGroups.map(({ label }, index) => (
          <button key={label} aria-pressed={active === index} onClick={() => setActive(index)}>{label}</button>
        ))}
      </div>
      {logoGroups.map(({ label, items }, index) => (
        <div key={label} className="brand-marks" hidden={active !== index}>
          {items.map(({slug, name, logo}) => (
            <Link prefetch={false} key={slug} href={brandDestination(slug, index)}>
              <Image src={logo} width={86} height={30} unoptimized alt="" />
              <span>{name}</span>
            </Link>
          ))}
          {index === 2 && <Link className="other-make" href="/verification-vin">Autre marque ? Vérifier par VIN →</Link>}
        </div>
      ))}
    </nav>
  );
}
