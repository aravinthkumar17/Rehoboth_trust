"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll } from "framer-motion";
import {
  Church,
  Clock,
  Globe2,
  HeartHandshake,
  MapPin,
  Sprout,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Section } from "@/components/common/section";
import { SectionHeading } from "@/components/common/section-heading";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { CountUp } from "@/components/motion/count-up";
import { SafeImage } from "@/components/common/safe-image";
import { cn } from "@/lib/utils";
import { getDictionary } from "@/content/i18n";
import { defaultLocale, type Locale } from "@/i18n/config";

// One icon per milestone, in order — chosen to match what each entry's own
// text already says (vision begins, village-wide social work, the trust's
// founding to help the poorest, today's ongoing church/relief work).
const MILESTONE_ICONS: LucideIcon[] = [Sprout, Users, HeartHandshake, Church];
// One icon per stat, in the same order `stats` is defined in content/site.ts.
const STAT_ICONS: LucideIcon[] = [Clock, MapPin, Globe2, Users];

/** A smooth S-curve through a sequence of (x, y) points, both 0–100. */
function buildWavePath(points: { x: number; y: number }[]): string {
  if (points.length === 0) return "";
  if (points.length === 1) return `M ${points[0].x} ${points[0].y}`;

  let d = `M ${points[0].x} ${points[0].y}`;
  for (let i = 1; i < points.length; i++) {
    const prev = points[i - 1];
    const curr = points[i];
    const midY = (prev.y + curr.y) / 2;
    d += ` C ${prev.x} ${midY}, ${curr.x} ${midY}, ${curr.x} ${curr.y}`;
  }
  return d;
}

