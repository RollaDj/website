import Image from "next/image";

import { ContactSection } from "@/components/contact/contact-section";
import { ButtonLink, Arrow } from "@/components/ui/button-link";
import { ClipCard } from "@/components/ui/clip";
import { liveReel, weddingsHeroMedia, weddingsPhotos } from "@/content/media";
import { WEDDING_TESTIMONIALS, WEDDING_TESTIMONIALS_SOURCE } from "@/content/testimonials";
import { localeMeta, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { pathFor } from "@/i18n/routes";
import { JsonLd, weddingsJsonLd } from "@/lib/seo";
import { frenchTypography } from "@/lib/typography";

type Props = { locale: Locale; dict: Dictionary };

const H2 = "display text-[2.75rem] sm:text-5xl lg:text-[clamp(2.75rem,4vw,4.25rem)]";

/** Page dédiée aux mariages (intérêt commercial et SEO). */
export function WeddingsPage({ locale, dict }: Props) {
  const t = dict.weddings;
  const media = weddingsHeroMedia;
  const formatDate = new Intl.DateTimeFormat(localeMeta[locale].intl, {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
  const testimonials = WEDDING_TESTIMONIALS.map((r) => (r.lang === "fr" ? frenchTypography(r) : r));

  return (
    <>
      {/* En-tête : la photo, le titre en clair, une action */}
      <section className="relative isolate flex min-h-svh flex-col justify-end overflow-hidden px-5 pb-10 pt-32 sm:px-8 lg:px-12 lg:pb-14">
        <div className="absolute inset-0 -z-10">
          <Image src={media.image} alt={media.alt[locale]} fill preload fetchPriority="high" sizes="100vw" className="object-cover" style={{ objectPosition: media.focus }} />
          <div className="absolute inset-0 bg-gradient-to-t from-noir via-noir/70 to-noir/20" />
        </div>
        <div className="mx-auto grid w-full max-w-[1680px] gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <h1 className="display max-w-4xl text-[2.75rem] sm:text-6xl lg:text-[clamp(3.25rem,5vw,5rem)]">{t.title}</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ivory/80">{t.intro}</p>
          </div>
          <div className="lg:col-span-4 lg:justify-self-end">
            <ButtonLink href="#contact" className="max-sm:w-full">
              {t.book} <Arrow />
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* Le déroulé, puis trois photos */}
      <section aria-labelledby="moments-title" className="border-t border-ivory/[0.08]">
        <div className="mx-auto max-w-[1680px] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
          <h2 id="moments-title" className={H2}>
            {t.momentsTitle}
          </h2>
          <ol className="mt-12 grid gap-x-12 gap-y-8 lg:mt-14 lg:grid-cols-3">
            {t.moments.map((moment) => (
              <li key={moment.name} className="border-t border-ivory/[0.08] pt-6">
                <h3 className="display text-3xl lg:text-4xl">{moment.name}</h3>
                <p className="mt-3 max-w-sm text-lg leading-relaxed text-ivory/75">{moment.text}</p>
              </li>
            ))}
          </ol>

          <div className="mt-16 grid gap-4 sm:grid-cols-12 sm:items-end lg:mt-20 lg:gap-6">
            {weddingsPhotos.map((photo, i) => (
              <figure
                key={photo.image.src}
                className={["sm:col-span-5 lg:col-span-4", "sm:col-span-7 lg:col-span-5", "hidden sm:col-span-6 sm:col-start-4 sm:block lg:col-span-3 lg:col-start-auto"][i]}
              >
                <div className="relative overflow-hidden bg-raised" style={{ aspectRatio: `${photo.image.width} / ${photo.image.height}` }}>
                  <Image
                    src={photo.image}
                    alt={photo.alt[locale]}
                    fill
                    sizes="(min-width: 1024px) 40vw, (min-width: 640px) 60vw, 100vw"
                    className="object-cover"
                    style={{ objectPosition: photo.focus }}
                  />
                </div>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Le film : un mariage, avec le son à la demande */}
      <section aria-labelledby="film-title" className="border-t border-ivory/[0.08]">
        <div className="mx-auto grid max-w-[1680px] gap-10 px-5 py-24 sm:px-8 md:grid-cols-12 md:items-center lg:px-12 lg:py-32">
          <div className="md:col-span-6 lg:col-span-5">
            <h2 id="film-title" className={H2}>
              {t.filmTitle}
            </h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-ivory/75">{t.filmText}</p>
          </div>
          <ClipCard
            clip={liveReel}
            alt={liveReel.alt[locale]}
            watchLabel={t.filmWatch}
            closeLabel={dict.clip.close}
            secondsLabel={dict.clip.seconds}
            className="mx-auto w-full max-w-[22rem] md:col-span-5 md:col-start-8 md:mr-0"
          />
        </div>
      </section>

      {/* Les formules */}
      <section aria-labelledby="formulas-title" className="border-t border-ivory/[0.08]">
        <div className="mx-auto grid max-w-[1680px] gap-12 px-5 py-24 sm:px-8 lg:grid-cols-12 lg:px-12 lg:py-32">
          <h2 id="formulas-title" className={`${H2} lg:col-span-4`}>
            {t.formatsTitle}
          </h2>
          <ul className="border-b border-ivory/[0.08] lg:col-span-7 lg:col-start-6">
            {t.formats.map((format) => (
              <li key={format.name} className="grid gap-2 border-t border-ivory/[0.08] py-6 sm:grid-cols-2 sm:gap-10">
                <h3 className={`display text-3xl ${format.name.toLowerCase().includes("tromp") || format.name.toLowerCase().includes("trump") ? "text-champagne" : ""}`}>
                  {format.name}
                </h3>
                <p className="text-lg leading-relaxed text-ivory/75">{format.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Avis réels */}
      <section aria-labelledby="reviews-title" className="border-t border-ivory/[0.08]">
        <div className="mx-auto max-w-[1680px] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <h2 id="reviews-title" className={`${H2} lg:col-span-7`}>
              {t.reviewsTitle}
            </h2>
            <p className="text-ivory/70 lg:col-span-4 lg:col-start-9 lg:justify-self-end">
              {t.reviewsSource} {WEDDING_TESTIMONIALS_SOURCE}.
              {t.originalLanguage && (
                <>
                  <br />
                  {t.originalLanguage}
                </>
              )}
            </p>
          </div>
          <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:mt-14 xl:grid-cols-3 xl:gap-6">
            {testimonials.map((review) => (
              <li key={review.id} className="border border-ivory/[0.08] bg-raised">
                <figure lang={review.lang} className="flex h-full flex-col p-6 lg:p-8">
                  <blockquote className="flex-1">
                    <p className="display text-2xl text-champagne">
                      {review.lang === "fr" ? `« ${review.title} »` : `“${review.title}”`}
                    </p>
                    <p className="mt-4 leading-relaxed text-ivory/80">{review.quote}</p>
                  </blockquote>
                  <figcaption className="mt-6 text-sm text-ivory/60">
                    <span className="text-ivory">{review.author}</span> · {t.weddingOn}{" "}
                    <time dateTime={review.date}>{formatDate.format(new Date(`${review.date}T00:00:00Z`))}</time> ·{" "}
                    {WEDDING_TESTIMONIALS_SOURCE}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ContactSection locale={locale} dict={dict} title={t.ctaTitle} text={t.ctaText} defaultEventType="wedding" />

      <div className="border-t border-ivory/[0.08] px-5 py-8 sm:px-8 lg:px-12">
        <a href={pathFor("home", locale)} className="label group mx-auto flex min-h-11 max-w-[1680px] items-center gap-2.5 text-ivory/75 hover:text-ivory">
          <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            width="16"
            height="16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="transition-transform duration-200 ease-[var(--ease-out)] group-hover:-translate-x-0.5"
          >
            <path d="M13 8H3M7 4 3 8l4 4" />
          </svg>
          {t.back}
        </a>
      </div>

      <JsonLd data={weddingsJsonLd(locale, dict)} />
    </>
  );
}
