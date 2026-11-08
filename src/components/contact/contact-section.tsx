import { EmailLink } from "@/components/ui/email-link";
import { SocialLinks } from "@/components/ui/social-links";
import { SITE } from "@/content/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { pathFor } from "@/i18n/routes";
import type { EventType } from "@/lib/contact";

import { ContactForm } from "./contact-form";

type Props = {
  locale: Locale;
  dict: Dictionary;
  title?: string;
  text?: string;
  defaultEventType?: EventType;
};

export function ContactSection({ locale, dict, title, text, defaultEventType }: Props) {
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative border-t border-ivory/[0.08] bg-noir">
      <div className="mx-auto grid max-w-[1680px] gap-14 px-5 py-24 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-12 lg:py-32">
        <div className="lg:col-span-5">
          <h2 id="contact-title" className="display text-[2.75rem] sm:text-5xl lg:text-[clamp(2.75rem,4vw,4.25rem)]">
            {title ?? dict.contact.title}
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-ivory/75">{text ?? dict.contact.text}</p>

          <div className="mt-12 space-y-10">
            <div>
              <p className="text-ivory/60">{dict.contact.direct}</p>
              <EmailLink
                user={SITE.email.user}
                domain={SITE.email.domain}
                className="mt-1 inline-flex min-h-11 items-center font-serif text-2xl text-ivory underline decoration-ivory/30 transition-colors duration-150 hover:text-champagne hover:decoration-champagne sm:text-3xl"
              />
            </div>
            <div>
              <p className="mb-2 text-ivory/60">{dict.contact.follow}</p>
              <SocialLinks newTabLabel={dict.a11y.newTab} />
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <ContactForm
            locale={locale}
            form={dict.form}
            privacyHref={pathFor("legal", locale, "privacy")}
            defaultEventType={defaultEventType}
          />
        </div>
      </div>
    </section>
  );
}
