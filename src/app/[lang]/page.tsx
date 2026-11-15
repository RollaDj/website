import type { Metadata } from "next";

import { ContactSection } from "@/components/contact/contact-section";
import { Events } from "@/components/home/events";
import { Hero } from "@/components/home/hero";
import { Live } from "@/components/home/live";
import { Story } from "@/components/home/story";
import { PageShell } from "@/components/layout/page-shell";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { artistJsonLd, buildMetadata, JsonLd } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return buildMetadata(locale, "home", await getDictionary(locale));
}

/** Accueil, en cinq temps : intro, le live, les événements, le parcours, le contact. */
export default async function HomePage() {
  const locale = await getLocale();
  const dict = await getDictionary(locale);

  return (
    <PageShell locale={locale} page="home" dict={dict}>
      <Hero locale={locale} hero={dict.hero} />
      <Live locale={locale} copy={dict.live} clip={dict.clip} />
      <Events locale={locale} copy={dict.events} clip={dict.clip} />
      <Story locale={locale} copy={dict.story} />
      <ContactSection locale={locale} dict={dict} />
      <JsonLd data={artistJsonLd(locale, dict)} />
    </PageShell>
  );
}
