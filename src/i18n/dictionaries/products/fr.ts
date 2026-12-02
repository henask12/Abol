import type { Products } from "./en";

const products: Products = {
  eyebrow: "Nos solutions",
  title: "Un seul partenaire pour toute votre entreprise",
  subtitle:
    "Du stock à la salle de classe, choisissez les outils dont vous avez besoin aujourd'hui et ajoutez-en au fil de votre croissance. Et si cela n'existe pas encore, nous le construisons.",
  learn: "En savoir plus",
  popular: "Le plus demandé",
  categories: {
    all: "Tout",
    operations: "Opérations",
    finance: "Finances et RH",
    industry: "Secteurs",
    digital: "Sur mesure et digital",
  },
  custom: {
    title: "Vous ne trouvez pas votre besoin ?",
    text: "Nous concevons des logiciels sur mesure adaptés à votre fonctionnement, de l'outil interne simple à la plateforme complète.",
    cta: "Parlez-nous de votre idée",
  },
  items: [
    {
      id: "inventory",
      category: "operations",
      name: "Gestion des stocks",
      tagline: "Sachez toujours ce que vous avez et quoi recommander.",
      description:
        "Suivez vos stocks en temps réel dans vos boutiques et entrepôts, évitez les ruptures et cessez de perdre de l'argent à cause des approximations.",
      features: [
        "Niveaux de stock en temps réel sur tous les sites",
        "Alertes de stock bas et suggestions de réapprovisionnement",
        "Lecture de codes-barres et suivi des lots",
        "Gestion des fournisseurs et des bons de commande",
      ],
    },
    {
      id: "sales",
      category: "operations",
      name: "Ventes et point de vente",
      tagline: "Vendez plus vite en boutique et en ligne, facturez en quelques secondes.",
      description:
        "Gérez votre caisse, vos devis, commandes et factures, et voyez exactement ce qui se vend, depuis un seul écran.",
      features: [
        "Caisse rapide pour boutiques et comptoirs",
        "Devis, commandes et factures",
        "Suivi des paiements et des soldes impayés",
        "Rapports de ventes et tableaux de bord",
      ],
    },
    {
      id: "crm",
      category: "operations",
      name: "Relation client (CRM)",
      tagline: "Ne perdez plus jamais la trace d'un prospect ou d'un client fidèle.",
      description:
        "Centralisez chaque contact, échange et opportunité, et relancez au bon moment.",
      features: [
        "Fiches contacts et entreprises",
        "Pipeline commercial et suivi des affaires",
        "Rappels et tâches de relance",
        "Campagnes SMS et e-mail",
      ],
    },
    {
      id: "accounting",
      category: "finance",
      name: "Comptabilité et finances",
      tagline: "Sachez où va chaque centime.",
      description:
        "Suivez recettes et dépenses, gérez factures et taxes, et obtenez des rapports financiers clairs, sans casse-tête de tableurs.",
      features: [
        "Suivi des recettes et des dépenses",
        "Factures, reçus et rapprochement bancaire",
        "Rapports prêts pour la fiscalité",
        "Tableaux de bord résultats et trésorerie",
      ],
    },
    {
      id: "hr",
      category: "finance",
      name: "RH et paie",
      tagline: "Des équipes heureuses, une paie exacte, zéro paperasse.",
      description:
        "Gérez dossiers du personnel, présences, congés et paie dans un espace unique et sécurisé.",
      features: [
        "Profils et documents des employés",
        "Gestion des présences et des congés",
        "Paie automatisée et bulletins",
        "Évaluations de performance",
      ],
    },
    {
      id: "school",
      category: "industry",
      name: "Gestion scolaire",
      tagline: "Moins de paperasse, plus de temps pour enseigner.",
      description:
        "Gérez inscriptions, présences, notes, frais de scolarité et communication avec les parents sur une plateforme sécurisée.",
      features: [
        "Dossiers des élèves et inscriptions",
        "Présences, notes et bulletins",
        "Encaissement des frais et reçus",
        "Communication parents et enseignants",
      ],
    },
    {
      id: "clinic",
      category: "industry",
      name: "Clinique et pharmacie",
      tagline: "Du temps pour les patients, pas pour la paperasse.",
      description:
        "Rendez-vous, dossiers patients, ordonnances et stock de pharmacie, connectés et sécurisés.",
      features: [
        "Prise de rendez-vous",
        "Dossiers patients électroniques",
        "Ordonnances et stock de pharmacie",
        "Facturation et assurances",
      ],
    },
    {
      id: "restaurant",
      category: "industry",
      name: "Restauration et hôtellerie",
      tagline: "De la commande à la table, en douceur.",
      description:
        "Prenez les commandes, gérez tables et tickets cuisine, et maîtrisez stocks d'ingrédients et coûts.",
      features: [
        "Gestion des tables et des commandes",
        "Écran et tickets cuisine",
        "Carte et coût des ingrédients",
        "Rapports quotidiens ventes et personnel",
      ],
    },
    {
      id: "apps",
      category: "digital",
      name: "Applications web et mobiles sur mesure",
      tagline: "Votre idée, bien construite.",
      description:
        "Sites web, portails clients et applications mobiles conçus pour votre marque et connectés à vos systèmes.",
      features: [
        "Sites et portails professionnels",
        "Applications Android et iOS",
        "Intégration avec vos outils existants",
        "Hébergement et maintenance continus",
      ],
    },
  ],
};

export default products;
