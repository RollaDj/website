import type { Metadata } from "next";
import Link from "next/link";

import { fontVariables } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "404 — ROLLA",
  description: "Page introuvable / Page not found.",
};

/** 404 pour toute URL hors /fr et /en (bilingue). */
export default function GlobalNotFound() {
  return (
    <html lang="fr" className={fontVariables}>
      <body className="bg-noir text-ivory antialiased">
        <main className="flex min-h-svh flex-col justify-center px-5 sm:px-8 lg:px-12">
          <div className="mx-auto w-full max-w-[1680px]">
            <h1 className="display text-5xl sm:text-7xl">Page introuvable</h1>
            <p lang="en" className="display mt-3 text-3xl text-ivory/50 sm:text-4xl">
              Page not found
            </p>
            <p className="mt-8 text-ivory/70">Erreur 404 · Error 404</p>
            <nav className="mt-10 flex flex-wrap gap-3">
              <Link href="/fr" className="label pressable inline-flex h-12 items-center bg-ivory px-6 text-noir hover:bg-champagne">
                Retour à l’accueil
              </Link>
              <Link
                href="/en"
                lang="en"
                className="label pressable inline-flex h-12 items-center border border-ivory/25 px-6 hover:border-ivory/60"
              >
                Back to home
              </Link>
            </nav>
          </div>
        </main>
      </body>
    </html>
  );
}
