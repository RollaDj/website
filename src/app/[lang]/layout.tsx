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
        {/* Hero : masqué jusqu'à son entrée (filet de sécurité : 3,5 s). */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.add('js');setTimeout(function(){document.documentElement.classList.add('intro-done')},3500)",
          }}
        />
      </head>
      <body className="min-h-svh bg-noir text-ivory">
        {children}
      </body>
    </html>
  );
}
