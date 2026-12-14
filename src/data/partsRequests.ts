// Request options describe buyer needs, never verified compatibility or inventory.
export const partNames = {
  oil: "Filtre à huile", air: "Filtre à air", cabin: "Filtre habitacle",
  diesel: "Filtre à gasoil", pads: "Plaquettes de frein", disc: "Disque de frein",
  shock: "Amortisseur", leaf: "Lame de ressort", lining: "Garnitures de frein", clutch: "Kit d’embrayage",
  bumper: "Pare-chocs", lamp: "Phare", mirror: "Rétroviseur", rear: "Feu arrière",
} as const;

export type Part = keyof typeof partNames;
const service: Part[] = ["oil", "air", "pads", "disc", "bumper", "lamp"];
const full: Part[] = [...service, "mirror"];
const diesel: Part[] = ["oil", "diesel", "pads", "disc"];

type Request = { name: string; parts?: Part[]; hint?: string };
export const modelRequests: Record<string, Request[]> = {
  byd: [
    {name: "BYD Seal U", parts: ["cabin","pads","disc","bumper","lamp","mirror","rear"], hint: "Précisez la motorisation et la finition. La Seal et la Seal U ont des références distinctes."},
    {name: "BYD Seal U DM-i", parts: ["oil","air","cabin"], hint: "Pour le filtre à huile de la BYD Seal U, indiquez le moteur thermique de la version hybride rechargeable."},
    {name: "BYD Atto 3"}, {name: "BYD Dolphin"}, {name: "BYD Seal"}, {name: "BYD Song Plus"},
  ],
  haval: [{name:"Haval H6",parts:full},{name:"Haval H7",parts:["oil","disc"],hint:"Indiquez la motorisation et la transmission avant de comparer les références."},{name:"Haval Jolion",parts:["oil","pads","disc"]}],
  geely: [{name:"Geely GX3 Pro",parts:full},{name:"Geely Coolray",parts:service},{name:"Geely Emgrand"},{name:"Geely Cityray"},{name:"Geely EX5"},{name:"Geely Monjaro"}],
  mg: [{name:"MG ZS",parts:full},{name:"MG3",parts:["oil","pads","disc","bumper","lamp"],hint:"Joignez l’année et la version exacte de votre MG3."},{name:"MG HS"}],
  changan: [{name:"Changan CS35 Plus",parts:["oil","disc"]},{name:"Changan CS55 Plus",parts:service,hint:"Vérifiez la mention Plus sur les documents du véhicule. La référence d’une CS55 seule ne suffit pas."},{name:"Changan Alsvin"}],
  chery: [{name:"Chery Tiggo 4 Pro",parts:service},{name:"Chery Tiggo 7 Pro",parts:["oil","disc"]},{name:"Chery Tiggo 8 Pro"},{name:"Chery Tiggo 3X"}],
  jetour: [{name:"Jetour T2",parts:service},{name:"Jetour Dashing"}],
  dfsk: [{name:"DFSK E5",parts:service},{name:"DFSK K01"},{name:"DFSK C31"},{name:"DFSK C35"}],
  "great-wall": [{name:"GWM Poer",hint:"Pour votre pick-up Great Wall, indiquez le type de cabine, le moteur et la version 4×2 ou 4×4."}],
  jac: [{name:"JAC X200",hint:"Distinguez les pièces de cabine, de châssis et de plateau."}],
  dongfeng: [{name:"Dongfeng Mage"}],
  tank: [{name:"Tank 300"},{name:"Tank 500"}],
  omoda: [{name:"Omoda C5"}],
  jaecoo: [{name:"Jaecoo 7"}],
};

export const truckRequests: Record<string, Request[]> = {
  dongfeng: [{name:"Dongfeng Captain",parts:diesel},{name:"Dongfeng Captain 3500L",hint:"Confirmez le suffixe L sur la plaque constructeur et précisez l’empattement."}],
  shacman: ["F3000", "X3000", "M3000"].map(model => ({
    name: "Shacman " + model, parts: [...diesel, "air"],
    hint: "Joignez le code moteur et les références des filtres. Pour une benne, précisez si la pièce concerne le camion ou son équipement.",
  })),
  sinotruk: [{ name: "Sinotruk", parts: ["clutch"], hint: "Si la gamme est inconnue, joignez une photo de la plaque de cabine." }],
  howo: [{ name: "Sinotruk HOWO", parts: [...diesel, "lining"], hint: "Pour les freins, précisez le type de montage et le nombre de jeux par essieu." }],
  sitrak: [{ name: "SITRAK C7H", parts: [...diesel, "air", "mirror", "lamp"] }],
  foton: [
    { name: "Foton Aumark", parts: [...diesel, "shock", "leaf"], hint: "Pour une lame de ressort, indiquez le tonnage et les mesures relevées par l’atelier." },
    { name: "Foton Auman", parts: [...diesel, "shock", "leaf"], hint: "Pour un amortisseur, précisez l’essieu et montrez les deux fixations sur les photos." },
  ],
  forland: [{name:"Forland L5",parts:diesel,hint:"Indiquez la désignation complète, notamment L5, L5e ou L5n, et le code moteur."}],
};
