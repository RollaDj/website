"use client";

import Image from "next/image";
import { useEffect, useRef, useSyncExternalStore } from "react";

import { ClipDialog, clipDuration, type ClipDialogHandle } from "@/components/ui/clip";
import { PlayIcon } from "@/components/ui/icons";
import { liveReel, liveSequence as media } from "@/content/media";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

type Props = {
  locale: Locale;
  copy: Dictionary["live"];
  clip: Dictionary["clip"];
};

/** Mêmes conditions que la variante CSS `seq` (globals.css). */
const SEQ_QUERY = "(min-width: 1024px) and (min-aspect-ratio: 5/4)";
/** Part du défilement avant la séquence (le titre) et après (dernière image tenue). */
const INTRO = 0.08;
const OUTRO = 0.06;

const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));

/** Vrai quand la séquence pilotée par le défilement est affichée. */
function useSequenceMode() {
  return useSyncExternalStore(
    (onChange) => {
      const list = window.matchMedia(SEQ_QUERY);
      list.addEventListener("change", onChange);
      return () => list.removeEventListener("change", onChange);
    },
    () => document.documentElement.classList.contains("seq") && window.matchMedia(SEQ_QUERY).matches,
    () => false,
  );
}

/**
 * 2 · LE LIVE — la trompette en gros plan, ROLLA derrière les platines, la salle.
 *
 * Un seul balisage, trois présentations :
 *  - ordinateur (variante `seq`) : la section reste à l'écran pendant trois
 *    hauteurs d'écran et le défilement du visiteur fait avancer la vidéo image
 *    par image. Défilement natif : on avance, on recule, on passe à son rythme ;
 *  - téléphone et tablette : une image de couverture, puis le même montage,
 *    léger, en boucle muette quand il est à l'écran ;
 *  - animations réduites ou économie de données : image fixe et les trois
 *    temps illustrés, sans aucune vidéo.
 * Le texte ne dépend jamais du chargement de la vidéo. Le son ne démarre que
 * si le visiteur lance l'extrait (bouton sur le cadre).
 */