export function Journey({ locale = defaultLocale }: { locale?: Locale }) {
  const { journey, pageHeaders, img, site, stats, common } =
    getDictionary(locale);
  const trackRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start 0.75", "end 0.6"],
  });

  const total = journey.length;
  const nodePositions = journey.map((_, index) => ({
    x: index % 2 === 1 ? 72 : 28,
    y: total > 1 ? (index / (total - 1)) * 100 : 50,
  }));
  const pathD = buildWavePath(nodePositions);
  const yearsOfMinistry = new Date().getFullYear() - site.since;

  return (
    <Section tone="muted" ariaLabelledBy="journey-heading">
      <div className="relative overflow-hidden rounded-[2rem]">
        <div aria-hidden className="absolute inset-0">
          <SafeImage
            src={img.heroBg}
            alt=""
            placeholderLabel={pageHeaders.journey.title}
            placeholderShowCaption={false}
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="from-navy-50 via-navy-50/85 absolute inset-0 bg-gradient-to-r to-transparent" />
        </div>
        <div className="relative px-6 py-14 sm:px-10 sm:py-16">
          <SectionHeading
            id="journey-heading"
            eyebrow={pageHeaders.journey.eyebrow}
            title={pageHeaders.journey.title}
          />
        </div>
      </div>

      <div ref={trackRef} className="relative mt-16">
        {/* Wavy connecting path + icon nodes — a slim lane flush left on
         * mobile (single-column cards), centred in the column gap at md+. */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 w-10 md:left-1/2 md:w-24 md:-translate-x-1/2"
        >
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="h-full w-full"
          >
            <path
              d={pathD}
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              className="text-navy-900/10"
            />
            <motion.path
              d={pathD}
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              className="text-gold-500"
              style={{ pathLength: shouldReduceMotion ? 1 : scrollYProgress }}
            />
          </svg>
          {nodePositions.map((pos, index) => {
            const Icon = MILESTONE_ICONS[index % MILESTONE_ICONS.length];
            return (
              <motion.span
                key={journey[index].year}
                initial={
                  shouldReduceMotion ? undefined : { scale: 0.4, opacity: 0 }
                }
                whileInView={
                  shouldReduceMotion ? undefined : { scale: 1, opacity: 1 }
                }
                viewport={{ once: true, amount: 0.6 }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
                style={{ top: `${pos.y}%`, left: `${pos.x}%` }}
                className="bg-navy-800 text-gold-300 ring-navy-50 absolute flex size-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full shadow-[var(--shadow-soft)] ring-4 sm:size-10"
              >
                <Icon className="size-4" aria-hidden />
              </motion.span>
            );
          })}
        </div>

        <ol className="flex flex-col gap-12 md:gap-10">
          {journey.map((entry, index) => {
            const onRight = index % 2 === 1;

            return (
              <li
                key={entry.year}
                className="relative md:grid md:grid-cols-2 md:items-center md:gap-x-24"
              >
                <div
                  className={cn(onRight ? "md:col-start-2" : "md:col-start-1")}
                >
                  <Reveal delay={index * 0.05}>
                    <div className="relative pl-14 md:pl-0">
                      <div
                        className={cn(
                          "border-navy-900/10 bg-card flex overflow-hidden rounded-[1.75rem] border shadow-sm",
                          onRight && "md:flex-row-reverse"
                        )}
                      >
                        <div className="group relative aspect-square w-24 shrink-0 overflow-hidden md:w-28 lg:w-32">
                          <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-105">
                            <SafeImage
                              src={entry.image}
                              alt=""
                              placeholderLabel={entry.year}
                              placeholderTone="navy"
                              placeholderShowCaption={false}
                              fill
                              sizes="(min-width: 768px) 15vw, 30vw"
                              className="object-cover"
                            />
                          </div>
                        </div>
                        <div className="min-w-0 flex-1 px-5 py-6 sm:px-6">
                          <p className="text-muted-foreground text-sm leading-relaxed sm:text-base">
                            {entry.label}
                          </p>
                        </div>
                      </div>
                      <span
                        className={cn(
                          "bg-navy-900 text-cream absolute -top-3 inline-flex items-center rounded-full px-3 py-1 text-xs font-bold tracking-wide uppercase shadow-[var(--shadow-soft)]",
                          "left-24 md:left-28 lg:left-32",
                          onRight && "md:right-28 md:left-auto lg:right-32"
                        )}
                      >
                        {entry.year}
                      </span>
                    </div>
                  </Reveal>
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="bg-navy-900 mt-16 overflow-hidden rounded-[2rem] px-6 py-10 text-center sm:px-10 sm:py-12">
        <Reveal>
          <p className="font-heading text-cream text-2xl font-bold text-balance italic sm:text-3xl">
            &ldquo;{site.tagline}&rdquo;
          </p>
          <span
            aria-hidden
            className="bg-gold-500 mx-auto mt-4 block h-1 w-16 rounded-full"
          />
        </Reveal>
      </div>

      <h3 className="sr-only">{common.ourImpactSr}</h3>
      <Stagger className="border-navy-900/10 bg-card mt-8 grid grid-cols-2 gap-6 rounded-[2rem] border px-6 py-8 sm:gap-8 sm:px-10 lg:grid-cols-4">
        {stats.map((stat, index) => {
          const StatIcon = STAT_ICONS[index % STAT_ICONS.length];
          return (
            <StaggerItem
              key={stat.label}
              className="flex items-center gap-3 sm:gap-4"
            >
              <span className="bg-navy-800 text-gold-300 flex size-11 shrink-0 items-center justify-center rounded-full sm:size-12">
                <StatIcon className="size-5" aria-hidden />
              </span>
              <div className="min-w-0">
                <CountUp
                  value={stat.value ?? yearsOfMinistry}
                  suffix={stat.suffix}
                  className="font-heading text-navy-900 block text-xl font-bold sm:text-2xl"
                />
                <p className="text-muted-foreground mt-0.5 text-xs leading-snug sm:text-sm">
                  {stat.label}
                </p>
              </div>
            </StaggerItem>
          );
        })}
      </Stagger>
    </Section>
  );
}
