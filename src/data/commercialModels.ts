interface CommercialModel {
  slug: string;
  brand: string;
  name: string;
  model: string;
  note: string;
  guide?: {
    description: string;
    heading: string;
    checks: string[];
    example: string;
    quoteFields: string[];
  };
}

export const commercialModels: CommercialModel[] = [
  { slug: "dfsk-k01", brand: "dfsk", name: "DFSK K01", model: "k01",
    note: "Pour une pièce de cabine, joignez une vue de face et une photo de la fixation. Indiquez la désignation exacte figurant sur la plaque, notamment K01 ou K01H." },
  { slug: "dfsk-c31", brand: "dfsk", name: "DFSK C31", model: "c31",
    note: "Pour votre C31, précisez si la pièce concerne la cabine, le châssis ou le plateau. Pour un élément de carrosserie, indiquez le côté et photographiez les points de fixation." },
  { slug: "dfsk-c35", brand: "dfsk", name: "DFSK C35", model: "c35",
    note: "Pour une porte de C35, distinguez la porte de cabine, la porte coulissante et l’ouverture arrière. Pour un galet de guidage, précisez sa position et joignez une photo du rail." },
  {
    slug: "dongfeng-captain-3400", brand: "dongfeng", name: "Dongfeng Captain 3400", model: "captain-3400",
    note: "Pour la révision de votre Captain 3400, identifiez chaque filtre séparément. Une photo de la plaque constructeur permet de relever la version du camion. Le code moteur et les inscriptions sur le filtre aident ensuite à vérifier le montage.",
    guide: {
      description: "Pièces Dongfeng Captain 3400 au Maroc. Identifiez vos filtres à huile, à air ou à gasoil avec le code moteur et la référence avant le devis WhatsApp.",
      heading: "Quels filtres commander pour un Captain 3400 ?",
      checks: [
        "Filtre à huile ou à gasoil — photographiez le marquage complet, y compris les lettres après le numéro. Précisez si vous cherchez la cartouche seule ou le filtre complet.",
        "Filtre à air — si la référence est illisible, joignez une vue des deux extrémités et les dimensions relevées par votre atelier.",
        "Pour plusieurs camions, associez chaque série de photos au VIN correspondant afin de distinguer les montages.",
      ],
      example: "Je prépare la vidange de mon Captain 3400. J’ai la référence du filtre à huile, mais celle du filtre à gasoil est effacée. Pouvez-vous vérifier les deux avec le VIN et les photos jointes ?",
      quoteFields: ["Code moteur si connu", "Pour chaque filtre demandé, référence ou dimensions"],
    },
  },
  {
    slug: "dongfeng-captain-3500", brand: "dongfeng", name: "Dongfeng Captain 3500", model: "captain-3500",
    note: "Recopiez la désignation exacte de la plaque constructeur. Si vous lisez 3500L, conservez le suffixe L dans votre demande. Une ressemblance entre les deux cabines ne suffit pas à confirmer la compatibilité des pièces de châssis.",
    guide: {
      description: "Pièces Dongfeng Captain 3500 au Maroc. Vérifiez la mention 3500 ou 3500L sur la plaque, l’empattement et l’essieu concerné avant de demander un devis.",
      heading: "Captain 3500 ou 3500L, comment vérifier la version ?",
      checks: [
        "Châssis — indiquez l’empattement, c’est-à-dire la distance entre les axes des roues avant et arrière. Reprenez la valeur du document technique ou demandez-la à votre atelier.",
        "Freinage — précisez l’essieu avant ou arrière et joignez la référence et les dimensions relevées sur la pièce par l’atelier.",
        "Suspension — signalez le côté dans le sens de la marche et joignez une vue d’ensemble du montage ainsi qu’un gros plan de la fixation.",
      ],
      example: "La plaque de mon Captain indique 3500L. Je cherche un amortisseur arrière droit. Je joins l’empattement relevé par le garage et une photo des fixations. Pouvez-vous confirmer la référence avec le VIN ?",
      quoteFields: ["Désignation sur la plaque (3500 ou 3500L)", "Empattement si connu", "Essieu et côté si concernés"],
    },
  },
  { slug: "dongfeng-captain-7500", brand: "dongfeng", name: "Dongfeng Captain 7500", model: "captain-7500",
    note: "La désignation Captain 7500 seule ne confirme pas la compatibilité. Joignez la plaque constructeur et le code moteur pour les filtres. Pour le freinage, précisez l’essieu, la référence et les dimensions relevées en atelier." },
];
