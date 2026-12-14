import Image from "next/image";

import { Arrow } from "@/components/ui/button-link";
import { ClipCard } from "@/components/ui/clip";
import { PrefillLink } from "@/components/ui/prefill-link";
import { eventsMedia, maisonBelierClip, maisonBelierPhoto, referencesBanner, type ImageMedia } from "@/content/media";
import { REFERENCES, type ReferenceGroup } from "@/content/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { pathFor } from "@/i18n/routes";

type Props = {
  locale: Locale;
  copy: Dictionary["events"];
  clip: Dictionary["clip"];
};

const H3 = "display text-4xl lg:text-5xl";
const TEXT_LINK = "label group inline-flex min-h-11 items-center gap-2.5 text-ivory transition-colors duration-150 hover:text-champagne";

/** Composition asymétrique des quatre contextes (une colonne sur téléphone, décalée). */
const PLACEMENT = [
  "sm:col-span-12 lg:col-span-7",
  "max-sm:ml-10 sm:col-span-6 lg:col-span-4 lg:col-start-9 lg:mt-40",
  "max-sm:mr-10 sm:col-span-6 sm:mt-20 lg:col-span-4 lg:col-start-2 lg:mt-0",
  "max-sm:ml-10 sm:col-span-6 sm:col-start-4 lg:col-span-4 lg:col-start-8 lg:mt-28",
];
const SIZES = [
  "(min-width: 1024px) 56vw, 100vw",
  "(min-width: 1024px) 32vw, (min-width: 640px) 50vw, 90vw",
  "(min-width: 1024px) 32vw, (min-width: 640px) 50vw, 90vw",
  "(min-width: 1024px) 32vw, (min-width: 640px) 50vw, 90vw",
];

/** Du cocktail au dancefloor : le filet s'épaissit, puis passe au laiton quand la trompette entre. */
const RISE = ["before:h-px before:bg-ivory/30", "before:h-[3px] before:bg-champagne/70", "before:h-[6px] before:bg-champagne"];

const GROUPS: ReferenceGroup[] = ["stages", "venues", "also"];

/** Photo dans ses proportions d'origine. */
function Photo({ media, locale, sizes, className = "" }: { media: ImageMedia; locale: Locale; sizes: string; className?: string }) {
  return (
    <div className={`relative overflow-hidden bg-raised ${className}`} style={{ aspectRatio: `${media.image.width} / ${media.image.height}` }}>
      <Image src={media.image} alt={media.alt[locale]} fill sizes={sizes} className="object-cover" style={{ objectPosition: media.focus }} />
    </div>
  );
}

/**
 * 3 · ÉVÉNEMENTS — les quatre contextes, la progression d'un set, les trois
 * formats, Maison Bélier pour les formats à plusieurs musiciens, puis les
 * références (press kit 2026, voir src/content/site.ts).
 */
