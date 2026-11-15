import type { StaticImageData } from "next/image";

import evenementInvitesDanse from "@/assets/photos/evenement-invites-danse.jpg";
import evenementProjecteurs from "@/assets/photos/evenement-projecteurs.jpg";
import evenementSceneEcran from "@/assets/photos/evenement-scene-ecran.jpg";
import galerieAltitudeTrompette from "@/assets/photos/galerie-altitude-trompette.jpg";
import galerieInvitesTrompette from "@/assets/photos/galerie-invites-trompette.jpg";
import mariageAmbiance from "@/assets/photos/mariage-ambiance.jpg";
import mariageInvitesTrompette from "@/assets/photos/mariage-invites-trompette.jpg";
import mariageSourire from "@/assets/photos/mariage-sourire.jpg";
import mariageTrompetteLive from "@/assets/photos/mariage-trompette-live.jpg";
import rollaDuoSaxophone from "@/assets/photos/rolla-duo-saxophone.jpg";
import rollaPlatinesFenetres from "@/assets/photos/rolla-platines-fenetres.jpg";
import rollaTapisRouge from "@/assets/photos/rolla-tapis-rouge.jpg";

/**
 * ─────────────────────────────────────────────────────────────────────────
 *  MÉDIAS DU SITE — fichier unique à modifier pour remplacer vidéos et photos
 * ─────────────────────────────────────────────────────────────────────────
 *
 *  Tout ce qui est montré ici est un vrai média de ROLLA (dossier Drive
 *  « website »). Rien n'est généré ni simulé. Les médias qui manquent encore
 *  ont un EMPLACEMENT nommé (voir `childhoodPhoto`) : tant qu'il vaut `null`,
 *  le site n'affiche rien à cet endroit une fois en ligne, et un cadre en
 *  pointillés tant que l'indexation n'est pas ouverte (ALLOW_INDEXING).
 */
type Localized = { fr: string; en: string };

export type ImageMedia = {
  image: StaticImageData;
  alt: Localized;
  /** Point d'intérêt pour le recadrage (CSS object-position), ex. "50% 30%". */
  focus?: string;
  /** Note interne : origine du fichier. */
  note: string;
};

/** Photos fournies (dossier Drive « Photos ») : exportées en sRGB, sans métadonnées (GPS retiré), proportions d’origine. */
const DRIVE = "Photo du dossier Drive « Photos »";
/** Vidéos fournies (dossier Drive « website ») : proportions et cadence d’origine, jamais agrandies. */
const REEL = "ROLLA_reel_v2.mp4 (dossier Drive « website »), 1080×1920, 25 i/s";

/**
 * Vidéo détourée (fond transparent) : fichier « côte à côte » — couleur à
 * gauche, transparence à droite — recomposé en WebGL (compatible tous
 * navigateurs, Safari compris). Voir src/components/ui/cutout-video.tsx.
 */
export type CutoutMedia = {
  src: string;
  mobileSrc?: string;
  /** Première image détourée (WebP transparent) : c'est elle qui s'affiche d'abord. */
  poster: string;
  /** Image fixe détourée (animations réduites, économie de données, appareil trop lent). */
  still: string;
  /** Les deux mêmes images en 720×1280, pour les téléphones. */
  mobilePoster: string;
  mobileStill: string;
  width: number;
  height: number;
  /** Début de la boucle (s) : l'introduction n'est jouée qu'une fois. */
  loopStart: number;
  alt: Localized;
  note: string;
};

/**
 * 1 · INTRO — ROLLA détouré, en grand, devant son logo. Montage de deux
 * vidéos du dossier Drive « Vidéos Hero » : arrivée face caméra et lunettes
 * (5.mp4), raccord fondu, puis boucle à la trompette (4.mp4).
 */
export const heroCutout: CutoutMedia = {
  src: "/media/hero/rolla-cutout.mp4",
  mobileSrc: "/media/hero/rolla-cutout-mobile.mp4",
  poster: "/media/hero/rolla-cutout-poster.webp",
  still: "/media/hero/rolla-cutout-still.webp",
  mobilePoster: "/media/hero/rolla-cutout-poster-mobile.webp",
  mobileStill: "/media/hero/rolla-cutout-still-mobile.webp",
  width: 1080,
  height: 1920,
  loopStart: 5.68,
  alt: {
    fr: "ROLLA s’avance, met ses lunettes de soleil puis joue de la trompette",
    en: "ROLLA walks in, puts on his sunglasses, then plays the trumpet",
  },
  note: "Détourage (Robust Video Matting) et montage de 5.mp4 + 4.mp4 ; 1080×1920 (+ 720×1280 mobile).",
};

