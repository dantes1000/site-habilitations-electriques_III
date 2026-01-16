// data/formations-config.ts
export const FORMATIONS = {
  "B0-H0V": {
    id: "B0-H0V",
    name: "B0-H0V",
    fullName: "Habilitation électrique B0-H0V",
    level: "Non électricien",
    duration: "1 jour",
    durationDays: 1,
    price: 250,
    recyclingPrice: 175,
    description: "Formation pour personnel non électricien travaillant à proximité d'installations électriques",
    target: "Personnel non électricien (maçon, peintre, plombier, etc.)",
    prerequisites: ["Aucune connaissance en électricité requise"]
  },
  "BS-BE": {
    id: "BS-BE",
    name: "BS BE Manœuvre",
    fullName: "Habilitation électrique BS BE Manœuvre",
    level: "Intervention BT élémentaire",
    duration: "2 jours",
    durationDays: 2,
    price: 450,
    recyclingPrice: 315,
    description: "Formation pour réaliser des interventions élémentaires en basse tension",
    target: "Personnel devant effectuer des interventions simples (remplacement de prises, interrupteurs, etc.)",
    prerequisites: ["Connaissances de base en électricité"]
  },
  "B1-B2-BR-BC": {
    id: "B1-B2-BR-BC",
    name: "B1-B2-BR-BC",
    fullName: "Habilitation électrique B1-B2-BR-BC",
    level: "Électricien BT",
    duration: "3 jours",
    durationDays: 3,
    price: 650,
    recyclingPrice: 455,
    description: "Formation complète pour électriciens professionnels en basse tension",
    target: "Électriciens professionnels",
    prerequisites: ["Solides connaissances en électricité", "Expérience professionnelle"]
  },
  "H1-H2-HC": {
    id: "H1-H2-HC",
    name: "H1-H2-HC",
    fullName: "Habilitation électrique H1-H2-HC",
    level: "Haute tension",
    duration: "3 jours",
    durationDays: 3,
    price: 850,
    recyclingPrice: 595,
    description: "Formation pour travaux en haute tension",
    target: "Électriciens travaillant en haute tension",
    prerequisites: ["Habilitation BT valide", "Formation spécifique HT"]
  }
};
export const PRICING_RULES = [
  { minTrainees: 1, maxTrainees: 3, discount: 0, description: "Tarif standard" },
  { minTrainees: 4, maxTrainees: 5, discount: 5, description: "Remise petits groupes" },
  { minTrainees: 6, maxTrainees: 10, discount: 10, description: "Remise groupes" },
  { minTrainees: 11, discount: 15, description: "Remise grands groupes" }
];
export const VAT_RATE = 0.20;
export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 2
  }).format(price);
};
export default {
  FORMATIONS,
  PRICING_RULES,
  VAT_RATE,
  formatPrice
};
