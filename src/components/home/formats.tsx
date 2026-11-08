"use client";

import Image from "next/image";
import { useRef, useState } from "react";

import { Arrow } from "@/components/ui/button-link";
import { MediaTag } from "@/components/ui/media-tag";
import { PrefillLink } from "@/components/ui/prefill-link";
import { formatMedia } from "@/content/media";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { gsap, useGSAP } from "@/lib/gsap";

type Props = { locale: Locale; formats: Dictionary["formats"]; tags: Dictionary["mediaTag"] };

/**
 * FORMATS — trois lignes, chacune un lien vers le formulaire (format
 * prérempli). Sur ordinateur, la photo du format survolé suit le pointeur ;
 * sur mobile et tablette, elle est affichée dans la liste.
 */
export function Formats({ locale, formats, tags }: Props) {
  const root = useRef<HTMLElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const move = useRef<{ x: (v: number) => void; y: (v: number) => void } | null>(null);

  useGSAP(
    () => {
      if (!previewRef.current) return;
      move.current = {
        x: gsap.quickTo(previewRef.current, "x", { duration: 0.45, ease: "power3.out" }),
        y: gsap.quickTo(previewRef.current, "y", { duration: 0.45, ease: "power3.out" }),
      };
    },
    { scope: root },
  );

  useGSAP(
    () => {
      if (!previewRef.current) return;
      gsap.to(previewRef.current, {
        autoAlpha: active === null ? 0 : 1,
        scale: active === null ? 0.96 : 1,
        duration: 0.24,
        ease: "power3.out",
      });
    },
    { dependencies: [active], scope: root },
  );

  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse" || !root.current) return;
    const rect = root.current.getBoundingClientRect();
    move.current?.x(e.clientX - rect.left);
    move.current?.y(e.clientY - rect.top);
  };

  return (
    <section
      ref={root}
      id="formats"
      aria-labelledby="formats-title"
      onPointerMove={onPointerMove}
      className="relative border-t border-ivory/[0.08] bg-noir"
    >
      {/* Ancien lien rolladj.com/#services */}
      <span id="services" aria-hidden="true" />
      <div className="mx-auto max-w-[1680px] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
        <h2 id="formats-title" className="display text-[2.75rem] sm:text-5xl lg:text-[clamp(2.75rem,4vw,4.25rem)]">
          {formats.title}
        </h2>

        <ul className="mt-14 border-b border-ivory/[0.08] lg:mt-20" onPointerLeave={() => setActive(null)}>
          {formats.items.map((item, i) => {
            const media = formatMedia[item.id];
            // Le laiton marque la trompette, et seulement elle.
            const brass = item.id === "dj-trumpet";
            return (
              <li key={item.id} className="group border-t border-ivory/[0.08]" onPointerEnter={() => setActive(i)}>
                <PrefillLink
                  href="#contact"
                  format={item.name}
                  onFocus={() => setActive(i)}
                  onBlur={() => setActive(null)}
                  className="grid gap-4 py-8 lg:grid-cols-12 lg:items-center lg:gap-8 lg:py-10"
                >
                  <span
                    className={`display text-[2.5rem] transition-[color,transform] duration-200 ease-[var(--ease-out)] group-hover:translate-x-1 sm:text-5xl lg:col-span-6 lg:text-[clamp(2.75rem,3.8vw,4rem)] ${
                      brass ? "text-champagne" : "group-hover:text-ivory"
                    }`}
                  >
                    {item.name}
                  </span>
                  <span className="flex flex-col gap-4 lg:col-span-5 lg:col-start-8">
                    <span className="max-w-md text-lg leading-relaxed text-ivory/75">{item.text}</span>
                    <span className="label inline-flex items-center gap-2.5 text-ivory/90">
                      {formats.cta} <Arrow />
                    </span>
                  </span>
                </PrefillLink>
                {/* Visuel mobile / tablette */}
                <div className="relative mb-8 aspect-[4/5] overflow-hidden bg-raised sm:aspect-[16/10] lg:hidden">
                  <Image src={media.image} alt={media.alt[locale]} fill sizes="100vw" className="object-cover" style={{ objectPosition: media.focus }} />
                  <MediaTag status={media.status} labels={tags} note={media.note} className="absolute left-3 top-3" />
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Visuel qui suit le pointeur (ordinateur) */}
      <div
        ref={previewRef}
        aria-hidden="true"
        className="pointer-events-none invisible absolute left-0 top-0 z-10 hidden h-[26vw] max-h-[440px] w-[21vw] max-w-[352px] -translate-x-1/2 -translate-y-1/2 overflow-hidden opacity-0 lg:block"
      >
        {formats.items.map((item, i) => {
          const media = formatMedia[item.id];
          return (
            <div
              key={item.id}
              className={`absolute inset-0 transition-opacity duration-200 ${active === i ? "opacity-100" : "opacity-0"}`}
            >
              <Image src={media.image} alt="" fill sizes="22vw" className="object-cover" style={{ objectPosition: media.focus }} />
            </div>
          );
        })}
      </div>
    </section>
  );
}
