import { EmailLink } from "@/components/ui/email-link";
import { LogoDjRolla } from "@/components/ui/logo-dj-rolla";
import { SocialLinks } from "@/components/ui/social-links";
import { SITE } from "@/content/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { pathFor, type PageKey } from "@/i18n/routes";

import { LanguageSwitcher } from "./language-switcher";

type Props = {
  locale: Locale;
  page: PageKey;
  alternates: Record<Locale, string>;
  dict: Dictionary;
  year: number;
};

export function SiteFooter({ locale, page, alternates, dict, year }: Props) {
  const href = (id: string) => (page === "home" ? `#${id}` : pathFor("home", locale, id));
  const links = [
    { id: "experience", label: dict.nav.experience },
    { id: "artist", label: dict.nav.artist },
    { id: "formats", label: dict.nav.formats },
    { id: "performances", label: dict.nav.performances },
    { id: "bookings", label: dict.nav.bookings },
    { id: "contact", label: dict.nav.contact },
  ];

  return (
    <footer className="border-t border-ivory/[0.08] bg-noir px-5 pt-20 sm:px-8 lg:px-12 lg:pt-24">
      <div className="mx-auto grid max-w-[1680px] gap-12 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <LogoDjRolla className="block h-auto w-32 text-ivory" />
          <p className="mt-8 text-ivory">{dict.footer.tagline}</p>
          <p className="mt-1 text-ivory/60">{dict.footer.basedIn}</p>
        </div>
        <nav aria-label={dict.footer.navigation} className="lg:col-span-3 lg:col-start-6">
          <h2 className="label mb-4 text-ivory/50">{dict.footer.navigation}</h2>
          <ul>
            {links.map((link) => (
              <li key={link.id}>
                <a href={href(link.id)} className="inline-flex min-h-11 items-center text-ivory/80 transition-colors duration-150 hover:text-ivory">
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={pathFor("weddings", locale)}
                className="inline-flex min-h-11 items-center text-ivory/80 transition-colors duration-150 hover:text-ivory"
              >
                {dict.bookings.weddings.label}
              </a>
            </li>
          </ul>
        </nav>
        <div className="lg:col-span-4 lg:col-start-9">
          <h2 className="label mb-4 text-ivory/50">{dict.footer.contact}</h2>
          <EmailLink user={SITE.email.user} domain={SITE.email.domain} className="inline-flex min-h-11 items-center text-ivory/80 hover:text-ivory" />
          <h2 className="label mb-3 mt-10 text-ivory/50">{dict.footer.follow}</h2>
          <SocialLinks newTabLabel={dict.a11y.newTab} />
        </div>
      </div>

      <div className="mx-auto mt-20 flex max-w-[1680px] flex-col gap-4 border-t border-ivory/[0.08] py-6 text-sm text-ivory/55 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {year} {SITE.name}. {dict.footer.rights}
        </p>
        <div className="flex flex-wrap items-center gap-x-8 gap-y-2">
          <a href={pathFor("legal", locale)} className="link-underline inline-flex min-h-11 items-center hover:text-ivory">
            {dict.footer.legal}
          </a>
          <LanguageSwitcher locale={locale} alternates={alternates} label={dict.a11y.languageSwitch} />
          <a href={page === "home" ? "#top" : "#main"} className="link-underline inline-flex min-h-11 items-center hover:text-ivory">
            {dict.footer.backToTop}
          </a>
        </div>
      </div>
    </footer>
  );
}
