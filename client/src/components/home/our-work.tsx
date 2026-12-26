import Link from "next/link";
import {
  ArrowUpRight,
  GraduationCap,
  Leaf,
  Sprout,
  Users,
  HeartHandshake,
  type LucideIcon,
} from "lucide-react";
import { Section } from "@/components/common/section";
import { SectionHeading } from "@/components/common/section-heading";
import { Stagger, StaggerItem } from "@/components/motion/reveal";
import { SafeImage } from "@/components/common/safe-image";
import { getDictionary } from "@/content/i18n";
import { defaultLocale, localeHref, type Locale } from "@/i18n/config";

const PILLAR_ICONS: Record<string, LucideIcon> = {
  "children-education": GraduationCap,
  "livelihood-farming": Sprout,
  "tribal-coastal-communities": Users,
  "community-care-relief": HeartHandshake,
  environment: Leaf,
};

export function OurWork({ locale = defaultLocale }: { locale?: Locale }) {
  const { pillars, pillarLinks, img, pageHeaders, aboutPage } =
    getDictionary(locale);
  const [featured, ...rest] = pillars;

  return (
    <Section tone="muted" ariaLabelledBy="our-work-heading">
      <SectionHeading
        id="our-work-heading"
        eyebrow={pageHeaders.ourWork.eyebrow}
        title={pageHeaders.ourWork.title}
        description={pageHeaders.ourWork.description}
      />
      {/* Mobile/tablet: a swipeable horizontal slider — the asymmetric bento
       * grid below only reads well once there's room for it, at lg+. */}
      <div
        className="scrollbar-hide -mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:px-8 lg:hidden"
        role="list"
      >
        {pillars.map((pillar) => (
          <div
            key={pillar.slug}
            role="listitem"
            className="h-[300px] w-[78%] shrink-0 snap-start sm:w-[45%]"
          >
            <CompactWorkCard
              title={pillar.title}
              summary={pillar.summary}
              icon={PILLAR_ICONS[pillar.slug] ?? Leaf}
              href={localeHref(
                locale,
                pillarLinks.find((p) => p.href.endsWith(pillar.slug))?.href ??
                  "/our-work"
              )}
              image={img.pillars[pillar.slug]}
            />
          </div>
        ))}
      </div>

      {/* Desktop: the full bento grid — one featured tile + 4 compact tiles. */}
      <Stagger className="mt-12 hidden gap-5 lg:grid lg:auto-rows-[260px] lg:grid-cols-4">
        {featured && (
          <StaggerItem className="lg:col-span-2 lg:row-span-2">
            <FeaturedWorkCard
              title={featured.title}
              summary={featured.summary}
              href={localeHref(
                locale,
                pillarLinks.find((p) => p.href.endsWith(featured.slug))?.href ??
                  "/our-work"
              )}
              image={img.pillars[featured.slug]}
              cta={aboutPage.pillarsCta}
            />
          </StaggerItem>
        )}
        {rest.map((pillar) => (
          <StaggerItem key={pillar.slug}>
            <CompactWorkCard
              title={pillar.title}
              summary={pillar.summary}
              icon={PILLAR_ICONS[pillar.slug] ?? Leaf}
              href={localeHref(
                locale,
                pillarLinks.find((p) => p.href.endsWith(pillar.slug))?.href ??
                  "/our-work"
              )}
              image={img.pillars[pillar.slug]}
            />
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}

function FeaturedWorkCard({
  title,
  summary,
  href,
  image,
  cta,
}: {
  title: string;
  summary: string;
  href: string;
  image?: string;
  cta: string;
}) {
  return (
    <Link
      href={href}
      className="group focus-visible:ring-gold-500 relative flex h-full flex-col overflow-hidden rounded-2xl shadow-[var(--shadow-soft)] transition-shadow duration-300 ease-out hover:shadow-[var(--shadow-lifted)] focus-visible:ring-3 focus-visible:outline-none"
    >
      <div className="absolute inset-0">
        <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-105">
          <SafeImage
            src={image}
            alt=""
            placeholderLabel={title}
            placeholderTone="navy"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div
          aria-hidden
          className="from-navy-950/90 via-navy-950/20 absolute inset-0 bg-gradient-to-t to-transparent"
        />
      </div>
      <div className="relative mt-auto p-6 sm:p-8">
        <h3 className="font-heading text-cream text-2xl font-bold text-balance sm:text-3xl">
          {title}
        </h3>
        <p className="text-cream/80 mt-3 max-w-md text-sm leading-relaxed sm:text-base">
          {summary}
        </p>
        <span className="bg-gold-500 text-navy-950 group-hover:bg-gold-400 mt-5 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors duration-200">
          {cta}
          <ArrowUpRight className="size-4" aria-hidden />
        </span>
      </div>
    </Link>
  );
}

function CompactWorkCard({
  title,
  summary,
  icon: Icon,
  href,
  image,
}: {
  title: string;
  summary: string;
  icon: LucideIcon;
  href: string;
  image?: string;
}) {
  return (
    <Link
      href={href}
      className="group focus-visible:ring-gold-500 bg-card flex h-full flex-col overflow-hidden rounded-2xl shadow-[var(--shadow-soft)] transition-shadow duration-300 ease-out hover:shadow-[var(--shadow-lifted)] focus-visible:ring-3 focus-visible:outline-none"
    >
      <div className="relative min-h-0 flex-1 overflow-hidden">
        <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-105">
          <SafeImage
            src={image}
            alt=""
            placeholderLabel={title}
            placeholderTone="navy"
            fill
            sizes="(min-width: 1024px) 25vw, 50vw"
            className="object-cover"
          />
        </div>
      </div>
      <div className="relative flex shrink-0 items-start gap-3 px-4 pt-6 pb-4">
        <span className="ring-card bg-navy-800 text-gold-300 absolute -top-5 left-4 flex size-10 shrink-0 items-center justify-center rounded-full shadow-[var(--shadow-soft)] ring-4">
          <Icon className="size-4" aria-hidden />
        </span>
        <div className="min-w-0 flex-1 pl-10">
          <h3 className="font-heading text-navy-900 truncate text-sm font-semibold">
            {title}
          </h3>
          <p className="text-muted-foreground mt-0.5 truncate text-xs">
            {summary}
          </p>
        </div>
        <span className="bg-navy-900 text-cream group-hover:bg-navy-800 flex size-8 shrink-0 items-center justify-center rounded-full transition-colors duration-200">
          <ArrowUpRight className="size-3.5" aria-hidden />
        </span>
      </div>
    </Link>
  );
}