/** 1 · INTRO — en médaillon : ROLLA aux platines (le premier écran montre les deux gestes). */
export const heroDecks: ImageMedia = {
  image: rollaPlatinesFenetres,
  alt: { fr: "ROLLA aux platines, souriant, devant de grandes fenêtres", en: "ROLLA at the decks, smiling, in front of tall windows" },
  focus: "50% 62%",
  note: DRIVE,
};

/**
 * 2 · LE LIVE — séquence pilotée par le défilement (ordinateur) :
 * la trompette en gros plan → ROLLA derrière les platines → la salle.
 * Préparée avec : scripts/prepare-media.sh sequence <reel> "<plans>"
 *  - `video`   : une image-clé toutes les 4 images, sans son (positionnement précis) ;
 *  - `montage` : le même montage, léger, lu en boucle muette sur téléphone ;
 *  - `poster`  : la première image de la séquence, affichée pendant le chargement ;
 *  - `stills`  : une image fixe par chapitre (animations réduites, liste des chapitres) ;
 *  - `cues`    : début / fin de chaque chapitre, en fraction (0 → 1) de la séquence
 *                (valeurs affichées par le script).
 */
export const liveSequence = {
  video: "/media/live/sequence.mp4",
  montage: "/media/live/montage-mobile.mp4",
  poster: "/media/live/sequence-poster.jpg",
  stills: ["/media/live/chapter-1.jpg", "/media/live/chapter-2.jpg", "/media/live/chapter-3.jpg"],
  width: 1080,
  height: 1920,
  /** Durée de la séquence, en secondes. */
  duration: 8,
  cues: [
    [0.0, 0.295],
    [0.295, 0.53],
    [0.53, 1.0],
  ] as [number, number][],
  alt: {
    fr: "Gros plan sur les pistons de la trompette, puis ROLLA derrière ses platines, puis la piste de danse où il joue au milieu des invités",
    en: "Close-up on the trumpet valves, then ROLLA behind his decks, then the dance floor where he plays among the guests",
  },
  note: `Plans tirés de ${REEL}.`,
};

/** Extrait à regarder avec le son, uniquement à la demande du visiteur. */
export type ClipMedia = {
  src: string;
  /** Version allégée (480 px de large) pour les téléphones. */
  mobileSrc: string;
  poster: string;
  width: number;
  height: number;
  /** Durée, en secondes (affichée sur le bouton). */
  duration: number;
  alt: Localized;
  note: string;
};

/** 2 · LE LIVE — le film de 30 secondes, avec le son. */
export const liveReel: ClipMedia = {
  src: "/media/live/reel.mp4",
  mobileSrc: "/media/live/reel-mobile.mp4",
  poster: "/media/live/reel-poster.jpg",
  width: 720,
  height: 1280,
  duration: 30,
  alt: {
    fr: "ROLLA, lunettes de soleil, joue de la trompette, filmé en contre-plongée",
    en: "ROLLA in sunglasses playing the trumpet, filmed from below",
  },
  note: `${REEL} → 720×1280 et 480×854, bande-son d’origine.`,
};

/** 3 · ÉVÉNEMENTS — un visuel par contexte. */
export type EventContext = "wedding" | "corporate" | "private" | "club";

