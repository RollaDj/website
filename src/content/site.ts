/**
 * ROLLA — informations générales du site.
 * Tout ce qui ne dépend pas de la langue se modifie ici.
 */

export const SITE = {
  name: "ROLLA",
  city: "Lyon",
  country: "France",
  /** E-mail de booking, découpé pour limiter la collecte automatique. */
  email: { user: "booking", domain: "rolladj.com" },
} as const;

export const SOCIALS = [
  { id: "instagram", label: "Instagram", handle: "@rolla_dj", href: "https://www.instagram.com/rolla_dj/" },
  { id: "youtube", label: "YouTube", handle: "@rolladj7", href: "https://www.youtube.com/@rolladj7" },
  { id: "soundcloud", label: "SoundCloud", handle: "rollamusic", href: "https://soundcloud.com/rollamusic" },
  { id: "facebook", label: "Facebook", handle: "Rolla Dj", href: "https://www.facebook.com/p/Rolla-Dj-100057134003194/" },
] as const;

export type SocialId = (typeof SOCIALS)[number]["id"];

export const INSTAGRAM = SOCIALS[0];

/** Styles joués, tels qu'ils figurent dans les press kits 2026 et hiver 2027. */
export const GENRES = ["House", "Disco", "Funky house", "Electro", "Open format"] as const;

/**
 * RÉFÉRENCES — reprises telles quelles du Press Kit 2026 (page « Références »),
 * dans les trois groupes du press kit. N'ajouter que des collaborations
 * réelles.
 *
 * `role` : ce que ROLLA y a fait, dans chaque langue. À ne renseigner que si
 * c'est confirmé (le press kit ne le précise que pour le warm-up de
 * Mosimann). Laissé vide, seul le nom s'affiche.
 *
 * NB : « Warm-up Mosimann » et « Courchevel » sont deux lignes distinctes du
 * press kit. Si le warm-up a bien eu lieu à Courchevel, fusionner les deux
 * entrées en { name: "Mosimann", role: { fr: "warm-up, à Courchevel", … } }.
 */
export type Reference = { name: string; role?: { fr: string; en: string } };
export type ReferenceGroup = "stages" | "venues" | "also";

export const REFERENCES: Record<ReferenceGroup, Reference[]> = {
  stages: [
    { name: "Positiv Festival × Red Bull" },
    { name: "Matmut Stadium" },
    { name: "Mosimann", role: { fr: "warm-up", en: "warm-up" } },
    { name: "Courchevel" },
    { name: "HYROX" },
    { name: "Axome Festival" },
  ],
  venues: [
    { name: "Coya Monte-Carlo" },
    { name: "Club Med Live" },
    { name: "Les Arcs 1950" },
    { name: "Le Biollet · La Plagne" },
    { name: "InterContinental Lyon" },
    { name: "Casino de Salins-les-Bains" },
  ],
  also: [{ name: "Orange" }, { name: "Stade Français Paris" }, { name: "La Sucrière" }, { name: "Université Lyon 3" }],
};
