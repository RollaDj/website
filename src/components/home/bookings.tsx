import Image from "next/image";

import { Arrow } from "@/components/ui/button-link";
import { PrefillLink } from "@/components/ui/prefill-link";
import { bookingsMedia } from "@/content/media";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { pathFor } from "@/i18n/routes";

type Props = { locale: Locale; copy: Dictionary["bookings"] };

/**
 * ÉVÉNEMENTS — trois contextes, chacun une carte-lien vers le formulaire
 * (type d'événement prérempli). Les mariages suivent, en une ligne.
 */
export function Bookings({ locale, copy }: Props) {
  return (
    <section id="bookings" aria-labelledby="bookings-title" className="relative border-t border-ivory/[0.08] bg-noir">
      <div className="mx-auto max-w-[1680px] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
        <h2 id="bookings-title" className="display max-w-4xl text-[2.75rem] sm:text-5xl lg:text-[clamp(2.75rem,4vw,4.25rem)]">
          {copy.title}
        </h2>

        <ul className="mt-14 grid gap-4 lg:mt-16 lg:grid-cols-3 lg:gap-6">
          {copy.items.map((item) => {
            const media = bookingsMedia[item.id];
            return (
              <li key={item.id}>
                <PrefillLink
                  href="#contact"
                  eventType={item.id}
                  className="group relative isolate flex min-h-[460px] flex-col justify-end overflow-hidden p-6 transition-transform duration-200 ease-[var(--ease-out)] hover:-translate-y-0.5 active:scale-[0.99] lg:min-h-[min(68svh,620px)] lg:p-8"
                >
                  <span aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden bg-raised">
                    <Image
                      src={media.image}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 33vw, 100vw"
                      className="object-cover transition-transform duration-500 ease-[var(--ease-out)] group-hover:scale-[1.03]"
                      style={{ objectPosition: media.focus }}
                    />
                    <span className="absolute inset-0 bg-gradient-to-t from-noir via-noir/70 to-noir/0" />
                  </span>
                  <span className="flex items-end justify-between gap-6">
                    <span>
                      <span className="display block text-3xl lg:text-[clamp(1.875rem,2.4vw,2.5rem)]">{item.name}</span>
                      <span className="mt-3 block max-w-sm leading-relaxed text-ivory/80">{item.text}</span>
                    </span>
                    <span
                      aria-hidden="true"
                      className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-ivory/30 transition-colors duration-150 group-hover:border-ivory group-hover:bg-ivory group-hover:text-noir"
                    >
                      <Arrow />
                    </span>
                  </span>
                </PrefillLink>
              </li>
            );
          })}
        </ul>

        {/* Mariages : une ligne, vers la page dédiée */}
        <div className="mt-10 flex flex-col gap-3 border-y border-ivory/[0.08] py-6 sm:flex-row sm:items-center sm:gap-10">
          <h3 className="font-serif text-2xl sm:shrink-0">{copy.weddings.label}</h3>
          <p className="max-w-2xl text-ivory/75">{copy.weddings.text}</p>
          <a
            href={pathFor("weddings", locale)}
            className="label group inline-flex min-h-11 shrink-0 items-center gap-2.5 text-ivory sm:ml-auto"
          >
            <span className="link-underline">{copy.weddings.link}</span> <Arrow />
          </a>
        </div>
      </div>
    </section>
  );
}
