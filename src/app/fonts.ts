import { Archivo, Libre_Caslon_Display } from "next/font/google";

/** Texte et interface. */
export const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin", "latin-ext"],
});

/** Titres : la famille du logo DJ ROLLA (Caslon, contraste fort, J descendant). */
export const caslon = Libre_Caslon_Display({
  variable: "--font-caslon",
  weight: "400",
  subsets: ["latin", "latin-ext"],
});

export const fontVariables = `${archivo.variable} ${caslon.variable}`;
