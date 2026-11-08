import { EmailLink } from "@/components/ui/email-link";
import { SITE } from "@/content/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

type Props = { locale: Locale; dict: Dictionary };

/** Mentions légales et confidentialité. Les champs « À compléter » sont à renseigner. */
export function LegalPage({ dict }: Props) {
  const t = dict.legal;
  const s = t.sections;
  const todo = <span className="border border-dashed border-champagne/60 px-2 py-0.5 text-champagne">{t.todo}</span>;
  const email = <EmailLink user={SITE.email.user} domain={SITE.email.domain} className="text-champagne underline underline-offset-4" />;

  const block = "border-t border-ivory/[0.08] py-8 lg:grid lg:grid-cols-12 lg:gap-8 lg:py-10";
  const heading = "font-serif text-2xl lg:col-span-4";
  const body = "mt-4 max-w-[65ch] space-y-4 text-lg leading-relaxed text-ivory/75 lg:col-span-7 lg:col-start-6 lg:mt-0";

  return (
    <article className="mx-auto max-w-[1680px] px-5 pb-24 pt-32 sm:px-8 lg:px-12 lg:pb-32 lg:pt-40">
      <h1 className="display text-5xl sm:text-6xl lg:text-7xl">
        {t.title}
      </h1>

      <div className="mt-14">
        <section className={block}>
          <h2 className={heading}>{s.publisher}</h2>
          <dl className={body}>
            {s.publisherFields.map((field) => (
              <div key={field} className="flex flex-wrap gap-x-4 gap-y-1">
                <dt className="text-ivory/60">{field} :</dt>
                <dd>{todo}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className={block}>
          <h2 className={heading}>{s.contact}</h2>
          <div className={body}>
            <p>{email}</p>
          </div>
        </section>

        <section className={block}>
          <h2 className={heading}>{s.host}</h2>
          <div className={body}>
            <p>{s.hostText}</p>
          </div>
        </section>

        <section className={block}>
          <h2 className={heading}>{s.ip}</h2>
          <div className={body}>
            <p>{s.ipText}</p>
          </div>
        </section>

        <section id="privacy" className={block}>
          <h2 className={heading}>{s.privacy}</h2>
          <div className={body}>
            <p>{s.privacyText[0]}</p>
            <p>{s.privacyText[1]}</p>
            <p>
              {s.privacyText[2]} {email}.
            </p>
          </div>
        </section>

        <section className={block}>
          <h2 className={heading}>{s.cookies}</h2>
          <div className={body}>
            <p>{s.cookiesText}</p>
          </div>
        </section>
      </div>
    </article>
  );
}
