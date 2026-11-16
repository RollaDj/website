import Image from "next/image";

import { childhoodPhoto, storyPortrait } from "@/content/media";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { isIndexingAllowed } from "@/lib/env";

type Props = {
  locale: Locale;
  copy: Dictionary["story"];
};

/**
 * 4 · PARCOURS — une photo et le récit de ROLLA, à la première personne.
 * La photo d'enfance a son emplacement (childhoodPhoto, src/content/media.ts) :
 * tant qu'elle manque, un cadre en pointillés le signale pendant la
 * préparation du site, et rien ne s'affiche une fois le site ouvert à
 * l'indexation (ALLOW_INDEXING=true).
 */
export function Story({ locale, copy }: Props) {
  const portrait = storyPortrait;
  const showSlot = !childhoodPhoto && !isIndexingAllowed();

  return (
    <section id="story" aria-labelledby="story-title" className="relative border-t border-ivory/[0.08] bg-noir">
      {/* Ancre de l'ancien site (#about). */}
      <span id="about" aria-hidden="true" className="absolute top-0" />

      <div className="mx-auto grid max-w-[1680px] gap-12 px-5 py-24 sm:px-8 lg:grid-cols-12 lg:px-12 lg:py-32">
        <div className="max-sm:mr-10 sm:max-w-md lg:col-span-5 lg:max-w-none">
          <div className="relative overflow-hidden bg-raised" style={{ aspectRatio: `${portrait.image.width} / ${portrait.image.height}` }}>
            <Image
              src={portrait.image}
              alt={portrait.alt[locale]}
              fill
              sizes="(min-width: 1024px) 40vw, (min-width: 640px) 28rem, 90vw"
              className="object-cover"
              style={{ objectPosition: portrait.focus }}
            />
          </div>
        </div>

        <div className="lg:col-span-6 lg:col-start-7 lg:self-center">
          <h2 id="story-title" className="display text-[2.75rem] sm:text-5xl lg:text-[clamp(2.75rem,4vw,4.25rem)]">
            {copy.title}
          </h2>
          <div className="mt-8 max-w-[34rem] space-y-5 text-lg leading-relaxed text-ivory/80">
            {copy.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          {childhoodPhoto && (
            <div className="mt-12 w-44 sm:w-56">
              <Image
                src={childhoodPhoto.image}
                alt={childhoodPhoto.alt[locale]}
                sizes="(min-width: 640px) 14rem, 11rem"
                className="h-auto w-full"
              />
            </div>
          )}
          {showSlot && (
            <div
              data-media-slot="childhood"
              className="mt-12 flex aspect-[4/5] w-44 flex-col justify-end border border-dashed border-champagne/50 p-4 text-sm leading-snug text-champagne sm:w-56"
            >
              <p>{copy.slot}</p>
              <p className="mt-1.5 text-ivory/55">{copy.slotHelp}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
