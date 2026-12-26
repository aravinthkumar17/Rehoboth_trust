"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { ButtonLink } from "@/components/common/button-link";
import { SafeImage } from "@/components/common/safe-image";
import { Parallax } from "@/components/motion/parallax";
import { getDictionary } from "@/content/i18n";
import { defaultLocale, localeHref, type Locale } from "@/i18n/config";
import { cn } from "@/lib/utils";
import type { PublicBanner } from "@/lib/banners";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;
const AUTOPLAY_MS = 7000;

interface HeroSlide {
  image: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
}

export function Hero({
  locale = defaultLocale,
  banners = [],
}: {
  locale?: Locale;
  banners?: PublicBanner[];
}) {
  const { hero, img, common, pillars, pageHeaders } = getDictionary(locale);
  const shouldReduceMotion = useReducedMotion();

  // The slider is admin-managed (see /admin/banners) and normally gets its
  // slides from there. But the home page must never render a blank, or a
  // single-static-image, hero if the API is unreachable or not yet seeded
  // — so the fallback is a real multi-slide show too, built from the same
  // real photos and copy already used for the hero and the five pillars
  // elsewhere on this site (content/site.ts / site.ta.ts), not one static
  // image.
  const fallbackSlides: HeroSlide[] = [
    {
      image: img.heroBg,
      eyebrow: hero.eyebrow,
      title: hero.headline,
      subtitle: hero.subheadline,
    },
    ...pillars.map((pillar) => ({
      image: img.pillars[pillar.slug],
      eyebrow: pageHeaders.ourWork.eyebrow,
      title: pillar.title,
      subtitle: pillar.summary,
    })),
  ];

  const slides: HeroSlide[] =
    banners.length > 0
      ? [...banners]
          .sort((a, b) => a.order - b.order)
          .map((b) => ({
            image: b.image,
            eyebrow: b.eyebrow,
            title: b.title,
            subtitle: b.subtitle,
          }))
      : fallbackSlides;

  const [index, setIndex] = useState(0);
  const hasMultiple = slides.length > 1;

  const goTo = useCallback(
    (next: number) =>
      setIndex(((next % slides.length) + slides.length) % slides.length),
    [slides.length]
  );

  useEffect(() => {
    if (!hasMultiple || shouldReduceMotion) return;
    const id = setInterval(() => {
      setIndex((current) => (current + 1) % slides.length);
    }, AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [hasMultiple, shouldReduceMotion, slides.length]);

  // Clamp in case the slide count shrank (e.g. an admin deleted the last slide).
  const slide = slides[Math.min(index, slides.length - 1)];

  return (
    <section className="relative flex min-h-dvh items-end overflow-hidden pt-28 sm:pt-32">
      <AnimatePresence mode="sync" initial={false}>
        <motion.div
          key={index}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1, ease: EASE_OUT }}
          className="absolute inset-0 z-0"
        >
          <Parallax className="h-full" strength={shouldReduceMotion ? 0 : 50}>
            <SafeImage
              src={slide.image}
              alt=""
              placeholderLabel="Rehoboth Trust — Sholavaram Reap Ministries"
              fill
              priority={index === 0}
              sizes="100vw"
              className="-scale-x-100 object-cover object-top"
            />
          </Parallax>
        </motion.div>
      </AnimatePresence>
      <div
        aria-hidden
        className="from-navy-950/65 via-navy-950/30 absolute inset-0 z-10 bg-gradient-to-t to-transparent"
      />
      {/* A separate scrim just for the navbar band: the gradient above fades
          to fully transparent at the very top by design (so brighter slides
          stay vivid), which left the transparent navbar's light text
          unreadable against a bright sky/foliage slide. This keeps the nav
          legible no matter which slide's image is showing, independent of
          the content gradient below. */}
      <div
        aria-hidden
        className="from-navy-950/70 absolute inset-x-0 top-0 z-10 h-32 bg-gradient-to-b to-transparent sm:h-40"
      />

      <div className="container-site relative z-20 pb-16 sm:pb-24 lg:pb-28">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={shouldReduceMotion ? undefined : { opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -16 }}
            transition={{ duration: 0.6, ease: EASE_OUT }}
            className="max-w-2xl"
          >
            {slide.eyebrow && (
              <span className="bg-cream/10 text-cream border-cream/20 inline-flex items-center rounded-full border px-4 py-1.5 text-sm font-semibold backdrop-blur-sm">
                {slide.eyebrow}
              </span>
            )}
            <h1 className="font-heading text-cream mt-4 text-4xl font-bold text-balance sm:mt-6 sm:text-5xl lg:text-6xl">
              {slide.title}
            </h1>
            {slide.subtitle && (
              <p className="text-cream/85 mt-4 max-w-xl text-base leading-relaxed sm:mt-6 sm:text-lg">
                {slide.subtitle}
              </p>
            )}
            <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row">
              <ButtonLink
                href={localeHref(locale, "/donate")}
                variant="donate"
                size="lg"
              >
                {common.donateNow}
              </ButtonLink>
              <ButtonLink
                href={localeHref(locale, "/our-work")}
                variant="light-on-dark"
                size="lg"
              >
                {common.seeOurWork}
              </ButtonLink>
            </div>
          </motion.div>
        </AnimatePresence>

        {hasMultiple && (
          <div className="mt-8 flex items-center gap-4">
            <button
              type="button"
              onClick={() => goTo(index - 1)}
              aria-label="Previous slide"
              className="text-cream/80 hover:bg-cream/10 hover:text-cream border-cream/20 flex size-9 shrink-0 items-center justify-center rounded-full border transition-colors"
            >
              <ChevronLeft className="size-4" />
            </button>
            <div
              className="flex items-center gap-2"
              role="tablist"
              aria-label="Banner slides"
            >
              {slides.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`Go to slide ${i + 1}`}
                  onClick={() => goTo(i)}
                  className={cn(
                    "h-1.5 rounded-full transition-all",
                    i === index
                      ? "bg-cream w-8"
                      : "bg-cream/40 hover:bg-cream/60 w-1.5"
                  )}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => goTo(index + 1)}
              aria-label="Next slide"
              className="text-cream/80 hover:bg-cream/10 hover:text-cream border-cream/20 flex size-9 shrink-0 items-center justify-center rounded-full border transition-colors"
            >
              <ChevronRight className="size-4" />
            </button>
          </div>
        )}
      </div>

      {!shouldReduceMotion && (
        <motion.div
          aria-hidden
          className="text-cream/70 absolute bottom-6 left-1/2 z-20 -translate-x-1/2"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="size-6" />
        </motion.div>
      )}
    </section>
  );
}