export function Events({ locale, copy, clip }: Props) {
  return (
    <section id="events" aria-labelledby="events-title" className="relative border-t border-ivory/[0.08] bg-noir">
      {/* Ancres de l'ancien site (#services, #testimonials). */}
      <span id="services" aria-hidden="true" className="absolute top-0" />
      <span id="testimonials" aria-hidden="true" className="absolute top-0" />

      <div className="mx-auto max-w-[1680px] px-5 pt-24 sm:px-8 lg:px-12 lg:pt-32">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 id="events-title" className="display text-[2.75rem] sm:text-5xl lg:col-span-7 lg:text-[clamp(2.75rem,4vw,4.25rem)]">
            {copy.title}
          </h2>
          <p className="max-w-md text-lg leading-relaxed text-ivory/75 lg:col-span-4 lg:col-start-9">{copy.intro}</p>
        </div>

        {/* Les quatre contextes */}
        <ul className="mt-14 grid gap-x-6 gap-y-14 sm:grid-cols-12 lg:mt-20 lg:gap-x-12 lg:gap-y-0">
          {copy.contexts.map((context, i) => (
            <li key={context.id} className={PLACEMENT[i]}>
              <Photo media={eventsMedia[context.id]} locale={locale} sizes={SIZES[i]} />
              <h3 className="display mt-5 text-3xl lg:text-4xl">{context.name}</h3>
              <p className="mt-2 max-w-sm leading-relaxed text-ivory/75">{context.text}</p>
              {context.id === "wedding" ? (
                <a href={pathFor("weddings", locale)} className={`${TEXT_LINK} mt-2`}>
                  {context.link}
                  <Arrow />
                </a>
              ) : (
                <PrefillLink href="#contact" eventType={context.id} className={`${TEXT_LINK} mt-2`}>
                  {context.link}
                  <Arrow />
                </PrefillLink>
              )}
            </li>
          ))}
        </ul>

        {/* Du cocktail au dancefloor */}
        <div className="mt-24 grid gap-10 border-t border-ivory/[0.08] pt-16 lg:mt-32 lg:grid-cols-12 lg:pt-20">
          <h3 className={`${H3} lg:col-span-4`}>{copy.progression.title}</h3>
          <ol className="grid gap-9 sm:grid-cols-3 sm:gap-6 lg:col-span-8">
            {copy.progression.steps.map((step, i) => (
              <li key={step.name} className={`relative pt-7 before:absolute before:inset-x-0 before:top-0 ${RISE[i]}`}>
                <p className="display text-2xl lg:text-3xl">{step.name}</p>
                <p className="mt-1.5 text-ivory/60">{step.genres}</p>
                <p className="mt-3 max-w-xs leading-relaxed text-ivory/80">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>

        {/* Les trois formats */}
        <div className="mt-16 grid gap-8 lg:mt-24 lg:grid-cols-12 lg:gap-10">
          <h3 className={`${H3} lg:col-span-4`}>{copy.formats.title}</h3>
          <ul className="border-b border-ivory/[0.08] lg:col-span-8">
            {copy.formats.items.map((format) => (
              <li
                key={format.id}
                className="grid gap-x-8 gap-y-1 border-t border-ivory/[0.08] py-5 md:grid-cols-[minmax(0,15rem)_minmax(0,1fr)_auto] md:items-center"
              >
                <h4 className={`display text-2xl lg:text-3xl ${format.id === "dj-trumpet" ? "text-champagne" : ""}`}>{format.name}</h4>
                <p className="leading-relaxed text-ivory/75">{format.text}</p>
                <PrefillLink href="#contact" format={format.name} className={TEXT_LINK}>
                  {copy.formats.cta}
                  <Arrow />
                </PrefillLink>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Maison Bélier : la seule touche d’aubergine du site */}
      <div className="mt-24 bg-aubergine lg:mt-32">
        <div className="mx-auto grid max-w-[1680px] gap-12 px-5 py-20 sm:px-8 lg:grid-cols-12 lg:items-center lg:px-12 lg:py-28">
          <div className="lg:col-span-5">
            <h3 className="display text-4xl sm:text-5xl lg:text-[clamp(2.75rem,3.6vw,4rem)]">{copy.maison.title}</h3>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-ivory/80">{copy.maison.text}</p>
            <PrefillLink
              href="#contact"
              format="Live act, Maison Bélier"
              className="label pressable group mt-8 inline-flex h-12 items-center gap-2.5 border border-ivory/30 px-6 text-ivory hover:border-ivory/70"
            >
              {copy.maison.ask}
              <Arrow />
            </PrefillLink>
          </div>
          <div className="grid grid-cols-12 items-end gap-4 lg:col-span-6 lg:col-start-7 lg:gap-6">
            <Photo
              media={maisonBelierPhoto}
              locale={locale}
              sizes="(min-width: 1024px) 28vw, 58vw"
              className="col-span-7"
            />
            <ClipCard
              clip={maisonBelierClip}
              alt={maisonBelierClip.alt[locale]}
              watchLabel={copy.maison.watch}
              closeLabel={clip.close}
              secondsLabel={clip.seconds}
              className="col-span-5"
            />
          </div>
        </div>
      </div>

      {/* Plein cadre */}
      <div className="relative aspect-[4/3] sm:aspect-[16/9] lg:aspect-[21/9]">
        <Image
          src={referencesBanner.image}
          alt={referencesBanner.alt[locale]}
          fill
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: referencesBanner.focus }}
        />
      </div>

      {/* Références */}
      <div className="relative mx-auto max-w-[1680px] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
        {/* Ancre de l'ancien site (#trusted). */}
        <span id="trusted" aria-hidden="true" className="absolute top-0" />
        <div className="grid gap-10 lg:grid-cols-12">
          <h3 className={`${H3} lg:col-span-3`}>{copy.references.title}</h3>
          <div className="grid gap-10 sm:grid-cols-3 sm:gap-6 lg:col-span-9 lg:gap-10">
            {GROUPS.map((group) => (
              <div key={group}>
                <h4 className="label text-ivory/60">{copy.references.groups[group]}</h4>
                <ul className="mt-4 border-b border-ivory/[0.08]">
                  {REFERENCES[group].map((reference) => (
                    <li key={reference.name} className="border-t border-ivory/[0.08] py-3">
                      <span className="display text-2xl">{reference.name}</span>
                      {reference.role && <span className="ml-2.5 text-ivory/65">{reference.role[locale]}</span>}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
