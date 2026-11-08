import Image from "next/image";

import { MediaTag } from "@/components/ui/media-tag";
import { artistPortraitMedia } from "@/content/media";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

type Props = { locale: Locale; dict: Dictionary };

/** BIOGRAPHIE — un portrait, le parcours en deux paragraphes, une ligne de repères. */
export function Artist({ locale, dict }: Props) {
  const { artist } = dict;
  const media = artistPortraitMedia;

  return (
    <section id="artist" aria-labelledby="artist-title" className="relative border-t border-ivory/[0.08] bg-noir">
      {/* Ancien lien rolladj.com/#about */}
      <span id="about" aria-hidden="true" />
      <div className="mx-auto grid max-w-[1680px] gap-12 px-5 py-24 sm:px-8 lg:grid-cols-12 lg:items-center lg:gap-12 lg:px-12 lg:py-32">
        <figure className="relative lg:col-span-5">
          <div className="relative aspect-[4/5] overflow-hidden bg-raised lg:aspect-auto lg:h-[min(76svh,820px)]">
            <Image
              src={media.image}
              alt={media.alt[locale]}
              fill
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="object-cover"
              style={{ objectPosition: media.focus }}
            />
          </div>
          <MediaTag status={media.status} labels={dict.mediaTag} note={media.note} className="absolute left-3 top-3" />
        </figure>

        <div className="lg:col-span-6 lg:col-start-7">
          <h2 id="artist-title" className="display text-[2.5rem] sm:text-5xl lg:text-[clamp(2.75rem,3.6vw,4rem)]">
            {artist.title}
          </h2>
          <div className="mt-8 max-w-[38rem] space-y-5 text-lg leading-relaxed text-ivory/75">
            {artist.bio.map((paragraph) => (
              <p key={paragraph.slice(0, 20)}>{paragraph}</p>
            ))}
          </div>
          <p className="mt-10 border-t border-ivory/[0.08] pt-6 text-ivory">{artist.record}</p>
        </div>
      </div>
    </section>
  );
}
