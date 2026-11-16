/**
 * Textes du site — FRANÇAIS (dictionnaire de référence).
 * La version anglaise (en.ts) doit contenir exactement les mêmes clés :
 * une clé oubliée fait échouer la vérification TypeScript.
 */
const fr = {
  meta: {
    home: {
      title: "ROLLA, DJ et trompettiste à Lyon | Mariages et événements d’entreprise",
      description:
        "ROLLA, DJ et trompettiste à Lyon : DJ set et trompette live pour les mariages, les événements d’entreprise, les soirées privées et les clubs, en France et en Europe.",
    },
    weddings: {
      title: "DJ de mariage à Lyon avec trompette live | ROLLA",
      description:
        "DJ de mariage à Lyon et partout en France : ROLLA accompagne la cérémonie, le cocktail et la soirée, avec la trompette en direct. Avis vérifiés sur Mariages.net.",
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

  nav: {
    live: "Le live",
    events: "Événements",
    story: "Parcours",
    weddings: "Mariages",
    contact: "Contact",
    cta: "Parler de votre événement",
  },

  // 1 · Intro
  hero: {
    title: "ROLLA — DJ & trompette live",
    line: "Il mixe, puis prend la trompette au milieu du set. Mariages, événements d’entreprise, soirées privées et clubs, depuis Lyon.",
    watch: "Voir ROLLA en live",
    talk: "Parler de votre événement",
  },

  // 2 · Le live
  live: {
    title: "La trompette entre dans le set",
    hint: "Faites défiler",
    chapters: [
      {
        word: "La trompette",
        text: "Jouée en direct par-dessus le mix, pour surprendre et faire monter l’énergie.",
      },
      {
        word: "Les platines",
        text: "House, disco, électro et open format : la sélection suit le lieu, le public et le moment.",
      },
      {
        word: "La salle",
        text: "La trompette quitte la cabine et vient jouer au milieu des invités.",
      },
    ],
    watch: "Regarder l’extrait avec le son",
    soundNote: "Le son ne démarre que si vous lancez l’extrait.",
  },

  clip: {
    close: "Fermer la vidéo",
    seconds: "s",
  },

  // 3 · Événements
  events: {
    title: "Où ROLLA joue",
    intro: "Une progression musicale adaptée au lieu, au public et au moment.",
    contexts: [
      {
        id: "wedding",
        name: "Mariages",
        text: "Cérémonie, cocktail et soirée, avec la trompette en direct aux moments que vous choisissez.",
        link: "Voir la page mariage",
      },
      {
        id: "corporate",
        name: "Événements d’entreprise",
        text: "Du cocktail à la soirée : un set et des moments de trompette calés sur votre déroulé.",
        link: "Parler de votre événement",
      },
      {
        id: "private",
        name: "Soirées privées",
        text: "Anniversaires et fêtes privées, avec une sélection préparée avec vous.",
        link: "Parler de votre soirée",
      },
      {
        id: "club",
        name: "Clubs et programmation",
        text: "Clubs, festivals, hôtels et après-ski. Pour les lieux : résidences, soirées signature et programmation artistique.",
        link: "Parler de votre lieu",
      },
    ] as { id: "wedding" | "corporate" | "private" | "club"; name: string; text: string; link: string }[],
    progression: {
      title: "Du cocktail au dancefloor",
      steps: [
        { name: "Cocktail", genres: "Lounge, disco", text: "La musique accompagne les conversations." },
        { name: "La montée", genres: "Funky house, house", text: "Le tempo monte et la trompette entre dans le set." },
        {
          name: "Dancefloor",
          genres: "House, hits internationaux, open format",
          text: "La trompette descend de la cabine et joue au milieu des invités.",
        },
      ],
    },
    formats: {
      title: "Trois formats",
      cta: "Demander ce format",
      items: [
        { id: "dj-set", name: "DJ set", text: "House, disco, électro et open format." },
        { id: "dj-trumpet", name: "DJ et trompette live", text: "Le DJ set, avec la trompette jouée en direct." },
        {
          id: "live-act",
          name: "Live act",
          text: "Avec Elisa au saxophone puis, selon le projet, percussions, violon ou chant.",
        },
      ] as { id: "dj-set" | "dj-trumpet" | "live-act"; name: string; text: string }[],
    },
    maison: {
      title: "À plusieurs musiciens : Maison Bélier",
      text: "ROLLA a cofondé Maison Bélier avec Elisa, saxophoniste et DJ. Quand un événement demande plus qu’un DJ, le saxophone, les percussions, le violon ou le chant rejoignent le set.",
      watch: "Regarder la présentation avec le son",
      ask: "Parler d’un format à plusieurs",
    },
    references: {
      title: "Références",
      groups: {
        stages: "Scènes et événements",
        venues: "Lieux et destinations",
        also: "Également",
      },
    },
  },

  // 4 · Parcours (à la première personne)
  story: {
    title: "La trompette d’abord, puis les platines, puis les deux",
    paragraphs: [
      "J’ai grandi dans une famille de musiciens, dans le Nord de la France. J’ai appris la trompette au conservatoire, puis je l’ai mise de côté à l’adolescence pour les platines.",
      "Je mixe depuis 2010 : les bars et les clubs d’Amiens d’abord, puis Lyon, où je me suis installé en 2022.",
      "En 2025, j’ai repris la trompette pour la jouer en direct dans mes sets. Avec Elisa, saxophoniste et DJ, j’ai cofondé Maison Bélier pour les formats à plusieurs musiciens.",
    ],
    slot: "Emplacement réservé : photo d’enfance",
    slotHelp: "À fournir (voir childhoodPhoto dans src/content/media.ts).",
  },

  // 5 · Contact
  contact: {
    title: "Parlons de votre événement",
    text: "Le type d’événement, la date, le lieu et quelques mots : je vous réponds par e-mail, en français ou en anglais.",
    direct: "Ou directement",
    email: "E-mail",
    instagram: "Instagram",
  },

  form: {
    name: "Nom",
    email: "E-mail",
    eventType: "Type d’événement",
    eventTypePlaceholder: "Choisir…",
    eventTypes: {
      wedding: "Mariage",
      corporate: "Événement d’entreprise",
      private: "Soirée privée",
      club: "Club, festival ou programmation",
      other: "Autre",
    },
    date: "Date",
    location: "Lieu",
    locationPlaceholder: "Ville, salle…",
    message: "Quelques mots",
    messagePlaceholder: "Le contexte, le nombre d’invités, l’ambiance recherchée…",
    optional: "facultatif",
    submit: "Envoyer",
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
      successText: "Merci, votre message a bien été transmis. Je vous réponds à l’adresse indiquée.",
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
    basedIn: "Lyon · France · Europe",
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
      "ROLLA accompagne la cérémonie, le cocktail et la soirée, avec la trompette en direct aux moments que vous choisissez.",
    book: "Parler de votre mariage",
    momentsTitle: "Le déroulé de la journée",
    moments: [
      {
        name: "Cérémonie",
        text: "Sonorisation de la cérémonie laïque et musiques des moments clés, préparées avec vous.",
      },
      {
        name: "Cocktail",
        text: "La trompette en direct pour accueillir vos invités, ou le duo avec le saxophone d’Elisa.",
      },
      {
        name: "Soirée",
        text: "Un DJ set construit avec vous, avec la trompette en direct jusqu’à la fin de la soirée.",
      },
    ],
    filmTitle: "Un mariage, en trente secondes",
    filmText: "Extrait filmé pendant un mariage : la trompette au milieu des invités, puis la piste.",
    filmWatch: "Regarder l’extrait avec le son",
    formatsTitle: "Trois formules",
    formats: [
      { name: "DJ", text: "Une sélection préparée avec vous et le DJ set de la soirée." },
      { name: "DJ et trompette", text: "Le DJ set, avec la trompette en direct aux moments forts." },
      { name: "DJ et saxophone", text: "En duo avec Elisa, saxophoniste et DJ : le format Maison Bélier." },
    ],
    reviewsTitle: "Avis de mariés",
    reviewsSource: "Avis vérifiés publiés sur",
    weddingOn: "Mariage du",
    originalLanguage: "",
    ctaTitle: "Parlons de votre mariage",
    ctaText: "La date, le lieu et quelques mots sur votre journée : je vous réponds par e-mail.",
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
