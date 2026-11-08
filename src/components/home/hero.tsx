"use client";

import { useRef } from "react";

import { ButtonLink, Arrow } from "@/components/ui/button-link";
import { CutoutVideo } from "@/components/ui/cutout-video";
import { LogoDjRolla } from "@/components/ui/logo-dj-rolla";
import { MediaTag } from "@/components/ui/media-tag";
import type { CutoutMedia } from "@/content/media";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { gsap, useGSAP } from "@/lib/gsap";

type Props = {
  locale: Locale;
  hero: Dictionary["hero"];
  tags: Dictionary["mediaTag"];
  cutout: CutoutMedia;
};

/**
 * HERO — le logo DJ ROLLA sur toute la largeur, ROLLA détouré devant lui,
 * et le titre en clair : ce qu'il fait, et où.
 * Une seule entrée au chargement ; rien ne bouge ensuite avec le défilement.
 */
export function Hero({ locale, hero, tags, cutout }: Props) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Entrée : le « DJ » du logo, les lettres de ROLLA, l'artiste, puis le texte.
        gsap
          .timeline({ defaults: { ease: "power3.out" } })
          .fromTo("[data-hero-logo]", { opacity: 0 }, { opacity: 1, duration: 0.01 }, 0)
          .fromTo("[data-logo-dj]", { opacity: 0, scale: 1.03, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, duration: 1.1 }, 0)
          .fromTo("[data-logo-letter]", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.7, stagger: 0.05 }, 0.25)
          .fromTo("[data-hero-media]", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 1 }, 0.35)
          .fromTo("[data-hero-fade]", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.06 }, 0.7);
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate h-svh min-h-[640px] overflow-hidden bg-noir"
    >
      {/*
        Logo DJ ROLLA sur toute la largeur (marges de la page), derrière l'artiste.
        Sur ordinateur il est plus haut que l'écran : le bas du D et du J passe
        sous le texte, dans le dégradé. Sa largeur n'est réduite que sur les
        écrans peu hauts, pour que la ligne « ROLLA » (bas à 40 % de la largeur)
        reste au-dessus du texte.
      */}
      <div
        data-hero-logo
        data-intro
        role="img"
        aria-label="DJ ROLLA"
        className="absolute left-1/2 top-[max(7rem,15svh)] -z-20 w-[calc(100%-2.5rem)] -translate-x-1/2 select-none text-[#F2E7D6] sm:w-[min(calc(100%-4rem),calc((max(100svh,40rem)-max(7rem,15svh)-21rem)*2.48))] lg:top-28 lg:w-[min(calc(100%-6rem),calc((max(100svh,40rem)-23rem)*2.48))] xl:w-[min(calc(100%-6rem),calc((max(100svh,40rem)-18.5rem)*2.48))]"
      >
        <LogoDjRolla className="block h-auto w-full" />
      </div>

      {/* ROLLA détouré */}
      <div
        data-hero-media
        data-intro
        className="absolute bottom-0 left-1/2 -z-10 aspect-[9/16] h-[104svh] -translate-x-1/2 sm:h-[112svh] lg:h-[122svh]"
      >
        <CutoutVideo
          src={cutout.src}
          mobileSrc={cutout.mobileSrc}
          poster={cutout.poster}
          still={cutout.still}
          loopStart={cutout.loopStart}
          alt={cutout.alt[locale]}
          className="h-full w-full"
        />
      </div>

      {/* Lisibilité du texte en bas d'écran */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[58%] bg-gradient-to-t from-noir via-noir/85 to-transparent lg:h-[36%] lg:via-noir/75 xl:h-64 xl:via-noir/90 xl:via-40%"
      />

      <div className="relative mx-auto flex h-full max-w-[1680px] flex-col justify-end px-5 pb-8 sm:px-8 lg:px-12 lg:pb-10">
        <MediaTag status={cutout.status} labels={tags} note={cutout.note} className="absolute right-5 top-20 sm:right-8 lg:right-12" />
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-12">
          <div className="max-w-[40rem]">
            <h1 id="hero-title" data-hero-fade data-intro className="display text-[2.5rem] leading-[1.02] sm:text-5xl lg:text-[2.75rem]">
              {hero.title}
            </h1>
            <p data-hero-fade data-intro className="mt-4 max-w-[36rem] text-ivory/75 sm:text-lg">
              {hero.line}
            </p>
          </div>
          <div data-hero-fade data-intro className="flex gap-3 max-sm:flex-col">
            <ButtonLink href="#contact" className="whitespace-nowrap max-sm:w-full">
              {hero.book}
              <Arrow />
            </ButtonLink>
            <ButtonLink href="#performances" variant="ghost" className="whitespace-nowrap bg-noir/40 max-sm:w-full">
              {hero.watch}
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
