import { TRUSTED_BY } from "@/content/site";
import type { Dictionary } from "@/i18n/dictionaries";

type Props = { copy: Dictionary["trusted"] };

/** RÉFÉRENCES — les lieux et marques réels qui ont accueilli ROLLA, en liste fixe. */
export function TrustedBy({ copy }: Props) {
  return (
    <section id="trusted" aria-labelledby="trusted-title" className="relative border-t border-ivory/[0.08] bg-noir">
      {/* Ancien lien rolladj.com/#testimonials */}
      <span id="testimonials" aria-hidden="true" />
      <div className="mx-auto max-w-[1680px] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
        <h2 id="trusted-title" className="display max-w-4xl text-[2.5rem] sm:text-5xl lg:text-[clamp(2.75rem,3.6vw,4rem)]">
          {copy.title}
        </h2>
        <ul className="mt-14 grid grid-cols-2 gap-x-6 sm:grid-cols-3 lg:mt-16 lg:grid-cols-4 lg:gap-x-12">
          {TRUSTED_BY.map((name) => (
            <li key={name} className="border-t border-ivory/[0.08] py-4 font-serif text-xl text-ivory/85 sm:text-2xl lg:py-5">
              {name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
