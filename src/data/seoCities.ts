export type SeoCityPage = {
  slug: string;
  city: string;
  title: string;
  h1: string;
  description: string;
  intro: string;
  deliveryAdvice: string;
  proof: string[];
  popularSearches: { label: string; href: string }[];
  faq: { q: string; a: string }[];
};

const commonFaq = (city: string) => [
  {
    q: `Livrez-vous des pièces de voitures chinoises à ${city} ?`,
    a: `Oui. CHINAPAL prépare les demandes depuis Casablanca et organise l'expédition vers ${city} après validation de la référence et de la compatibilité véhicule.`,
  },
  {
    q: "Pourquoi demander le VIN avant le devis ?",
    a: "Sur les marques chinoises, une même pièce peut changer selon l'année, la finition, le marché ou la phase du modèle. Le VIN, une photo ou une référence d'origine réduit fortement le risque d'erreur.",
  },
  {
    q: "Puis-je commander pour un garage ou un client final ?",
    a: "Oui. Le service CHINAPAL s'adresse aux particuliers, garages, ateliers carrosserie et revendeurs qui recherchent des pièces compatibles pour voitures chinoises au Maroc.",
  },
];

export const seoCities: SeoCityPage[] = [
  {
    slug: "casablanca",
    city: "Casablanca",
    title: "Pièces voitures chinoises Casablanca | CHINAPAL",
    h1: "Pièces pour voitures chinoises à Casablanca",
    description: "Pièces Chery, Geely, MG, Haval, BYD, JAC et DFSK à Casablanca. Carrosserie, phares, filtres, freinage, devis WhatsApp et vérification VIN.",
    intro: "Vous cherchez une pièce après un diagnostic chez un électricien automobile à Casablanca ? Envoyez la référence, une photo du connecteur et le VIN. Pour une réparation de carrosserie, indiquez aussi le côté du véhicule et les options présentes.",
    deliveryAdvice: "Notre équipe est basée à Casablanca. Indiquez le quartier et précisez si le destinataire est un particulier ou un atelier. Si vous souhaitez vous déplacer, demandez d’abord les possibilités de retrait et les consignes d’accès sur WhatsApp.",
    proof: ["Service basé à Casablanca", "Vérification VIN avant confirmation", "Demandes particuliers, garages et revendeurs", "Pièces carrosserie, éclairage, filtration, freinage et suspension"],
    popularSearches: [
      { label: "Pare-chocs MG ZS Casablanca", href: "/recherche/pare-chocs-mg-zs-maroc" },
      { label: "Phare Chery Tiggo Casablanca", href: "/recherche/phare-chery-tiggo-4-pro-maroc" },
      { label: "Carrosserie voitures chinoises", href: "/categorie/carrosserie" },
      { label: "Toutes les marques chinoises", href: "/vehicule" },
    ],
    faq: commonFaq("Casablanca"),
  },
  {
    slug: "rabat",
    city: "Rabat",
    title: "Pièces voitures chinoises Rabat | Livraison Maroc",
    h1: "Pièces pour voitures chinoises à Rabat",
    description: "Pièces automobiles chinoises livrées à Rabat : MG, Chery, Geely, Haval, BYD, JAC, DFSK. Devis WhatsApp, VIN requis, livraison depuis Casablanca.",
    intro: "Votre garage à Rabat vous demande un phare ou un feu ? Indiquez la marque, le modèle, l’année et le côté. Une photo prise de face ou de dos permet de distinguer le bloc principal des autres feux.",
    deliveryAdvice: "Pour une livraison depuis Casablanca, précisez le quartier de Rabat ou la commune voisine concernée. Si vous confiez la réception au garage, demandez-lui le nom du destinataire et les indications utiles pour trouver l’atelier.",
    proof: ["Livraison vers Rabat", "Validation par photo, référence ou VIN", "Demande sur WhatsApp", "Sélection dédiée aux marques chinoises"],
    popularSearches: [
      { label: "Pièces MG Rabat", href: "/marque/mg" },
      { label: "Pièces Chery Rabat", href: "/marque/chery" },
      { label: "Phares voitures chinoises", href: "/categorie/eclairage" },
      { label: "Guides par modèle", href: "/vehicule" },
    ],
    faq: commonFaq("Rabat"),
  },
  {
    slug: "tanger",
    city: "Tanger",
    title: "Pièces voitures chinoises Tanger | CHINAPAL Maroc",
    h1: "Pièces pour voitures chinoises à Tanger",
    description: "Commandez des pièces Chery, MG, Geely, Haval, BYD et JAC pour Tanger. Carrosserie, éclairage, filtres, freinage, vérification VIN et WhatsApp.",
    intro: "Vous cherchez un rétroviseur pour une voiture importée à Tanger ? Précisez le marché d’origine si vous le connaissez, la finition et les fonctions du rétroviseur. Une photo du connecteur aide à comparer les variantes.",
    deliveryAdvice: "Pour un envoi à Tanger, indiquez le lieu de réception et précisez si la demande porte sur la coque seule ou le bloc électrique complet. Demandez les frais d’envoi pour la pièce retenue avant de confirmer votre commande.",
    proof: ["Expédition vers Tanger", "Contrôle compatibilité avant devis", "Pièces pour SUV, berlines et utilitaires chinois", "Canal WhatsApp prioritaire"],
    popularSearches: [
      { label: "Pièces Haval Tanger", href: "/marque/haval" },
      { label: "Pièces Geely Tanger", href: "/marque/geely" },
      { label: "Rétroviseurs et carrosserie", href: "/categorie/carrosserie" },
      { label: "Freinage voitures chinoises", href: "/categorie/freinage" },
    ],
    faq: commonFaq("Tanger"),
  },
  {
    slug: "marrakech",
    city: "Marrakech",
    title: "Pièces voitures chinoises Marrakech | Devis WhatsApp",
    h1: "Pièces pour voitures chinoises à Marrakech",
    description: "Pièces de voitures chinoises livrées à Marrakech : carrosserie, phares, filtres, freinage pour MG, Chery, Geely, BYD, Haval et JAC.",
    intro: "Votre garage de mécanique automobile à Marrakech a établi un diagnostic ? Envoyez sa liste de pièces et le VIN. Pour une demande de tôlerie à Marrakech, ajoutez des photos du côté endommagé et précisez si la livraison doit se faire directement à l’atelier.",
    deliveryAdvice: "Pour un pare-chocs ou une autre pièce volumineuse à expédier à Marrakech, précisez si votre carrossier peut recevoir le colis. Demandez le coût du transport et le délai estimé avant de fixer le rendez-vous de pose.",
    proof: ["Livraison vers Marrakech", "Devis après confirmation", "Emballage adapté aux pièces fragiles", "Assistance particuliers et garages"],
    popularSearches: [
      { label: "Pièces BYD Marrakech", href: "/marque/byd" },
      { label: "Pièces Jetour Marrakech", href: "/marque/jetour" },
      { label: "Pare-chocs voitures chinoises", href: "/pieces/pare-choc-maroc" },
      { label: "Filtres et entretien", href: "/categorie/filtration" },
    ],
    faq: commonFaq("Marrakech"),
  },
  {
    slug: "fes",
    city: "Fès",
    title: "Pièces voitures chinoises Fès | CHINAPAL",
    h1: "Pièces pour voitures chinoises à Fès",
    description: "Pièces automobiles chinoises pour Fès : Chery, MG, Geely, Haval, BYD, JAC, DFSK. Livraison Maroc, devis WhatsApp, compatibilité VIN.",
    intro: "Votre atelier à Fès a identifié une pièce de suspension sur un véhicule JAC ou DFSK ? Indiquez le modèle, l’année, l’essieu et le côté. Reprenez le nom de la pièce sur la liste du mécanicien pour distinguer amortisseur, rotule et biellette.",
    deliveryAdvice: "Pour comparer les devis, indiquez si vous souhaitez une pièce seule ou une paire et précisez le quartier de livraison à Fès. Faites détailler le contenu du colis et les frais d’expédition depuis Casablanca.",
    proof: ["Expédition vers Fès", "Réponse WhatsApp", "Vérification modèle, année et VIN", "Catalogue dédié voitures chinoises"],
    popularSearches: [
      { label: "Pièces JAC Fès", href: "/marque/jac" },
      { label: "Pièces DFSK Fès", href: "/marque/dfsk" },
      { label: "Suspension voitures chinoises", href: "/categorie/suspension" },
      { label: "Sélection par modèle", href: "/vehicule" },
    ],
    faq: commonFaq("Fès"),
  },
  {
    slug: "agadir",
    city: "Agadir",
    title: "Pièces voitures chinoises Agadir | Livraison Maroc",
    h1: "Pièces pour voitures chinoises à Agadir",
    description: "Pièces MG, Chery, Geely, Haval, BYD et JAC livrées à Agadir. Carrosserie, phares, filtres, freinage, devis WhatsApp avec VIN.",
    intro: "Pour une optique de Changan ou de Dongfeng à Agadir, précisez si vous recherchez un phare, un antibrouillard ou un feu arrière. Une photo de la face concernée et le numéro de châssis aident à identifier la version.",
    deliveryAdvice: "Avant l’expédition d’une optique vers Agadir, demandez comment elle sera protégée et quelles vérifications effectuer à la réception. Si l’atelier reçoit le colis, transmettez-lui la référence retenue et le côté de montage.",
    proof: ["Livraison vers Agadir", "Contrôle avant expédition", "Pièces carrosserie et entretien", "Support WhatsApp direct"],
    popularSearches: [
      { label: "Pièces Changan Agadir", href: "/marque/changan" },
      { label: "Pièces Dongfeng Agadir", href: "/marque/dongfeng" },
      { label: "Éclairage voitures chinoises", href: "/categorie/eclairage" },
      { label: "Recherche par modèle", href: "/vehicule" },
    ],
    faq: commonFaq("Agadir"),
  },

  {
    slug: "meknes",
    city: "Meknès",
    title: "Pièces voitures chinoises Meknès | Livraison Maroc",
    h1: "Pièces pour voitures chinoises à Meknès",
    description: "Pièces Chery, MG, Geely, Haval, BYD, JAC et DFSK livrées à Meknès. Vérification VIN, devis WhatsApp et sourcing depuis Casablanca.",
    intro: "Vous préparez une commande pour plusieurs véhicules à Meknès ? Regroupez les demandes par voiture avec le modèle, l’année et le numéro de châssis de chacune. Ajoutez la quantité exacte sur chaque ligne.",
    deliveryAdvice: "Pour un garage de Meknès, précisez si toutes les pièces doivent arriver à la même adresse. Demandez si un envoi groupé est possible et comment les délais de chaque référence influencent la date de départ du colis.",
    proof: ["Livraison vers Meknès", "Vérification avant devis", "Support particuliers et garages", "Carrosserie, éclairage, freinage, filtration et suspension"],
    popularSearches: [
      { label: "Pièces MG Meknès", href: "/marque/mg" },
      { label: "Pièces Chery Meknès", href: "/marque/chery" },
      { label: "Pare-chocs voitures chinoises", href: "/pieces/pare-choc-maroc" },
      { label: "Guides par modèle", href: "/vehicule" },
    ],
    faq: commonFaq("Meknès"),
  },
  {
    slug: "oujda",
    city: "Oujda",
    title: "Pièces voitures chinoises Oujda | Devis WhatsApp",
    h1: "Pièces pour voitures chinoises à Oujda",
    description: "Pièces automobiles chinoises pour Oujda : MG, Chery, Geely, Haval, BYD, JAC, DFSK. Livraison Maroc, vérification VIN et WhatsApp.",
    intro: "Pour une demande de freinage à Oujda, recopiez la liste de votre garage. Indiquez séparément les jeux de plaquettes et les disques, avec l’essieu et les quantités. Une référence visible sur la facture d’entretien précédente peut aussi être utile.",
    deliveryAdvice: "Si le véhicule est immobilisé à Oujda, précisez-le dans votre message. Demandez à distinguer le délai nécessaire pour obtenir la pièce du temps de transport depuis Casablanca avant de réserver une intervention.",
    proof: ["Expédition vers Oujda", "Validation par photo ou VIN", "Pièces pour marques chinoises", "Canal WhatsApp prioritaire"],
    popularSearches: [
      { label: "Pièces Haval Oujda", href: "/marque/haval" },
      { label: "Pièces JAC Oujda", href: "/marque/jac" },
      { label: "Phares voitures chinoises", href: "/pieces/phares-maroc" },
      { label: "Freinage voitures chinoises", href: "/pieces/freinage-maroc" },
    ],
    faq: commonFaq("Oujda"),
  },
  {
    slug: "kenitra",
    city: "Kénitra",
    title: "Pièces voitures chinoises Kénitra | CHINAPAL",
    h1: "Pièces pour voitures chinoises à Kénitra",
    description: "Pièces Chery, MG, Geely, Haval, BYD et JAC livrées à Kénitra. Carrosserie, filtres, phares, freinage, devis WhatsApp.",
    intro: "Pour une révision à Kénitra, précisez les filtres demandés par votre atelier. Le filtre à huile et le filtre à air dépendent de la motorisation. Pour le filtre d’habitacle, ajoutez la référence de l’ancien filtre si votre garage l’a relevée.",
    deliveryAdvice: "Joignez la liste des filtres et indiquez si le colis doit être remis au garage ou à votre domicile à Kénitra. Si une référence manque à la liste, demandez si elle peut rejoindre le même envoi avant de valider le devis.",
    proof: ["Livraison vers Kénitra", "Contrôle compatibilité", "Assistance garages et particuliers", "Demande simple par WhatsApp"],
    popularSearches: [
      { label: "Pièces Geely Kénitra", href: "/marque/geely" },
      { label: "Pièces Changan Kénitra", href: "/marque/changan" },
      { label: "Rétroviseurs voitures chinoises", href: "/pieces/retroviseur-maroc" },
      { label: "Filtres et entretien", href: "/pieces/filtres-maroc" },
    ],
    faq: commonFaq("Kénitra"),
  },
  {
    slug: "tetouan",
    city: "Tétouan",
    title: "Pièces voitures chinoises Tétouan | Livraison Maroc",
    h1: "Pièces pour voitures chinoises à Tétouan",
    description: "Pièces voitures chinoises livrées à Tétouan : MG, Chery, Geely, Haval, BYD, JAC. Vérification VIN et devis WhatsApp.",
    intro: "Vous avez une pièce de carrosserie à remplacer sur un véhicule BYD ou Jetour à Tétouan ? Précisez le nom complet du modèle et la finition. Identifiez le côté dans le sens de la marche et joignez une photo d’ensemble.",
    deliveryAdvice: "Pour un élément de carrosserie à livrer à Tétouan, demandez si la pièce est brute, apprêtée ou peinte. Faites confirmer avec le carrossier les travaux de finition à prévoir et les conditions de réception du colis.",
    proof: ["Expédition vers Tétouan", "VIN ou photo conseillé", "Sélection dédiée marques chinoises", "Demande sur WhatsApp"],
    popularSearches: [
      { label: "Pièces BYD Tétouan", href: "/marque/byd" },
      { label: "Pièces Jetour Tétouan", href: "/marque/jetour" },
      { label: "Carrosserie voitures chinoises", href: "/categorie/carrosserie" },
      { label: "Recherche par modèle", href: "/vehicule" },
    ],
    faq: commonFaq("Tétouan"),
  },
  {
    slug: "el-jadida",
    city: "El Jadida",
    title: "Pièces voitures chinoises El Jadida | CHINAPAL Maroc",
    h1: "Pièces pour voitures chinoises à El Jadida",
    description: "Pièces Chery, MG, Geely, Haval, BYD et JAC pour El Jadida. Livraison depuis Casablanca, vérification compatibilité et WhatsApp.",
    intro: "Pour une réparation après un choc à El Jadida, envoyez une vue de la zone endommagée et la liste du carrossier. Détaillez les phares, garnitures et supports à inclure dans le devis, en précisant le côté de chaque pièce.",
    deliveryAdvice: "Pour un envoi depuis Casablanca vers El Jadida, indiquez si les éléments fragiles et volumineux vont au même atelier. Faites préciser le nombre de colis, les frais de transport et le délai estimé avant de confirmer.",
    proof: ["Livraison vers El Jadida", "Service depuis Casablanca", "Contrôle référence avant expédition", "Particuliers, garages et ateliers"],
    popularSearches: [
      { label: "Pièces MG El Jadida", href: "/marque/mg" },
      { label: "Pièces DFSK El Jadida", href: "/marque/dfsk" },
      { label: "Pare-chocs voitures chinoises", href: "/pieces/pare-choc-maroc" },
      { label: "Phares voitures chinoises", href: "/pieces/phares-maroc" },
    ],
    faq: commonFaq("El Jadida"),
  },
];

export const getSeoCity = (slug: string) => seoCities.find((item) => item.slug === slug);
