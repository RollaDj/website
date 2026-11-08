/**
 * Textes du site — FRANÇAIS (dictionnaire de référence).
 * La version anglaise (en.ts) doit contenir exactement les mêmes clés :
 * une clé oubliée fait échouer la vérification TypeScript.
 */
const fr = {
  meta: {
    home: {
      title: "ROLLA — DJ et trompettiste à Lyon",
      description:
        "ROLLA, DJ et trompettiste basé à Lyon : des DJ sets avec la trompette en direct pour les clubs, les événements de marque, les hôtels, les soirées privées et les mariages, en France et à l’étranger.",
    },
    weddings: {
      title: "DJ et trompette pour votre mariage à Lyon | ROLLA",
      description:
        "DJ de mariage à Lyon et partout en France : ROLLA s’occupe de la musique de la cérémonie, du cocktail et de la soirée, avec la trompette en direct. Avis vérifiés sur Mariages.net.",
    },
    legal: {
      title: "Mentions légales et confidentialité | ROLLA",
      description: "Mentions légales, hébergement et politique de confidentialité du site de ROLLA.",
    },
    ogAlt: "ROLLA à la trompette devant son logo DJ ROLLA",
  },

  a11y: {
    skipToContent: "Aller au contenu",
    mainNav: "Navigation principale",
    openMenu: "Menu",
    closeMenu: "Fermer",
    languageSwitch: "Read this page in English",
    newTab: "(nouvel onglet)",
    home: "ROLLA, accueil",
  },

  mediaTag: {
    placeholder: "Média provisoire",
    temporary: "Média à remplacer (HD)",
  },

  nav: {
    experience: "Le live",
    artist: "Biographie",
    formats: "Formats",
    performances: "Vidéos",
    bookings: "Événements",
    contact: "Contact",
    book: "Réserver une date",
  },

  hero: {
    title: "DJ et trompettiste, basé à Lyon",
    line: "Des DJ sets avec la trompette en direct, pour les clubs, les marques, les soirées privées et les mariages, en France et à l’étranger.",
    book: "Réserver une date",
    watch: "Voir les vidéos",
  },

  experience: {
    title: "Le live, en trois temps",
    hint: "Faites défiler",
    loading: "Chargement",
    chapters: [
      {
        word: "Le set",
        text: "ROLLA mixe house et musiques électroniques, et ajuste le set au public de la soirée.",
      },
      {
        word: "La trompette",
        text: "Il joue la trompette en direct par-dessus le set : des phrases improvisées, jamais deux fois les mêmes.",
      },
      {
        word: "La piste",
        text: "La trompette quitte la cabine et descend jouer au milieu des invités.",
      },
    ],
    description:
      "Vidéo synchronisée au défilement : ROLLA à la trompette, en trois temps, le set, la trompette et la piste.",
  },

  artist: {
    title: "Trompettiste de formation, DJ depuis 2012",
    bio: [
      "ROLLA apprend la trompette avant de découvrir la house music en 2006. Il passe derrière les platines en 2012, dans les bars et les clubs d’Amiens, et devient résident du Carré Rouge en 2013.",
      "Fin 2018, il fonde avec la saxophoniste Elisa un duo DJ et saxophone, entre électro, jazz et live. Installé à Lyon depuis 2022, il reprend la trompette en 2025 et la joue désormais en direct dans ses sets.",
    ],
    record: "Plus de 300 concerts, dans plus de cinq pays.",
  },

  gallery: {
    title: "Photos en live",
    intro: "Sur scène, au milieu des invités d’un mariage et en plein air, face aux montagnes.",
    hintScroll: "Faites défiler",
    hintSwipe: "Faites glisser",
    scrollerLabel: "Photos de ROLLA en live, défilement horizontal",
  },

  formats: {
    title: "Trois formats de live",
    cta: "Demander ce format",
    items: [
      {
        id: "dj-set",
        name: "DJ set",
        text: "Un DJ set house et électro, avec une sélection préparée pour votre événement.",
      },
      {
        id: "dj-trumpet",
        name: "DJ et trompette",
        text: "Le DJ set, avec la trompette jouée en direct par ROLLA aux moments forts de la soirée.",
      },
      {
        id: "dj-live",
        name: "DJ et musiciens live",
        text: "Le DJ set avec la trompette, le saxophone et d’autres musiciens, selon le projet.",
      },
    ] as { id: "dj-set" | "dj-trumpet" | "dj-live"; name: string; text: string }[],
  },

  performances: {
    title: "Vidéos de concerts",
    intro: "Extraits filmés en club, au milieu du public et sur scène. Le son ne démarre que si vous l’activez.",
    play: "Lire la vidéo",
    soundOn: "Activer le son",
    soundOff: "Couper le son",
    close: "Fermer la vidéo",
    upcoming: "Vidéo à venir",
  },

  trusted: {
    title: "Clubs, hôtels et marques qui ont accueilli ROLLA",
  },

  bookings: {
    title: "Clubs, marques et soirées privées",
    items: [
      {
        id: "club",
        name: "Clubs et festivals",
        text: "Des sets pour la piste, avec la trompette en direct sur les moments forts de la nuit.",
      },
      {
        id: "corporate",
        name: "Marques et hôtels",
        text: "Lancements, galas, soirées en hôtel ou en rooftop, avec une sélection adaptée à vos invités.",
      },
      {
        id: "private",
        name: "Soirées privées",
        text: "Anniversaires et fêtes privées, avec une programmation préparée avec vous.",
      },
    ] as { id: "club" | "corporate" | "private"; name: string; text: string }[],
    weddings: {
      label: "Mariages",
      text: "ROLLA joue aussi aux mariages : cérémonie, cocktail et soirée, avec la trompette en direct.",
      link: "Voir l’offre mariage",
    },
  },

  contact: {
    title: "Demande de réservation",
    text: "Indiquez le type d’événement, la date et le lieu. ROLLA vous répond par e-mail.",
    direct: "Ou écrivez directement à",
    follow: "Suivre ROLLA",
  },

  form: {
    name: "Nom",
    email: "E-mail",
    eventType: "Type d’événement",
    eventTypePlaceholder: "Choisir…",
    eventTypes: {
      club: "Club / Festival",
      corporate: "Événement de marque / Luxe",
      private: "Événement privé",
      wedding: "Mariage",
      other: "Autre",
    },
    date: "Date",
    location: "Lieu",
    locationPlaceholder: "Ville, salle…",
    message: "Message",
    messagePlaceholder: "Votre projet, le nombre d’invités, l’ambiance recherchée…",
    optional: "facultatif",
    submit: "Envoyer la demande",
    sending: "Envoi en cours…",
    privacy: "Vos informations servent uniquement à répondre à votre demande.",
    privacyLink: "Confidentialité",
    errors: {
      name: "Indiquez votre nom.",
      email: "Indiquez une adresse e-mail valide.",
      eventType: "Choisissez un type d’événement.",
      date: "Indiquez une date valide.",
      location: "Le lieu est trop long.",
      message: "Votre message doit contenir au moins 10 caractères.",
      tooLong: "Ce champ est trop long.",
    },
    status: {
      successTitle: "Message envoyé.",
      successText: "Merci, votre demande a bien été transmise. La réponse vous parviendra à l’adresse indiquée.",
      sendAnother: "Envoyer un autre message",
      invalid: "Certains champs sont à corriger.",
      unavailable:
        "Le formulaire n’est pas encore relié à une messagerie : votre message n’a pas été envoyé. Écrivez directement à",
      error: "L’envoi a échoué et votre message n’a pas été transmis. Réessayez ou écrivez directement à",
      rateLimited: "Trop de tentatives en peu de temps. Réessayez dans quelques minutes.",
      spam: "Votre message n’a pas pu être envoyé. Réessayez dans quelques secondes.",
    },
  },

  footer: {
    tagline: "DJ et trompettiste, basé à Lyon",
    basedIn: "Concerts en France et à l’étranger",
    rights: "Tous droits réservés",
    legal: "Mentions légales",
    backToTop: "Haut de page",
    navigation: "Navigation",
    contact: "Contact",
    follow: "Réseaux",
  },

  weddings: {
    title: "DJ et trompette pour votre mariage, à Lyon et en France",
    intro:
      "ROLLA s’occupe de la musique de la cérémonie, du cocktail et de la soirée, avec la trompette en direct aux moments que vous choisissez.",
    book: "Demander votre date",
    momentsTitle: "Le déroulé de la journée",
    moments: [
      {
        name: "Cérémonie",
        text: "Sonorisation de la cérémonie laïque et musiques des moments clés, préparées avec vous.",
      },
      {
        name: "Cocktail",
        text: "La trompette en direct pour accueillir vos invités, ou le duo avec saxophone.",
      },
      {
        name: "Soirée",
        text: "Un DJ set construit avec vous, avec la trompette en direct jusqu’à la fin de la soirée.",
      },
    ],
    photosTitle: "Photos de mariages",
    formatsTitle: "Trois formules",
    formats: [
      { name: "DJ", text: "Une programmation sur mesure et le DJ set de la soirée." },
      { name: "DJ et trompette", text: "Le DJ set, avec la trompette en direct aux moments forts." },
      { name: "DJ et saxophone", text: "En duo avec la saxophoniste Elisa, pour un live à deux voix." },
    ],
    reviewsTitle: "Avis de mariés",
    reviewsSource: "Avis vérifiés publiés sur",
    weddingOn: "Mariage du",
    originalLanguage: "",
    ctaTitle: "Demande pour votre mariage",
    ctaText: "Indiquez la date et le lieu de votre mariage. ROLLA vous répond avec une proposition.",
    back: "Retour à l’accueil",
  },

  legal: {
    title: "Mentions légales",
    todo: "À compléter",
    sections: {
      publisher: "Éditeur du site",
      publisherFields: ["Nom ou raison sociale", "Statut et numéro SIRET", "Adresse", "Directeur de la publication"],
      contact: "Contact",
      host: "Hébergement",
      hostText: "Vercel Inc., 440 N Barranca Avenue #4133, Covina, CA 91723, États-Unis — vercel.com",
      ip: "Propriété intellectuelle",
      ipText:
        "Les textes, photographies, vidéos et éléments graphiques de ce site sont la propriété de ROLLA ou de leurs auteurs respectifs. Toute reproduction sans autorisation est interdite.",
      privacy: "Données personnelles",
      privacyText: [
        "Les informations envoyées via le formulaire de contact (nom, e-mail, type d’événement, date, lieu, message) servent uniquement à répondre à votre demande. Elles ne sont ni revendues ni utilisées à des fins publicitaires.",
        "Elles sont transmises par e-mail via un prestataire d’envoi et conservées le temps nécessaire au traitement de votre demande.",
        "Conformément au RGPD, vous pouvez demander l’accès, la rectification ou la suppression de vos données en écrivant à",
      ],
      cookies: "Cookies",
      cookiesText:
        "Ce site n’utilise aucun cookie publicitaire ni de mesure d’audience. Un seul cookie fonctionnel mémorise la langue choisie (FR / EN).",
    },
  },

  notFound: {
    title: "Page introuvable",
    text: "Cette page n’existe pas, ou plus.",
    cta: "Retour à l’accueil",
  },
};

export default fr;
export type Dictionary = typeof fr;
