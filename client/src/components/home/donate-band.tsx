import Link from "next/link";
import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/common/button-link";
import { getDictionary } from "@/content/i18n";
import { defaultLocale, localeHref, type Locale } from "@/i18n/config";

export function DonateBand({ locale = defaultLocale }: { locale?: Locale }) {
  const { donateVerse, donateTiers, common } = getDictionary(locale);
  return (
    <section className="py-16 sm:py-20" aria-labelledby="donate-band-heading">
      <div className="container-site">
        <div className="bg-navy-900 text-cream rounded-3xl px-6 py-14 text-center sm:px-12 sm:py-16">
          <Reveal className="mx-auto max-w-2xl">
            <h2 id="donate-band-heading" className="sr-only">
              Donate to Rehoboth Trust
            </h2>
            <p className="font-heading text-2xl font-medium text-balance italic sm:text-3xl">
              &ldquo;{donateVerse.text}&rdquo;
            </p>
            <p className="text-gold-300 mt-3 text-sm font-semibold">
              {donateVerse.reference}
            </p>

            <ul className="mt-10 grid gap-4 sm:grid-cols-3">
              {donateTiers.map((tier) => (
                <li key={tier.amount}>
                  <Link
                    href={localeHref(locale, `/donate?amount=${tier.amount}`)}
                    className="focus-visible:ring-gold-400 border-cream/15 bg-cream/5 hover:bg-cream/10 block h-full rounded-2xl border p-5 transition-all duration-200 ease-out hover:-translate-y-0.5 focus-visible:ring-3 focus-visible:outline-none"
                  >
                    <span className="font-heading block text-2xl font-bold">
                      {"₹"}
                      {tier.amount.toLocaleString(
                        locale === "ta" ? "ta-IN" : "en-IN"
                      )}
                    </span>
                    <span className="text-cream/70 mt-1 block text-xs">
                      {tier.impact}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <ButtonLink
                href={localeHref(locale, "/donate")}
                variant="donate"
                size="lg"
              >
                {common.giveAnyAmount}
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