export function Live({ locale, copy, clip }: Props) {
  const root = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const dialog = useRef<ClipDialogHandle>(null);
  const sequence = useSequenceMode();

  useEffect(() => {
    if (!root.current || !video.current) return;
    return sequence ? scrub(root.current, video.current) : loop(video.current);
  }, [sequence]);

  return (
    <section ref={root} id="live" aria-labelledby="live-title" className="relative border-t border-ivory/[0.08] bg-noir seq:h-[400svh]">
      {/* Ancre de l'ancien site (#gallery). */}
      <span id="gallery" aria-hidden="true" className="absolute top-0" />

      <div className="seq:sticky seq:top-0 seq:h-svh seq:overflow-hidden">
        <div className="mx-auto grid max-w-[1680px] gap-x-12 gap-y-10 px-5 py-24 sm:px-8 md:grid-cols-12 md:grid-rows-[auto_1fr] lg:px-12 lg:py-32 seq:h-full seq:grid-rows-[1fr_auto] seq:gap-y-0 seq:py-0">
          {/* Titre (et, dans la séquence, écran d'ouverture) */}
          <div
            data-live-title
            data-active="true"
            className="md:col-span-6 md:col-start-1 md:row-start-1 seq:self-center seq:opacity-0 seq:transition-[opacity,translate] seq:duration-500 seq:ease-[var(--ease-out)] seq:-translate-y-6 seq:data-[active=true]:translate-y-0 seq:data-[active=true]:opacity-100"
          >
            <h2 id="live-title" className="display text-[2.75rem] sm:text-5xl lg:text-[clamp(2.75rem,4vw,4.25rem)] seq:text-[clamp(3.5rem,6.2vw,7.5rem)]">
              {copy.title}
            </h2>
            <p aria-hidden="true" className="label mt-10 hidden items-center gap-2.5 text-ivory/60 seq:flex">
              {copy.hint}
              <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M8 3v10M4 9l4 4 4-4" />
              </svg>
            </p>
          </div>

          {/* Cadre vidéo (proportions d'origine : 9:16) */}
          <div className="md:col-span-5 md:col-start-8 md:row-span-2 md:row-start-1 seq:flex seq:flex-col seq:items-end seq:justify-center">
            <div className="relative mx-auto aspect-[9/16] w-full max-w-[26rem] overflow-hidden bg-raised md:mr-0 seq:mx-0 seq:h-[calc(100svh-9.5rem)] seq:w-auto seq:max-w-none">
              {/* Image de couverture (téléphone, tablette, animations réduites) */}
              <Image
                src={liveReel.poster}
                alt={liveReel.alt[locale]}
                width={liveReel.width}
                height={liveReel.height}
                sizes="(min-width: 768px) 26rem, 100vw"
                className="absolute inset-0 h-full w-full object-cover seq:hidden"
              />
              {/* Première image de la séquence (ordinateur) */}
              <Image
                src={media.poster}
                alt={media.alt[locale]}
                width={media.width}
                height={media.height}
                sizes="(min-width: 1024px) 50svh, 1px"
                className="absolute inset-0 hidden h-full w-full object-cover seq:block"
              />
              <video
                ref={video}
                muted
                playsInline
                preload="none"
                disablePictureInPicture
                aria-hidden="true"
                tabIndex={-1}
                className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-500 data-[ready=true]:opacity-100"
              />
              <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-noir/85 to-transparent" />
              <button
                type="button"
                onClick={() => dialog.current?.open()}
                className="group absolute inset-x-0 bottom-0 flex items-center gap-3.5 p-4 text-left sm:p-5"
              >
                <span
                  aria-hidden="true"
                  className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-ivory text-noir transition-[background-color,scale] duration-150 ease-[var(--ease-out)] group-hover:bg-champagne group-active:scale-95"
                >
                  <PlayIcon />
                </span>
                <span className="label text-ivory">
                  {copy.watch}
                  <span className="block font-normal text-ivory/70">{clipDuration(liveReel, clip.seconds)}</span>
                </span>
              </button>
            </div>
            <p className="mx-auto mt-3 max-w-[26rem] text-sm text-ivory/55 md:mr-0 seq:mx-0 seq:max-w-none">{copy.soundNote}</p>
          </div>

          {/* Les trois temps */}
          <ol className="border-b border-ivory/[0.08] md:col-span-6 md:col-start-1 md:row-start-2 md:self-start seq:row-start-1 seq:grid seq:self-center seq:border-0">
            {copy.chapters.map((chapter, i) => (
              <li
                key={chapter.word}
                data-live-chapter
                className="flex items-center gap-5 border-t border-ivory/[0.08] py-5 seq:block seq:border-0 seq:py-0 seq:opacity-0 seq:transition-[opacity,translate] seq:duration-500 seq:ease-[var(--ease-out)] seq:translate-y-6 seq:[grid-area:1/1] seq:data-[active=true]:translate-y-0 seq:data-[active=true]:opacity-100"
              >
                <Image
                  src={media.stills[i]}
                  alt=""
                  width={media.width}
                  height={media.height}
                  sizes="72px"
                  className="h-32 w-[4.5rem] shrink-0 object-cover seq:hidden"
                />
                <div>
                  <h3
                    className={`display text-3xl sm:text-4xl seq:text-[clamp(4rem,7.6vw,9rem)] seq:leading-[0.98] ${i === 0 ? "text-champagne" : ""}`}
                  >
                    {chapter.word}
                  </h3>
                  <p className="mt-2 max-w-md leading-relaxed text-ivory/75 seq:mt-7 seq:text-lg">{chapter.text}</p>
                </div>
              </li>
            ))}
          </ol>

          {/* Progression des trois temps (séquence) */}
          <ol aria-hidden="true" className="hidden grid-cols-3 gap-6 pb-10 seq:col-span-6 seq:col-start-1 seq:row-start-2 seq:grid">
            {copy.chapters.map((chapter) => (
              <li key={chapter.word}>
                <span className="block h-px bg-ivory/15">
                  <span data-live-bar className="block h-full origin-left scale-x-0 bg-champagne" />
                </span>
                <span className="mt-2.5 block truncate text-sm text-ivory/55">{chapter.word}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <ClipDialog ref={dialog} clip={liveReel} label={liveReel.alt[locale]} closeLabel={clip.close} />
    </section>
  );
}

/**
 * Séquence (ordinateur) : la position de défilement dans la section donne
 * l'image affichée et le temps en cours. Aucune bibliothèque : un écouteur de
 * défilement passif et une interpolation par image, arrêtée dès que la cible
 * est atteinte. La vidéo n'est téléchargée que lorsque la section entre à l'écran.
 */
function scrub(section: HTMLElement, video: HTMLVideoElement) {
  const title = section.querySelector<HTMLElement>("[data-live-title]");
  const chapters = [...section.querySelectorAll<HTMLElement>("[data-live-chapter]")];
  const bars = [...section.querySelectorAll<HTMLElement>("[data-live-bar]")];
  const controller = new AbortController();
  let objectUrl: string | null = null;
  let pendingSeek: number | null = null;
  let target = 0;
  let current = -1;
  let frame = 0;
  let step = -2;

  const seek = (time: number) => {
    if (video.readyState < 1) return;
    if (video.seeking) pendingSeek = time;
    else if (Math.abs(video.currentTime - time) > 0.01) video.currentTime = time;
  };
  const onSeeked = () => {
    if (pendingSeek === null) return;
    const time = pendingSeek;
    pendingSeek = null;
    seek(time);
  };

  const render = (progress: number) => {
    const inSequence = progress >= INTRO;
    const v = clamp((progress - INTRO) / (1 - INTRO - OUTRO));
    const next = inSequence ? media.cues.findIndex(([, end], i) => v < end || i === media.cues.length - 1) : -1;
    if (next !== step) {
      step = next;
      if (title) title.dataset.active = String(step === -1);
      chapters.forEach((el, i) => (el.dataset.active = String(i === step)));
    }
    bars.forEach((bar, i) => {
      const [start, end] = media.cues[i];
      bar.style.transform = `scaleX(${inSequence ? clamp((v - start) / (end - start)) : 0})`;
    });
    seek(v * Math.max(0, (video.duration || media.duration) - 0.04));
  };

  const tick = () => {
    frame = 0;
    current = current < 0 ? target : current + (target - current) * 0.22;
    if (Math.abs(target - current) < 0.0004) current = target;
    render(current);
    if (current !== target) frame = requestAnimationFrame(tick);
  };
  const onScroll = () => {
    const rect = section.getBoundingClientRect();
    const span = rect.height - window.innerHeight;
    target = span > 0 ? clamp(-rect.top / span) : 0;
    if (!frame) frame = requestAnimationFrame(tick);
  };

  const onReady = () => {
    // Safari : une lecture initiale débloque l'affichage lors des positionnements.
    video
      .play()
      .then(() => video.pause())
      .catch(() => {})
      .finally(() => {
        video.dataset.ready = "true";
        render(current < 0 ? target : current);
      });
  };
  video.addEventListener("seeked", onSeeked);
  video.addEventListener("loadeddata", onReady, { once: true });

  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      // Téléchargée en entier : chaque positionnement est alors immédiat.
      fetch(media.video, { signal: controller.signal })
        .then((response) => (response.ok ? response.blob() : Promise.reject(new Error(String(response.status)))))
        .then((blob) => {
          objectUrl = URL.createObjectURL(blob);
          video.src = objectUrl;
          video.load();
        })
        .catch(() => {
          if (controller.signal.aborted) return;
          video.src = media.video; // Repli : lecture progressive.
          video.load();
        });
    },
    // La section suit immédiatement le premier écran et touche donc le bas
    // de la fenêtre dès le chargement : on attend qu'elle y entre vraiment,
    // c'est-à-dire que le visiteur commence à défiler.
    { rootMargin: "0px 0px -24px 0px" },
  );
  observer.observe(section);

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();

  return () => {
    controller.abort();
    observer.disconnect();
    cancelAnimationFrame(frame);
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("resize", onScroll);
    video.removeEventListener("seeked", onSeeked);
    video.removeEventListener("loadeddata", onReady);
    if (title) title.dataset.active = "true";
    chapters.forEach((el) => delete el.dataset.active);
    bars.forEach((bar) => (bar.style.transform = ""));
    resetVideo(video);
    if (objectUrl) URL.revokeObjectURL(objectUrl);
  };
}

/**
 * Téléphone et tablette : le montage léger, en boucle muette, chargé et lu
 * seulement quand le cadre est à l'écran. Rien si les animations sont
 * réduites ou si l'économie de données est activée : l'image de couverture reste.
 */
function loop(video: HTMLVideoElement) {
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || connection?.saveData) return;

  const onReady = () => {
    video.dataset.ready = "true";
  };
  video.addEventListener("loadeddata", onReady);
  video.loop = true;

  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) {
        video.pause();
        return;
      }
      if (!video.getAttribute("src")) video.src = media.montage;
      video.play().catch(() => {});
    },
    { threshold: 0.25 },
  );
  observer.observe(video);

  return () => {
    observer.disconnect();
    video.removeEventListener("loadeddata", onReady);
    video.loop = false;
    resetVideo(video);
  };
}

function resetVideo(video: HTMLVideoElement) {
  video.pause();
  delete video.dataset.ready;
  video.removeAttribute("src");
  video.load();
}
