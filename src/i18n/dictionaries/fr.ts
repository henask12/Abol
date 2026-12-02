import products from "./products/fr";
import type { Dictionary } from "./en";

const fr: Dictionary = {
  meta: {
    title: "Des logiciels qui font tourner votre entreprise",
    description:
      "Logiciels de gestion des stocks, des ventes, de la comptabilité, des RH et des écoles, et développement sur mesure pour les PME. Simples à adopter, fiables au quotidien.",
  },
  nav: {
    home: "Accueil",
    solutions: "Solutions",
    about: "À propos",
    quote: "Demander un devis",
    allSolutions: "Voir toutes les solutions",
    menu: "Menu",
  },
  hero: {
    headline: "Un logiciel plus intelligent pour chaque {word}",
    words: ["entreprise","boutique","école","clinique","restaurant","entrepôt","hôtel"],
    drag: "Faites tourner",
    badge: "Conçu pour les petites et moyennes entreprises",
    title: "Pilotez votre entreprise avec",
    highlight: "clarté et confiance",
    subtitle:
      "Stocks, ventes, finances, RH, gestion scolaire et plus encore : des outils simples à adopter, adaptés à votre façon de travailler et soutenus par des personnes qui répondent au téléphone.",
    primary: "Demander un devis",
    secondary: "Découvrir les solutions",
    visual: {
      "revenue": "Chiffre du jour",
      "lowStock": "Alerte stock bas",
      "paid": "Paiement reçu",
      "attendance": "Présence"
    },
    trust: ["Consultation gratuite", "Installation et formation incluses", "Support local"],
  },
  stats: [
    { value: "9+", label: "Solutions métier" },
    { value: "24h", label: "Délai de réponse au devis" },
    { value: "100%", label: "Sur mesure" },
    { value: "1:1", label: "Accompagnement et formation" },
  ],
  products,
  industries: {
    "title": "Conçu pour des entreprises comme la vôtre",
    "items": [
      "Commerces",
      "Grossistes",
      "Écoles",
      "Cliniques",
      "Pharmacies",
      "Restaurants",
      "Hôtels",
      "Distributeurs",
      "Fabricants",
      "ONG",
      "Salons de beauté",
      "Logistique"
    ]
  },
  compare: {
    "eyebrow": "Pourquoi changer",
    "title": "Du chaos administratif à la clarté au quotidien",
    "before": "Sans les bons outils",
    "after": "Avec {brand}",
    "beforeItems": [
      "Stock compté à la main, erreurs découvertes trop tard",
      "Ventes éparpillées entre cahiers et tableurs",
      "Des heures à relancer frais et factures impayées",
      "Décisions prises au feeling"
    ],
    "afterItems": [
      "Stock en temps réel et alertes de réapprovisionnement automatiques",
      "Chaque vente, facture et paiement au même endroit",
      "Relances automatiques et reçus instantanés",
      "Des tableaux de bord clairs, consultables depuis votre téléphone"
    ]
  },
  why: {
    eyebrow: "Pourquoi nous choisir",
    title: "Une technologie fiable, des personnes joignables",
    items: [
      {
        title: "Pensé pour votre activité",
        text: "Nous apprenons d'abord comment vous travaillez, puis nous configurons le logiciel en conséquence, et non l'inverse.",
      },
      {
        title: "Simple à adopter",
        text: "Des interfaces claires et une formation pratique : votre équipe est efficace en quelques jours, pas en quelques mois.",
      },
      {
        title: "Sûr et fiable",
        text: "Vos données sont chiffrées, sauvegardées chaque jour et restent les vôtres.",
      },
      {
        title: "Un support qui répond",
        text: "Une vraie équipe, un vrai numéro de téléphone et des réponses rapides.",
      },
    ],
  },
  process: {
    eyebrow: "Comment ça marche",
    title: "Du premier appel à la mise en service, en trois étapes",
    steps: [
      {
        title: "Parlez-nous de votre entreprise",
        text: "Décrivez vos besoins dans un court formulaire ou lors d'un appel. C'est gratuit et sans engagement.",
      },
      {
        title: "Recevez un devis sur mesure",
        text: "En un jour ouvré, nous vous envoyons une proposition claire avec périmètre, calendrier et prix.",
      },
      {
        title: "Lancez-vous avec notre appui",
        text: "Nous installons tout, migrons vos données et formons votre équipe jusqu'à ce qu'elle soit à l'aise.",
      },
    ],
  },
  cta: {
    title: "Prêt à simplifier votre façon de travailler ?",
    text: "Dites-nous ce dont vous avez besoin et recevez un devis clair, sans pression, sous un jour ouvré.",
    button: "Demander un devis",
    email: "Écrivez-nous",
  },
  solutionsPage: {
    search: {
      "label": "Trouvez votre solution",
      "placeholder": "Que souhaitez-vous gérer ?",
      "try": "Essayez",
      "hints": [
        "stock de ma boutique",
        "frais de scolarité",
        "rendez-vous patients",
        "paie",
        "relances clients"
      ],
      "empty": "Pas de correspondance exacte, mais nous pouvons le créer pour vous.",
      "emptyCta": "Décrivez votre idée",
      "all": "Tout parcourir"
    },
    title: "Des solutions à l'image de votre travail",
    subtitle:
      "Des produits ciblés, une expérience cohérente. Utilisez-en un seul ou combinez-les en grandissant.",
    includes: "Ce qui est inclus",
    cta: "Obtenir un devis",
    together: {
      "eyebrow": "Mieux ensemble",
      "title": "Des modules connectés, une seule source de vérité",
      "subtitle": "Une vente met votre stock à jour. Un paiement équilibre vos comptes. Les modules partagent leurs données automatiquement : rien n'est jamais saisi deux fois."
    },
  },
  about: {
    title: "Des logiciels à visage humain",
    subtitle:
      "Nous sommes une petite équipe d'ingénieurs convaincus que les entreprises en croissance méritent les mêmes outils de qualité que les grandes, sans la complexité ni le coût.",
    missionTitle: "Notre mission",
    mission:
      "Aider les petites et moyennes entreprises et les écoles du monde entier à remplacer la paperasse et les tableurs par des logiciels simples et fiables, et être un partenaire sur lequel compter.",
    story: {
      "eyebrow": "Notre nom",
      "title": "Pourquoi nous nous appelons Abol",
      "text": "Lors de la cérémonie du café éthiopienne, le café est servi en trois tournées. La première, la plus forte, s'appelle abol. C'est ainsi que l'on accueille ses invités et que commencent les bonnes conversations. C'est ce départ-là que nous voulons offrir à chaque entreprise.",
      "rounds": [
        {
          "name": "Abol",
          "title": "Un départ solide",
          "text": "Nous apprenons votre fonctionnement, installons tout et formons votre équipe."
        },
        {
          "name": "Tona",
          "title": "Grandir ensemble",
          "text": "À mesure que vous grandissez, nous ajoutons des modules, affinons les processus et continuons d'améliorer."
        },
        {
          "name": "Bereka",
          "title": "Un partenariat durable",
          "text": "Bereka signifie bénédiction. Longtemps après le lancement, nous sommes toujours là."
        }
      ]
    },
    valuesTitle: "Nos valeurs",
    values: [
      {
        title: "Honnêteté",
        text: "Un périmètre clair, des prix clairs et des réponses franches, même quand c'est non.",
      },
      {
        title: "Simplicité",
        text: "Si un mode d'emploi est nécessaire, c'est que nous n'avons pas fini de concevoir.",
      },
      {
        title: "Partenariat",
        text: "Nous réussissons quand vous réussissez : nous restons à vos côtés après le lancement.",
      },
    ],
    teamTitle: "L'équipe",
    teamText:
      "Les personnes qui construiront votre système, formeront votre équipe et décrocheront quand vous appelez.",
  },
  quote: {
    wizard: {
      "steps": [
        "Vos besoins",
        "Votre entreprise",
        "Vos coordonnées"
      ],
      "titles": [
        "Que souhaitez-vous gérer ?",
        "Parlez-nous de votre entreprise",
        "Comment vous joindre ?"
      ],
      "pick": "Sélectionnez tout ce qui s'applique.",
      "next": "Continuer",
      "back": "Retour",
      "required": "Veuillez remplir les champs en surbrillance."
    },
    title: "Demander un devis",
    subtitle:
      "Parlez-nous un peu de votre entreprise. Nous vous répondrons sous un jour ouvré avec une proposition adaptée.",
    name: "Nom complet",
    email: "E-mail professionnel",
    phone: "Téléphone (facultatif)",
    company: "Entreprise ou école",
    country: "Pays",
    interest: "Je suis intéressé(e) par",
    customOption: "Une solution sur mesure",
    size: "Taille de l'équipe",
    sizeOptions: ["1–10", "11–50", "51–200", "200+"],
    message: "Décrivez votre besoin",
    messagePlaceholder:
      "Quels problèmes souhaitez-vous résoudre ? Toute information sur votre fonctionnement actuel nous aide.",
    submit: "Envoyer la demande",
    sending: "Envoi…",
    success: "Merci ! Nous avons bien reçu votre demande et vous répondrons sous un jour ouvré.",
    error: "Une erreur s'est produite. Vérifiez le formulaire et réessayez.",
    privacy: "Vos informations servent uniquement à répondre à votre demande.",
    side: {
      title: "Et ensuite ?",
      points: [
        "Nous étudions votre demande et pouvons vous poser quelques questions.",
        "Vous recevez une proposition claire avec périmètre, calendrier et prix.",
        "Si cela vous convient, nous démarrons. Sinon, aucun souci.",
      ],
    },
  },
  faq: {
    "eyebrow": "FAQ",
    "title": "Les questions qu'on nous pose souvent",
    "subtitle": "Des réponses claires à ce que les dirigeants demandent avant de se lancer.",
    "moreTitle": "Encore une question ?",
    "moreText": "Parlez à une vraie personne. Nous répondons généralement en quelques heures.",
    "moreCta": "Posez-la-nous directement",
    "items": [
      {
        "q": "Combien ça coûte ?",
        "a": "Chaque entreprise est différente : le prix dépend des modules choisis, du nombre d'utilisateurs et de sites. Demandez un devis et recevez une proposition claire, sans frais cachés, généralement sous un jour ouvré."
      },
      {
        "q": "Combien de temps faut-il pour démarrer ?",
        "a": "La plupart des installations d'un seul module sont prêtes en quelques semaines, import des données et formation compris. Pour les projets plus importants ou sur mesure, le calendrier figure dans votre proposition avant tout engagement."
      },
      {
        "q": "Pouvez-vous reprendre nos données existantes ?",
        "a": "Oui. Nous importons produits, clients, élèves ou dossiers du personnel depuis vos tableurs ou votre ancien système, pour ne pas repartir de zéro."
      },
      {
        "q": "Mon équipe saura-t-elle l'utiliser ?",
        "a": "Nous concevons pour des personnes occupées, pas pour des experts techniques. Chaque installation comprend une formation pratique, et nous restons disponibles ensuite."
      },
      {
        "q": "À qui appartiennent nos données, et sont-elles en sécurité ?",
        "a": "À vous, toujours. Vos données sont chiffrées, sauvegardées chaque jour et exportables à tout moment."
      },
      {
        "q": "Pouvez-vous personnaliser ou créer quelque chose de nouveau ?",
        "a": "Bien sûr. Nous adaptons chaque module à votre fonctionnement, ou développons un logiciel sur mesure quand rien d'existant ne convient."
      }
    ]
  },
  contact: {
    "title": "Vous préférez parler ?",
    "text": "Contactez-nous directement sur le canal qui vous convient.",
    "email": "E-mail",
    "phone": "Téléphone",
    "whatsapp": "WhatsApp",
    "telegram": "Telegram",
    "linkedin": "LinkedIn",
    "location": "Adresse"
  },
  footer: {
    tagline:
      "Des logiciels de gestion simples et fiables pour les petites et moyennes organisations du monde entier.",
    solutions: "Solutions",
    company: "Entreprise",
    contact: "Contact",
    rights: "Tous droits réservés.",
  },
};

export default fr;