export const eventsMedia: Record<EventContext, ImageMedia> = {
  wedding: {
    image: galerieInvitesTrompette,
    alt: { fr: "ROLLA joue de la trompette au milieu des invités", en: "ROLLA playing the trumpet among the guests" },
    focus: "60% 40%",
    note: DRIVE,
  },
  corporate: {
    image: evenementSceneEcran,
    alt: {
      fr: "ROLLA sur scène, trompette à la main, devant un écran lumineux",
      en: "ROLLA on stage, trumpet in hand, in front of a bright screen",
    },
    focus: "45% 30%",
    note: DRIVE,
  },
  private: {
    image: evenementInvitesDanse,
    alt: { fr: "ROLLA joue de la trompette au milieu des invités qui dansent", en: "ROLLA playing the trumpet among dancing guests" },
    focus: "50% 30%",
    note: DRIVE,
  },
  club: {
    image: evenementProjecteurs,
    alt: { fr: "ROLLA à la trompette sous les projecteurs", en: "ROLLA playing the trumpet under spotlights" },
    focus: "60% 35%",
    note: DRIVE,
  },
};

/** 3 · ÉVÉNEMENTS — Maison Bélier : ROLLA et Elisa. */
export const maisonBelierPhoto: ImageMedia = {
  image: rollaDuoSaxophone,
  alt: {
    fr: "ROLLA, trompette à la main, et Elisa, saxophone à la main",
    en: "ROLLA holding his trumpet and Elisa holding her saxophone",
  },
  focus: "50% 30%",
  note: DRIVE,
};

/** 3 · ÉVÉNEMENTS — Maison Bélier : la vidéo de présentation, avec le son. */
export const maisonBelierClip: ClipMedia = {
  src: "/media/maison-belier/presentation.mp4",
  mobileSrc: "/media/maison-belier/presentation-mobile.mp4",
  poster: "/media/maison-belier/presentation-poster.jpg",
  width: 540,
  height: 960,
  duration: 47,
  alt: {
    fr: "Elisa joue du saxophone au milieu des invités",
    en: "Elisa playing the saxophone among the guests",
  },
  note: "maisonbelier.mp4 (dossier Drive « website ») → 540×960 et 480×854, bande-son d’origine.",
};

/** 3 · ÉVÉNEMENTS — bandeau pleine largeur avant les références. */
export const referencesBanner: ImageMedia = {
  image: galerieAltitudeTrompette,
  alt: { fr: "ROLLA joue de la trompette face aux sommets enneigés", en: "ROLLA playing the trumpet facing snowy peaks" },
  focus: "50% 32%",
  note: DRIVE,
};

/** 4 · PARCOURS — portrait. */
export const storyPortrait: ImageMedia = {
  image: rollaTapisRouge,
  alt: {
    fr: "ROLLA s’avance sur un tapis rouge, trompette à la main, souriant",
    en: "ROLLA walking down a red carpet, trumpet in hand, smiling",
  },
  focus: "50% 35%",
  note: `${DRIVE} (8758_940429_131.jpg).`,
};

/**
 * 4 · PARCOURS — EMPLACEMENT : photo d'enfance (la trompette au conservatoire,
 * la famille de musiciens). Aucune photo de ce type n'a été fournie.
 * Pour l'ajouter : déposer le fichier dans src/assets/photos/, l'importer en
 * haut de ce fichier, puis remplacer `null` par
 *   { image: monImport, alt: { fr: "…", en: "…" }, note: "…" }
 */
export const childhoodPhoto: ImageMedia | null = null;

/** Page Mariages : visuel d'en-tête. */
export const weddingsHeroMedia: ImageMedia = {
  image: mariageInvitesTrompette,
  alt: {
    fr: "ROLLA joue de la trompette au milieu des invités d’un mariage",
    en: "ROLLA playing the trumpet among wedding guests",
  },
  focus: "55% 35%",
  note: DRIVE,
};

/** Page Mariages : bandeau de trois photos. */
export const weddingsPhotos: ImageMedia[] = [
  {
    image: mariageSourire,
    alt: { fr: "ROLLA sourit, trompette à la main, entouré d’invités", en: "ROLLA smiling, trumpet in hand, surrounded by guests" },
    focus: "50% 30%",
    note: DRIVE,
  },
  {
    image: mariageAmbiance,
    alt: { fr: "ROLLA au milieu des invités, trompette à la main", en: "ROLLA among the guests, trumpet in hand" },
    note: DRIVE,
  },
  {
    image: mariageTrompetteLive,
    alt: { fr: "ROLLA joue de la trompette, au cœur de la soirée", en: "ROLLA playing the trumpet, in the middle of the party" },
    focus: "60% 30%",
    note: DRIVE,
  },
];
