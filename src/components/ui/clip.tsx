"use client";

import { useImperativeHandle, useRef, type Ref } from "react";

import type { ClipMedia } from "@/content/media";

import { PlayIcon } from "./icons";

export type ClipDialogHandle = { open: () => void };

type DialogProps = {
  ref: Ref<ClipDialogHandle>;
  clip: ClipMedia;
  /** Nom accessible de la fenêtre (ce que montre la vidéo). */
  label: string;
  closeLabel: string;
};

/**
 * Fenêtre vidéo : un extrait à regarder AVEC le son, uniquement parce que le
 * visiteur vient de le demander (le bouton le dit). Rien n'est téléchargé
 * avant l'ouverture ; la lecture s'arrête à la fermeture.
 * `open()` est appelé directement dans le gestionnaire de clic : la lecture
 * sonore est ainsi autorisée par tous les navigateurs (Safari compris).
 */
export function ClipDialog({ ref, clip, label, closeLabel }: DialogProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  useImperativeHandle(ref, () => ({
    open() {
      const d = dialog.current;
      const v = video.current;
      if (!d || !v || d.open) return;
      // Affiche et vidéo ne sont demandées qu'à l'ouverture.
      if (!v.getAttribute("src")) {
        v.poster = clip.poster;
        v.src = window.matchMedia("(max-width: 767px)").matches ? clip.mobileSrc : clip.src;
      }
      v.muted = false;
      d.showModal();
      // Si le navigateur refuse la lecture, les commandes restent affichées.
      v.play().catch(() => {});
    },
  }));

  return (
    <dialog
      ref={dialog}
      aria-label={label}
      onClose={() => video.current?.pause()}
      onClick={(e) => e.target === dialog.current && dialog.current?.close()}
      className="clip m-0 h-full max-h-none w-full max-w-none bg-transparent p-0 text-ivory"
    >
      <div className="pointer-events-none flex h-full flex-col items-center justify-center gap-4 px-4 py-4 sm:py-6">
        <div className="pointer-events-auto flex w-full max-w-5xl justify-end">
          <button
            type="button"
            autoFocus
            onClick={() => dialog.current?.close()}
            className="label pressable inline-flex h-11 items-center gap-2 bg-ivory px-4 text-noir hover:bg-champagne"
          >
            {closeLabel}
            <svg aria-hidden="true" viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
              <path d="M4 4l8 8M12 4l-8 8" />
            </svg>
          </button>
        </div>
        <video
          ref={video}
          width={clip.width}
          height={clip.height}
          controls
          playsInline
          preload="none"
          className="pointer-events-auto min-h-0 w-auto max-w-full flex-1 bg-black object-contain"
        />
      </div>
    </dialog>
  );
}

type CardProps = {
  clip: ClipMedia;
  /** Libellé du bouton : dit que la vidéo se regarde avec le son. */
  watchLabel: string;
  closeLabel: string;
  secondsLabel: string;
  alt: string;
  className?: string;
};

/** Durée affichée sur le bouton : « 30 s », « 47 s ». */
export const clipDuration = (clip: ClipMedia, secondsLabel: string) => `${clip.duration} ${secondsLabel}`;

/** Carte vidéo : l'affiche, et un bouton qui ouvre l'extrait avec le son. */
export function ClipCard({ clip, watchLabel, closeLabel, secondsLabel, alt, className = "" }: CardProps) {
  const dialog = useRef<ClipDialogHandle>(null);

  return (
    <div className={`@container ${className}`}>
      <button
        type="button"
        onClick={() => dialog.current?.open()}
        className="group relative block w-full overflow-hidden bg-raised text-left"
        style={{ aspectRatio: `${clip.width} / ${clip.height}` }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- affiche de la vidéo (fichier de public/media) */}
        <img
          src={clip.poster}
          alt={alt}
          width={clip.width}
          height={clip.height}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-[var(--ease-out)] group-hover:scale-[1.03]"
        />
        <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-noir/85 to-transparent" />
        <span className="absolute inset-x-0 bottom-0 flex items-end gap-3 p-4">
          <span
            aria-hidden="true"
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-ivory text-noir transition-colors duration-150 group-hover:bg-champagne"
          >
            <PlayIcon />
          </span>
          {/* Carte étroite : seule la durée reste affichée, le libellé reste lu par les lecteurs d'écran. */}
          <span className="label min-w-0 text-ivory">
            <span className="sr-only @[13rem]:not-sr-only">{watchLabel}</span>
            <span className="block font-normal text-ivory/80 @[13rem]:text-ivory/70">{clipDuration(clip, secondsLabel)}</span>
          </span>
        </span>
      </button>
      <ClipDialog ref={dialog} clip={clip} label={alt} closeLabel={closeLabel} />
    </div>
  );
}
