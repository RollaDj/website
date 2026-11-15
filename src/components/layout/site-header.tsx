"use client";

import { useEffect, useState, type CSSProperties } from "react";

import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { pathFor, type PageKey } from "@/i18n/routes";

import { LanguageSwitcher } from "./language-switcher";

type Props = {
  locale: Locale;
  page: PageKey;
  alternates: Record<Locale, string>;
  nav: Dictionary["nav"];
  a11y: Dictionary["a11y"];
};

export function SiteHeader({ locale, page, alternates, nav, a11y }: Props) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  // Liens d'ancre : relatifs sur l'accueil, absolus depuis les autres pages.
  const href = (id: string) => (page === "home" ? `#${id}` : pathFor("home", locale, id));
  const links = [
    { href: href("live"), label: nav.live },
    { href: href("events"), label: nav.events },
    { href: href("story"), label: nav.story },
    { href: pathFor("weddings", locale), label: nav.weddings, current: page === "weddings" },
  ];

  // Fond au défilement ; masquée en descendant, réapparaît en remontant
  // (et dès qu'un de ses liens reçoit le focus clavier).
  useEffect(() => {
    let last = window.scrollY;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 40);
        const delta = y - last;
        if (Math.abs(delta) > 6) {
          setHidden(delta > 0 && y > 160);
          last = y;
        }
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  // Menu plein écran : défilement suspendu, fermeture par Échap.
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-transform duration-300 ease-[var(--ease-out)] focus-within:translate-y-0 ${
          hidden && !open ? "-translate-y-full" : "translate-y-0"
        }`}
      >
        <div
          aria-hidden="true"
          className={`absolute inset-0 border-b border-ivory/[0.08] bg-noir transition-opacity duration-300 ${
            scrolled ? "opacity-100" : "opacity-0"
          }`}
        />
        <div className="relative mx-auto flex h-16 max-w-[1680px] items-center justify-between gap-6 px-5 sm:px-8 lg:h-[72px] lg:px-12">
          <a
            href={page === "home" ? "#top" : pathFor("home", locale)}
            aria-label={a11y.home}
            className="inline-flex min-h-11 items-center font-serif text-xl tracking-[0.28em] text-ivory transition-colors duration-150 hover:text-champagne"
          >
            ROLLA
          </a>

          <nav aria-label={a11y.mainNav} className="hidden lg:block">
            <ul className="flex items-center gap-8">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    aria-current={link.current ? "page" : undefined}
                    className="label link-underline py-1 text-ivory/70 transition-colors duration-150 hover:text-ivory aria-[current=page]:text-ivory"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-5 sm:gap-6">
            <LanguageSwitcher locale={locale} alternates={alternates} label={a11y.languageSwitch} />
            <a
              href={href("contact")}
              className="label pressable hidden h-10 items-center border border-ivory/25 px-4 text-ivory hover:border-ivory/60 md:inline-flex"
            >
              {nav.cta}
            </a>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="site-menu"
              className="label pressable flex h-11 items-center gap-3 text-ivory lg:hidden"
            >
              {a11y.openMenu}
              <span aria-hidden="true" className="flex w-5 flex-col gap-[5px]">
                <span className="h-px w-full bg-ivory" />
                <span className="h-px w-full bg-ivory" />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/*
        Menu plein écran. Hors de l'en-tête : celui-ci est déplacé par une
        transformation (masqué au défilement), ce qui en ferait le repère des
        éléments en position fixe qu'il contient.
      */}
      {open && (
        <div
          id="site-menu"
          role="dialog"
          aria-modal="true"
          aria-label={a11y.mainNav}
          className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-noir px-5 sm:px-8 lg:hidden"
        >
          <div className="flex h-16 items-center justify-between">
            <span className="font-serif text-xl tracking-[0.28em]">ROLLA</span>
            <button
              type="button"
              autoFocus
              onClick={() => setOpen(false)}
              className="label pressable flex h-11 items-center text-ivory/70 hover:text-ivory"
            >
              {a11y.closeMenu}
            </button>
          </div>
          <nav aria-label={a11y.mainNav} className="flex flex-1 flex-col justify-center">
            <ul className="space-y-1">
              {[...links, { href: href("contact"), label: nav.contact }].map((link, i) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    style={{ "--i": i } as CSSProperties}
                    className="menu-item display block py-2 text-4xl text-ivory transition-colors duration-150 hover:text-champagne sm:text-5xl"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center justify-between border-t border-ivory/[0.08] py-5">
            <LanguageSwitcher locale={locale} alternates={alternates} label={a11y.languageSwitch} />
            <a
              href={href("contact")}
              onClick={() => setOpen(false)}
              className="label pressable inline-flex h-12 items-center bg-ivory px-5 text-noir"
            >
              {nav.cta}
            </a>
          </div>
        </div>
      )}
    </>
  );
}
