"use client";

import { useEffect, useRef, useState } from "react";

import { MediaTag } from "@/components/ui/media-tag";
import { performances, SHOW_MEDIA_TAGS, type Performance } from "@/content/media";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

type Props = { locale: Locale; copy: Dictionary["performances"]; tags: Dictionary["mediaTag"] };

/**
 * VIDÉOS — grille vidéo.
 * Aperçu muet au survol ; un clic ouvre la vidéo en grand, toujours muette :
 * le son ne s'active que sur action volontaire du visiteur.
 * Les emplacements réservés (entrées sans vidéo) ne s'affichent qu'en mode
 * préparation (SHOW_MEDIA_TAGS) : le site en ligne ne montre que de vraies vidéos.
 */

/** Icône lecture (tracée). */
function PlayIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" width="14" height="14" fill="currentColor">
      <path d="M5 3.2v9.6a.5.5 0 0 0 .77.42l7.4-4.8a.5.5 0 0 0 0-.84l-7.4-4.8A.5.5 0 0 0 5 3.2Z" />
    </svg>
  );
}
export function Performances({ locale, copy, tags }: Props) {
  const [current, setCurrent] = useState<Performance | null>(null);
  const items = performances.filter((item) => item.video || SHOW_MEDIA_TAGS);

  return (
    <section id="performances" aria-labelledby="performances-title" className="relative border-t border-ivory/[0.08] bg-noir">
      <div className="mx-auto max-w-[1680px] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 id="performances-title" className="display text-[2.75rem] sm:text-5xl lg:col-span-7 lg:text-[clamp(2.75rem,4vw,4.25rem)]">
            {copy.title}
          </h2>
          <p className="max-w-md text-lg leading-relaxed text-ivory/75 lg:col-span-5 lg:col-start-8 lg:justify-self-end">{copy.intro}</p>
        </div>

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-6">
          {items.map((item) => (
            <li key={item.id}>
              {item.video ? (
                <VideoTile item={item} locale={locale} copy={copy} tags={tags} onOpen={() => setCurrent(item)} />
              ) : (
                <PlaceholderTile item={item} locale={locale} copy={copy} />
              )}
            </li>
          ))}
        </ul>
      </div>

      <Lightbox item={current} locale={locale} copy={copy} onClose={() => setCurrent(null)} />
    </section>
  );
}

function VideoTile({
  item,
  locale,
  copy,
  tags,
  onOpen,
}: {
  item: Performance;
  locale: Locale;
  copy: Props["copy"];
  tags: Props["tags"];
  onOpen: () => void;
}) {
  const preview = useRef<HTMLVideoElement>(null);
  const video = item.video!;

  const play = () => {
    const v = preview.current;
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!v.src) v.src = video.src;
    v.play().catch(() => {});
  };
  const stop = () => preview.current?.pause();

  return (
    <div className="relative">
      <button
        type="button"
        onClick={onOpen}
        onPointerEnter={play}
        onPointerLeave={stop}
        onFocus={play}
        onBlur={stop}
        className="group relative block aspect-[4/5] w-full overflow-hidden bg-raised text-left transition-transform duration-200 ease-[var(--ease-out)] hover:-translate-y-0.5 active:scale-[0.99]"
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- image d'aperçu de la vidéo */}
        <img
          src={video.poster}
          alt=""
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-[var(--ease-out)] group-hover:scale-[1.03]"
        />
        <video
          ref={preview}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          tabIndex={-1}
          className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-200 group-hover:opacity-100"
        />
        <span className="absolute inset-0 bg-gradient-to-t from-noir/90 via-noir/10 to-transparent" />
        <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 lg:p-6">
          <span>
            <span className="label block text-ivory/65">{item.category[locale]}</span>
            <span className="display mt-1.5 block text-2xl lg:text-3xl">{item.title[locale]}</span>
          </span>
          <span
            aria-hidden="true"
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-ivory/90 text-noir transition-colors duration-150 group-hover:bg-champagne"
          >
            <PlayIcon />
          </span>
        </span>
        <span className="sr-only">
          {copy.play} — {item.category[locale]}, {item.title[locale]}
        </span>
      </button>
      <MediaTag status={video.status} labels={tags} note={video.note} className="absolute left-3 top-3" />
    </div>
  );
}

function PlaceholderTile({ item, locale, copy }: { item: Performance; locale: Locale; copy: Props["copy"] }) {
  return (
    <div className="relative flex aspect-[4/5] flex-col justify-between border border-dashed border-champagne/40 bg-raised p-5 lg:p-6">
      <span className="text-sm text-champagne">{copy.upcoming}</span>
      <span>
        <span className="label block text-ivory/55">{item.category[locale]}</span>
        <span className="display mt-1.5 block text-2xl text-ivory/55">{item.title[locale]}</span>
      </span>
    </div>
  );
}

function Lightbox({
  item,
  locale,
  copy,
  onClose,
}: {
  item: Performance | null;
  locale: Locale;
  copy: Props["copy"];
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (item && !d.open) {
      d.showModal();
      video.current?.play().catch(() => {});
    }
    if (!item && d.open) d.close();
  }, [item]);

  const close = () => {
    video.current?.pause();
    setMuted(true);
    onClose();
  };

  const toggleSound = () => {
    const v = video.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
    if (!v.muted) v.play().catch(() => {});
  };

  return (
    <dialog
      ref={dialog}
      onClose={close}
      onClick={(e) => e.target === dialog.current && dialog.current?.close()}
      aria-label={item ? `${item.category[locale]} — ${item.title[locale]}` : undefined}
      className="m-0 h-full max-h-none w-full max-w-none bg-noir/95 p-0 text-ivory backdrop:bg-noir/80"
    >
      {item?.video && (
        <div className="flex h-full flex-col items-center justify-center gap-6 px-4 py-6">
          <div className="flex w-full max-w-5xl items-center justify-between gap-4">
            <p>
              <span className="label block text-ivory/60">{item.category[locale]}</span>
              <span className="display mt-1 block text-2xl">{item.title[locale]}</span>
            </p>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={toggleSound}
                aria-pressed={!muted}
                className="label pressable inline-flex h-11 items-center border border-ivory/25 px-4 hover:border-ivory/60"
              >
                {muted ? copy.soundOn : copy.soundOff}
              </button>
              <button
                type="button"
                autoFocus
                onClick={() => dialog.current?.close()}
                className="label pressable inline-flex h-11 items-center gap-2 bg-ivory px-4 text-noir hover:bg-champagne"
              >
                {copy.close}
                <svg aria-hidden="true" viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                  <path d="M4 4l8 8M12 4l-8 8" />
                </svg>
              </button>
            </div>
          </div>
          <video
            ref={video}
            key={item.id}
            src={item.video.src}
            poster={item.video.poster}
            muted={muted}
            playsInline
            controls
            loop
            className={`min-h-0 flex-1 bg-black object-contain ${
              item.orientation === "landscape" ? "w-full max-w-5xl" : "max-h-full w-auto"
            }`}
          />
        </div>
      )}
    </dialog>
  );
}
