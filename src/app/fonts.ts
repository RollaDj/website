import { Archivo, Libre_Caslon_Display } from "next/font/google";

/** Texte et interface. */
export const archivo = Archivo({
  variable: "--font-archivo",
  // Le jeu « latin » couvre le français et l'anglais (é, ç, œ, « », ’, …).
  subsets: ["latin"],
});

/** Titres : la famille du logo DJ ROLLA (Caslon, contraste fort, J descendant). */
export const caslon = Libre_Caslon_Display({
  variable: "--font-caslon",
  weight: "400",
  subsets: ["latin"],
});

export const fontVariables = `${archivo.variable} ${caslon.variable}`;
