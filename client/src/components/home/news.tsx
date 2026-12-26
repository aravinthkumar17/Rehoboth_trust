import Link from "next/link";
import { Section } from "@/components/common/section";
import { SectionHeading } from "@/components/common/section-heading";
import { Stagger, StaggerItem } from "@/components/motion/reveal";
import { SafeImage } from "@/components/common/safe-image";
import { getDictionary } from "@/content/i18n";
import { defaultLocale, localeHref, type Locale } from "@/i18n/config";

export function News({ locale = defaultLocale }: { locale?: Locale }) {
  const { news, common } = getDictionary(locale);
  return (
    <Section ariaLabelledBy="news-heading">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeading
          id="news-heading"
          eyebrow={common.latest}
          title={common.newsAndUpdates}
        />
        <Link
          href={localeHref(locale, "/media")}
          className="text-navy-700 hover:text-gold-600 text-sm font-semibold"
        >
          {common.allNews} &rarr;
        </Link>
      </div>
      <Stagger className="mt-10 grid gap-6 sm:grid-cols-3">
        {news.map((item) => (
          <StaggerItem key={item.slug}>
            <Link
              href={localeHref(locale, "/media")}
              className="focus-visible:ring-gold-500 group border-navy-900/10 bg-card block overflow-hidden rounded-2xl border shadow-[var(--shadow-soft)] transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[var(--shadow-lifted)] focus-visible:-translate-y-1 focus-visible:ring-3 focus-visible:outline-none"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <SafeImage
                  src={item.image}
                  alt=""
                  placeholderLabel={item.title}
                  placeholderTone="gold"
                  fill
                  sizes="(min-width: 640px) 33vw, 100vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <time
                  dateTime={item.date}
                  className="text-gold-600 text-xs font-semibold tracking-wide uppercase"
                >
                  {new Date(item.date).toLocaleDateString(
                    locale === "ta" ? "ta-IN" : "en-IN",
                    { month: "long", year: "numeric" }
                  )}
                </time>
                <h3 className="font-heading text-navy-900 mt-2 text-lg font-semibold">
                  {item.title}
                </h3>
                <p className="text-muted-foreground mt-1 text-sm leading-relaxed">
                  {item.excerpt}
                </p>
              </div>
            </Link>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
