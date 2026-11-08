"use client";

import Image from "next/image";
import { useRef } from "react";

import { Arrow } from "@/components/ui/button-link";
import { galleryPhotos, type GalleryPhoto } from "@/content/media";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { gsap, useGSAP } from "@/lib/gsap";

type Props = { locale: Locale; copy: Dictionary["gallery"] };

/** Taille des photos, proportions d'origine conservées (aucun recadrage du cadre). */
const SHAPE: Record<GalleryPhoto["shape"], string> = {
  portrait: "w-[68vw] sm:w-[44vw] lg:w-auto lg:h-[min(64svh,44vw)]",
  square: "w-[78vw] sm:w-[52vw] lg:w-auto lg:h-[min(50svh,36vw)]",
  landscape: "w-[86vw] sm:w-[64vw] lg:w-auto lg:h-[min(46svh,34vw)]",
};

/**
 * PHOTOS EN LIVE — galerie horizontale (second « moment » de la page).
 * - Ordinateur : la section reste en place et les photos défilent à
 *   l'horizontale au rythme du défilement, en couleur, sans légende.
 * - Mobile, tablette, animations réduites : bande à faire glisser (ou flèches
 *   du clavier).
 */
export function Gallery({ locale, copy }: Props) {
  const root = useRef<HTMLElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        // Bande pilotée par le défilement : la zone n'a plus à être focalisable.
        viewport.current!.tabIndex = -1;
        const distance = () => Math.max(0, track.current!.scrollWidth - viewport.current!.clientWidth);
        const scroll = gsap.to(track.current, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        });

        gsap.fromTo(
          "[data-gallery-progress]",
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top top", end: () => `+=${distance()}`, scrub: true, invalidateOnRefresh: true },
          },
        );


        // Clavier : un élément qui reçoit le focus est amené à l'écran
        // (défilement de la page jusqu'à la position correspondante).
        const onFocus = (event: FocusEvent) => {
          const st = scroll.scrollTrigger;
          const el = event.target as HTMLElement;
          if (!st || !track.current) return;
          const left = el.getBoundingClientRect().left - track.current.getBoundingClientRect().left;
          const x = gsap.utils.clamp(0, distance(), left - (window.innerWidth - el.offsetWidth) / 2);
          const y = st.start + x;
          window.scrollTo({ top: y, behavior: "instant" });
        };
        const trackEl = track.current!;
        trackEl.addEventListener("focusin", onFocus);

        return () => {
          trackEl.removeEventListener("focusin", onFocus);
          if (viewport.current) viewport.current.tabIndex = 0;
        };
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="gallery"
      aria-labelledby="gallery-title"
      className="relative overflow-hidden border-t border-ivory/[0.08] bg-noir lg:motion-safe:[.js_&]:h-svh lg:motion-safe:[.js_&]:min-h-[640px]"
    >
      <div
        ref={viewport}
        role="region"
        aria-label={copy.scrollerLabel}
        tabIndex={0}
        className="relative h-full snap-x snap-mandatory overflow-x-auto overscroll-x-contain py-24 outline-none [scrollbar-width:thin] focus-visible:ring-1 focus-visible:ring-champagne lg:py-28 lg:motion-safe:[.js_&]:snap-none lg:motion-safe:[.js_&]:overflow-x-visible lg:motion-safe:[.js_&]:py-0"
      >
        <div
          ref={track}
          className="flex h-full w-max items-center gap-5 px-5 sm:gap-8 sm:px-8 lg:gap-[5vw] lg:px-12 lg:motion-safe:[.js_&]:will-change-transform"
        >
          {/* Introduction (premier élément de la bande) */}
          <div className="flex w-[78vw] shrink-0 snap-start flex-col justify-center sm:w-[56vw] lg:w-[min(32vw,520px)]">
            <h2 id="gallery-title" className="display text-[2.75rem] sm:text-5xl lg:text-[clamp(2.75rem,4vw,4.25rem)]">
              {copy.title}
            </h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-ivory/75">{copy.intro}</p>
            <p aria-hidden="true" className="label mt-8 inline-flex items-center gap-2.5 text-ivory/60">
              <span className="lg:hidden">{copy.hintSwipe}</span>
              <span className="hidden lg:inline">{copy.hintScroll}</span>
              <Arrow />
            </p>
          </div>

          {galleryPhotos.map((photo, i) => (
            <figure
              key={photo.id}
              data-gallery-item
              className={`shrink-0 snap-center ${i % 2 ? "lg:self-start lg:pt-[14svh]" : "lg:self-end lg:pb-[12svh]"}`}
            >
              <div
                className={`relative overflow-hidden bg-raised ${SHAPE[photo.shape]}`}
                style={{ aspectRatio: `${photo.image.width} / ${photo.image.height}` }}
              >
                <Image
                  src={photo.image}
                  alt={photo.alt[locale]}
                  fill
                  sizes="(min-width: 1024px) 50vw, 90vw"
                  className="object-cover"
                  style={{ objectPosition: photo.focus }}
                />
              </div>
            </figure>
          ))}
        </div>
      </div>

      {/* Progression (ordinateur) */}
      <div aria-hidden="true" className="absolute inset-x-5 bottom-10 hidden h-px bg-ivory/[0.12] sm:inset-x-8 lg:inset-x-12 lg:motion-safe:[.js_&]:block">
        <div data-gallery-progress className="h-full origin-left scale-x-0 bg-champagne" />
      </div>
    </section>
  );
}
