import { lang } from "next/root-params";

import { defaultLocale, hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { pathFor } from "@/i18n/routes";

export default async function NotFound() {
  const raw = await lang();
  const locale = hasLocale(raw) ? raw : defaultLocale;
  const dict = await getDictionary(locale);

  return (
    <main className="flex min-h-svh flex-col justify-center px-5 sm:px-8 lg:px-12">
      <div className="mx-auto w-full max-w-[1680px]">
        <h1 className="display text-5xl sm:text-7xl">{dict.notFound.title}</h1>
        <p className="mt-6 text-lg text-ivory/75">{dict.notFound.text}</p>
        <a
          href={pathFor("home", locale)}
          className="label pressable mt-10 inline-flex h-12 items-center bg-ivory px-6 text-noir hover:bg-champagne"
        >
          {dict.notFound.cta}
        </a>
      </div>
    </main>
  );
}
