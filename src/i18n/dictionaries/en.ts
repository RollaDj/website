import type { Dictionary } from "./fr";

/** Site copy — ENGLISH. Same keys as fr.ts (checked by TypeScript). */
const en: Dictionary = {
  meta: {
    home: {
      title: "ROLLA, DJ and trumpet player in Lyon | Weddings and corporate events",
      description:
        "ROLLA, a DJ and trumpet player based in Lyon: DJ sets with live trumpet for weddings, corporate events, private parties and clubs, in France and across Europe.",
    },
    weddings: {
      title: "Wedding DJ in Lyon with live trumpet | ROLLA",
      description:
        "Wedding DJ in Lyon and across France: ROLLA plays your ceremony, cocktail hour and party, with live trumpet. Verified reviews on Mariages.net.",
    },
    legal: {
      title: "Legal notice and privacy | ROLLA",
      description: "Legal notice, hosting and privacy policy of ROLLA’s website.",
    },
    ogAlt: "ROLLA playing the trumpet in front of his DJ ROLLA logo",
  },

  a11y: {
    skipToContent: "Skip to content",
    mainNav: "Main navigation",
    openMenu: "Menu",
    closeMenu: "Close",
    languageSwitch: "Lire cette page en français",
    newTab: "(new tab)",
    home: "ROLLA, home",
  },

  nav: {
    live: "Live",
    events: "Events",
    story: "Story",
    weddings: "Weddings",
    contact: "Contact",
    cta: "Talk about your event",
  },

  // 1 · Intro
  hero: {
    title: "ROLLA — DJ & live trumpet",
    line: "He mixes, then picks up the trumpet mid-set. Weddings, corporate events, private parties and clubs, out of Lyon.",
    watch: "Watch ROLLA live",
    talk: "Talk about your event",
  },

  // 2 · Live
  live: {
    title: "The trumpet joins the set",
    hint: "Scroll",
    chapters: [
      {
        word: "The trumpet",
        text: "Played live over the mix, to surprise the room and lift the energy.",
      },
      {
        word: "The decks",
        text: "House, disco, electro and open format: the selection follows the venue, the crowd and the moment.",
      },
      {
        word: "The room",
        text: "The trumpet leaves the booth and plays among the guests.",
      },
    ],
    watch: "Watch the clip with sound",
    soundNote: "Sound only starts if you play the clip.",
  },

  clip: {
    close: "Close video",
    seconds: "s",
  },

  // 3 · Events
  events: {
    title: "Where ROLLA plays",
    intro: "A musical progression shaped by the venue, the crowd and the moment.",
    contexts: [
      {
        id: "wedding",
        name: "Weddings",
        text: "Ceremony, cocktail hour and party, with live trumpet at the moments you choose.",
        link: "See the wedding page",
      },
      {
        id: "corporate",
        name: "Corporate events",
        text: "From drinks to the party: a set and trumpet moments timed to your running order.",
        link: "Talk about your event",
      },
      {
        id: "private",
        name: "Private parties",
        text: "Birthdays and private celebrations, with a selection prepared with you.",
        link: "Talk about your party",
      },
      {
        id: "club",
        name: "Clubs and programming",
        text: "Clubs, festivals, hotels and après-ski. For venues: residencies, signature nights and artistic programming.",
        link: "Talk about your venue",
      },
    ],
    progression: {
      title: "From cocktail hour to dance floor",
      steps: [
        { name: "Cocktail hour", genres: "Lounge, disco", text: "Music that leaves room for conversation." },
        { name: "The build", genres: "Funky house, house", text: "The tempo rises and the trumpet joins the set." },
        {
          name: "Dance floor",
          genres: "House, international hits, open format",
          text: "The trumpet steps out of the booth and plays among the guests.",
        },
      ],
    },
    formats: {
      title: "Three formats",
      cta: "Ask about this format",
      items: [
        { id: "dj-set", name: "DJ set", text: "House, disco, electro and open format." },
        { id: "dj-trumpet", name: "DJ and live trumpet", text: "The DJ set, with trumpet played live." },
        {
          id: "live-act",
          name: "Live act",
          text: "With Elisa on saxophone and, depending on the project, percussion, violin or vocals.",
        },
      ],
    },
    maison: {
      title: "With more musicians: Maison Bélier",
      text: "ROLLA co-founded Maison Bélier with Elisa, a saxophonist and DJ. When an event calls for more than a DJ, saxophone, percussion, violin or vocals join the set.",
      watch: "Watch the presentation with sound",
      ask: "Talk about a multi-musician format",
    },
    references: {
      title: "References",
      groups: {
        stages: "Stages and events",
        venues: "Venues and destinations",
        also: "Also",
      },
    },
  },

  // 4 · Story (first person)
  story: {
    title: "Trumpet first, then the decks, then both",
    paragraphs: [
      "I grew up in a family of musicians in the north of France. I learned the trumpet at the conservatoire, then set it aside as a teenager for the decks.",
      "I have been DJing since 2010: first in the bars and clubs of Amiens, then in Lyon, where I settled in 2022.",
      "In 2025 I picked the trumpet up again to play it live in my sets. With Elisa, a saxophonist and DJ, I co-founded Maison Bélier for formats with several musicians.",
    ],
    slot: "Reserved slot: childhood photo",
    slotHelp: "To be supplied (see childhoodPhoto in src/content/media.ts).",
  },

  // 5 · Contact
  contact: {
    title: "Let’s talk about your event",
    text: "The type of event, the date, the place and a few words: I reply by email, in French or English.",
    direct: "Or directly",
    email: "Email",
    instagram: "Instagram",
  },

  form: {
    name: "Name",
    email: "Email",
    eventType: "Event type",
    eventTypePlaceholder: "Choose…",
    eventTypes: {
      wedding: "Wedding",
      corporate: "Corporate event",
      private: "Private party",
      club: "Club, festival or programming",
      other: "Other",
    },
    date: "Date",
    location: "Venue",
    locationPlaceholder: "City, venue…",
    message: "A few words",
    messagePlaceholder: "The occasion, number of guests, the mood you have in mind…",
    optional: "optional",
    submit: "Send",
    sending: "Sending…",
    privacy: "Your details are only used to answer your request.",
    privacyLink: "Privacy",
    errors: {
      name: "Please enter your name.",
      email: "Please enter a valid email address.",
      eventType: "Please choose an event type.",
      date: "Please enter a valid date.",
      location: "The venue is too long.",
      message: "Your message must be at least 10 characters long.",
      tooLong: "This field is too long.",
    },
    status: {
      successTitle: "Message sent.",
      successText: "Thank you, your message has been delivered. I will reply to the address you gave.",
      sendAnother: "Send another message",
      invalid: "Some fields need your attention.",
      unavailable:
        "The form is not connected to a mail service yet: your message was not sent. Please write directly to",
      error: "Sending failed and your message was not delivered. Please try again or write directly to",
      rateLimited: "Too many attempts in a short time. Please try again in a few minutes.",
      spam: "Your message could not be sent. Please try again in a few seconds.",
    },
  },

  footer: {
    tagline: "DJ and trumpet player, based in Lyon",
    basedIn: "Lyon · France · Europe",
    rights: "All rights reserved",
    legal: "Legal notice",
    backToTop: "Back to top",
    navigation: "Navigation",
    contact: "Contact",
    follow: "Social",
  },

  weddings: {
    title: "DJ and live trumpet for your wedding, in Lyon and across France",
    intro: "ROLLA plays your ceremony, cocktail hour and party, with live trumpet at the moments you choose.",
    book: "Talk about your wedding",
    momentsTitle: "How the day runs",
    moments: [
      {
        name: "Ceremony",
        text: "Sound for your secular ceremony and music for the key moments, prepared with you.",
      },
      {
        name: "Cocktail hour",
        text: "Live trumpet to welcome your guests, or the duo with Elisa on saxophone.",
      },
      {
        name: "Party",
        text: "A DJ set built with you, with live trumpet until the end of the night.",
      },
    ],
    filmTitle: "A wedding in thirty seconds",
    filmText: "Filmed at a wedding: the trumpet among the guests, then the dance floor.",
    filmWatch: "Watch the clip with sound",
    formatsTitle: "Three formats",
    formats: [
      { name: "DJ", text: "A selection prepared with you and the DJ set for the party." },
      { name: "DJ and trumpet", text: "The DJ set, with live trumpet at the high points." },
      { name: "DJ and saxophone", text: "As a duo with Elisa, a saxophonist and DJ: the Maison Bélier format." },
    ],
    reviewsTitle: "Reviews from couples",
    reviewsSource: "Verified reviews published on",
    weddingOn: "Wedding on",
    originalLanguage: "Reviews are shown in their original language.",
    ctaTitle: "Let’s talk about your wedding",
    ctaText: "The date, the venue and a few words about your day: I reply by email.",
    back: "Back to home",
  },

  legal: {
    title: "Legal notice",
    todo: "To be completed",
    sections: {
      publisher: "Publisher",
      publisherFields: ["Name or company name", "Legal status and SIRET number", "Address", "Publication director"],
      contact: "Contact",
      host: "Hosting",
      hostText: "Vercel Inc., 440 N Barranca Avenue #4133, Covina, CA 91723, United States — vercel.com",
      ip: "Intellectual property",
      ipText:
        "The texts, photographs, videos and graphic elements of this website belong to ROLLA or their respective authors. Any reproduction without permission is prohibited.",
      privacy: "Personal data",
      privacyText: [
        "Information sent through the contact form (name, email, event type, date, venue, message) is only used to answer your request. It is never sold or used for advertising.",
        "It is delivered by email through a mail delivery provider and kept only as long as needed to handle your request.",
        "Under the GDPR, you can request access to, correction or deletion of your data by writing to",
      ],
      cookies: "Cookies",
      cookiesText:
        "This website uses no advertising or analytics cookies. A single functional cookie remembers your language choice (FR / EN).",
    },
  },

  notFound: {
    title: "Page not found",
    text: "This page doesn’t exist, or no longer does.",
    cta: "Back to home",
  },
};

export default en;
