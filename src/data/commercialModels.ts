export const commercialModels = [
  { slug: "dfsk-k01", brand: "dfsk", name: "DFSK K01", model: "k01",
    note: "Pour une pièce de cabine, joignez une vue de face et une photo de la fixation. Indiquez la désignation exacte figurant sur la plaque, notamment K01 ou K01H." },
  { slug: "dfsk-c31", brand: "dfsk", name: "DFSK C31", model: "c31",
    note: "Pour votre C31, précisez si la pièce concerne la cabine, le châssis ou le plateau. Pour un élément de carrosserie, indiquez le côté et photographiez les points de fixation." },
  { slug: "dfsk-c35", brand: "dfsk", name: "DFSK C35", model: "c35",
    note: "Pour une porte de C35, distinguez la porte de cabine, la porte coulissante et l’ouverture arrière. Pour un galet de guidage, précisez sa position et joignez une photo du rail." },
  ...["3400", "3500", "7500"].map(version => ({
    slug: "dongfeng-captain-" + version, brand: "dongfeng", name: "Dongfeng Captain " + version, model: "captain-" + version,
    note: "La désignation Captain " + version + " seule ne confirme pas la compatibilité. Joignez la plaque constructeur et le code moteur pour les filtres. Pour le freinage, précisez l’essieu, la référence et les dimensions relevées en atelier.",
  })),
];
