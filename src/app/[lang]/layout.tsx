import type { Viewport } from "next";

import { locales } from "@/i18n/config";
import { getLocale } from "@/i18n/dictionaries";

import { fontVariables } from "../fonts";
import "../globals.css";

export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const viewport: Viewport = {
  themeColor: "#0b0b0b",
  colorScheme: "dark",
};

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const locale = await getLocale();

  return (
    <html lang={locale} className={fontVariables} suppressHydrationWarning>
      <head>
        {/*
          Avant le premier affichage : la séquence « Le live » pilotée par le
          défilement n'est activée que sur un appareil qui s'y prête (souris ou
          pavé tactile, animations non réduites, pas d'économie de données).
          Voir la variante `seq` dans globals.css. Le défilement fluide des
          liens d'ancre n'est activé qu'une fois la page chargée.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{var d=document.documentElement,c=navigator.connection;if(matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)').matches&&!(c&&c.saveData))d.classList.add('seq');addEventListener('load',function(){setTimeout(function(){d.classList.add('smooth')},60)})}catch(e){}",
          }}
        />
      </head>
      <body className="min-h-svh bg-noir text-ivory">
        {children}
      </body>
    </html>
  );
}
