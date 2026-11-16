import Image from "next/image";

import { Arrow, ButtonLink } from "@/components/ui/button-link";
import { CutoutVideo } from "@/components/ui/cutout-video";
import { PlayIcon } from "@/components/ui/icons";
import { LogoDjRolla } from "@/components/ui/logo-dj-rolla";
import { heroCutout as cutout, heroDecks } from "@/content/media";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

type Props = {
  locale: Locale;
  hero: Dictionary["hero"];
};

/**
 * 1 · INTRO — ROLLA en action devant sa signature (le logo DJ ROLLA sur toute
 * la largeur), ce qu'il fait en une ligne, et deux actions.
 * Le texte, le logo et l'image détourée sont dans le HTML : tout est lisible
 * avant le moindre script. Une seule entrée, en CSS, puis rien ne bouge.
 */
export function Hero({ locale, hero }: Props) {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate h-svh min-h-[640px] overflow-hidden bg-noir">
      {/*
        Logo DJ ROLLA sur toute la largeur (marges de la page), derrière l'artiste.
        Sur ordinateur il est plus haut que l'écran : le bas du D et du J passe
        sous le texte, dans le dégradé. Sa largeur n'est réduite que sur les
        écrans peu hauts, pour que la ligne « ROLLA » (bas à 40 % de la largeur)
        reste au-dessus du texte.
      */}
      <div
        role="img"
        aria-label="DJ ROLLA"
        className="hero-logo absolute left-1/2 top-[max(7rem,15svh)] -z-20 w-[calc(100%-2.5rem)] -translate-x-1/2 select-none text-[#F2E7D6] sm:w-[min(calc(100%-4rem),calc((max(100svh,40rem)-max(7rem,15svh)-21rem)*2.48))] lg:top-28 lg:w-[min(calc(100%-6rem),calc((max(100svh,40rem)-23rem)*2.48))] xl:w-[min(calc(100%-6rem),calc((max(100svh,40rem)-18.5rem)*2.48))]"
      >
        <LogoDjRolla className="block h-auto w-full" />
      </div>

      {/* ROLLA détouré : il s'avance, met ses lunettes, joue de la trompette */}
      <div className="hero-figure absolute bottom-0 left-1/2 -z-10 aspect-[9/16] h-[104svh] -translate-x-1/2 sm:h-[112svh] lg:h-[122svh]">
        <CutoutVideo
          src={cutout.src}
          mobileSrc={cutout.mobileSrc}
          poster={cutout.poster}
          still={cutout.still}
          mobilePoster={cutout.mobilePoster}
          mobileStill={cutout.mobileStill}
          width={cutout.width}
          height={cutout.height}
          loopStart={cutout.loopStart}
          alt={cutout.alt[locale]}
          className="h-full w-full"
        />
      </div>

      {/* Lisibilité du texte en bas d'écran */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-t from-noir via-noir/85 to-transparent lg:h-[36%] lg:via-noir/75 xl:h-64 xl:via-noir/90 xl:via-40%"
      />

      <div className="relative mx-auto flex h-full max-w-[1680px] flex-col justify-end px-5 pb-8 sm:px-8 lg:px-12 lg:pb-10">
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-12">
          <div className="flex items-end gap-4 sm:gap-5 lg:gap-7">
            {/* Le second geste, en vignette : ROLLA aux platines */}
            <Image
              src={heroDecks.image}
              alt={heroDecks.alt[locale]}
              sizes="(min-width: 1024px) 7.5rem, 5.5rem"
              className="aspect-[4/5] w-16 shrink-0 object-cover min-[400px]:w-[4.5rem] sm:w-[5.5rem] lg:w-[7.5rem]"
              style={{ objectPosition: heroDecks.focus }}
            />
            <div className="max-w-[40rem]">
              <h1 id="hero-title" className="display text-[2.125rem] leading-[1.02] min-[400px]:text-[2.375rem] sm:text-5xl lg:text-[2.75rem]">
                {hero.title}
              </h1>
              <p className="mt-4 max-w-[36rem] text-ivory/80 max-sm:hidden sm:text-lg">{hero.line}</p>
            </div>
          </div>
          <p className="text-ivory/80 sm:hidden">{hero.line}</p>
          <div className="flex gap-3 max-sm:flex-col">
            <ButtonLink href="#live" variant="ghost" className="whitespace-nowrap bg-noir/40 max-sm:w-full">
              <PlayIcon size={12} />
              {hero.watch}
            </ButtonLink>
            <ButtonLink href="#contact" className="whitespace-nowrap max-sm:w-full">
              {hero.talk}
              <Arrow />
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
