import type { Dictionary } from "./fr";

/** Site copy — ENGLISH. Same keys as fr.ts (checked by TypeScript). */
const en: Dictionary = {
  meta: {
    home: {
      title: "ROLLA — DJ and trumpet player in Lyon",
      description:
        "ROLLA, a DJ and trumpet player based in Lyon: DJ sets with live trumpet for clubs, brand events, hotels, private parties and weddings, in France and abroad.",
    },
    weddings: {
      title: "DJ and live trumpet for your wedding in Lyon | ROLLA",
      description:
        "Wedding DJ in Lyon and across France: ROLLA handles the music for your ceremony, cocktail hour and party, with live trumpet. Verified reviews on Mariages.net.",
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

  mediaTag: {
    placeholder: "Placeholder media",
    temporary: "Media to replace (HD)",
  },

  nav: {
    experience: "The live set",
    artist: "Biography",
    formats: "Formats",
    performances: "Videos",
    bookings: "Events",
    contact: "Contact",
    book: "Book a date",
  },

  hero: {
    title: "DJ and trumpet player, based in Lyon",
    line: "DJ sets with live trumpet for clubs, brands, private parties and weddings, in France and abroad.",
    book: "Book a date",
    watch: "Watch the videos",
  },

  experience: {
    title: "The live set, in three parts",
    hint: "Keep scrolling",
    loading: "Loading",
    chapters: [
      {
        word: "The set",
        text: "ROLLA mixes house and electronic music, and shapes the set around the crowd of the night.",
      },
      {
        word: "The trumpet",
        text: "He plays live trumpet over the set: improvised phrases, never the same twice.",
      },
      {
        word: "The floor",
        text: "The trumpet leaves the booth and goes down to play among the guests.",
      },
    ],
    description:
      "Scroll-synced video: ROLLA on the trumpet, in three parts, the set, the trumpet and the floor.",
  },

  artist: {
    title: "A trained trumpet player, a DJ since 2012",
    bio: [
      "ROLLA learned the trumpet before discovering house music in 2006. He started DJing in 2012, in bars and clubs in Amiens, and became a resident at Le Carré Rouge in 2013.",
      "In late 2018 he formed a DJ and saxophone duo with saxophonist Elisa, mixing electronic music, jazz and live playing. Based in Lyon since 2022, he picked the trumpet back up in 2025 and now plays it live in his sets.",
    ],
    record: "More than 300 shows, in more than five countries.",
  },

  gallery: {
    title: "Live photos",
    intro: "On stage, among wedding guests and outdoors, facing the mountains.",
    hintScroll: "Keep scrolling",
    hintSwipe: "Swipe",
    scrollerLabel: "Photos of ROLLA live, horizontal scroll",
  },

  formats: {
    title: "Three live formats",
    cta: "Ask for this format",
    items: [
      {
        id: "dj-set",
        name: "DJ set",
        text: "A house and electronic DJ set, with a selection prepared for your event.",
      },
      {
        id: "dj-trumpet",
        name: "DJ and trumpet",
        text: "The DJ set, with ROLLA playing live trumpet at the high points of the night.",
      },
      {
        id: "dj-live",
        name: "DJ and live musicians",
        text: "The DJ set with trumpet, saxophone and other musicians, depending on the project.",
      },
    ] as { id: "dj-set" | "dj-trumpet" | "dj-live"; name: string; text: string }[],
  },

  performances: {
    title: "Show videos",
    intro: "Clips filmed in a club, among the crowd and on stage. Sound only starts if you turn it on.",
    play: "Play the video",
    soundOn: "Turn sound on",
    soundOff: "Mute",
    close: "Close the video",
    upcoming: "Video coming soon",
  },

  trusted: {
    title: "Clubs, hotels and brands that have booked ROLLA",
  },

  bookings: {
    title: "Clubs, brands and private parties",
    items: [
      {
        id: "club",
        name: "Clubs and festivals",
        text: "Sets built for the dance floor, with live trumpet at the high points of the night.",
      },
      {
        id: "corporate",
        name: "Brands and hotels",
        text: "Launches, galas, hotel and rooftop parties, with a selection that suits your guests.",
      },
      {
        id: "private",
        name: "Private parties",
        text: "Birthdays and private celebrations, with a selection prepared with you.",
      },
    ] as { id: "club" | "corporate" | "private"; name: string; text: string }[],
    weddings: {
      label: "Weddings",
      text: "ROLLA also plays weddings: ceremony, cocktail hour and party, with live trumpet.",
      link: "See the wedding offer",
    },
  },

  contact: {
    title: "Booking request",
    text: "Tell us the type of event, the date and the venue. ROLLA replies by email.",
    direct: "Or write directly to",
    follow: "Follow ROLLA",
  },

  form: {
    name: "Name",
    email: "Email",
    eventType: "Event type",
    eventTypePlaceholder: "Choose…",
    eventTypes: {
      club: "Club / Festival",
      corporate: "Brand / Luxury event",
      private: "Private event",
      wedding: "Wedding",
      other: "Other",
    },
    date: "Date",
    location: "Venue",
    locationPlaceholder: "City, venue…",
    message: "Message",
    messagePlaceholder: "Your project, number of guests, the atmosphere you are looking for…",
    optional: "optional",
    submit: "Send request",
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
      successText: "Thank you, your request has been delivered. You will receive a reply at the address you provided.",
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
    basedIn: "Shows in France and abroad",
    rights: "All rights reserved",
    legal: "Legal notice",
    backToTop: "Back to top",
    navigation: "Navigation",
    contact: "Contact",
    follow: "Social",
  },

  weddings: {
    title: "DJ and live trumpet for your wedding, in Lyon and across France",
    intro:
      "ROLLA handles the music for your ceremony, cocktail hour and party, with live trumpet at the moments you choose.",
    book: "Ask about your date",
    momentsTitle: "How the day runs",
    moments: [
      {
        name: "Ceremony",
        text: "Sound for your secular ceremony and music for the key moments, prepared with you.",
      },
      {
        name: "Cocktail hour",
        text: "Live trumpet to welcome your guests, or the duo with saxophone.",
      },
      {
        name: "Party",
        text: "A DJ set built with you, with live trumpet until the end of the night.",
      },
    ],
    photosTitle: "Wedding photos",
    formatsTitle: "Three formats",
    formats: [
      { name: "DJ", text: "Tailored programming and the DJ set for the party." },
      { name: "DJ and trumpet", text: "The DJ set, with live trumpet at the high points." },
      { name: "DJ and saxophone", text: "As a duo with saxophonist Elisa, for a two-voice live set." },
    ],
    reviewsTitle: "Reviews from couples",
    reviewsSource: "Verified reviews published on",
    weddingOn: "Wedding on",
    originalLanguage: "Reviews are shown in their original language.",
    ctaTitle: "Request for your wedding",
    ctaText: "Tell us the date and venue of your wedding. ROLLA will reply with a proposal.",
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
