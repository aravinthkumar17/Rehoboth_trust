"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { brandAsset } from "@/lib/brand";
import { useLocaleContent } from "@/components/providers/site-settings-provider";
import { useLocale } from "@/i18n/use-locale";

const MIN_VISIBLE_MS = 1000;

export function LoadingScreen() {
  const pathname = usePathname();
  const locale = useLocale();
  const { site, common } = useLocaleContent(locale);
  const shouldReduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (shouldReduceMotion) {
      const timer = setTimeout(() => setVisible(false), 250);
      return () => clearTimeout(timer);
    }

    let cancelled = false;
    const minTime = new Promise<void>((resolve) =>
      setTimeout(resolve, MIN_VISIBLE_MS)
    );
    const pageReady =
      document.readyState === "complete"
        ? Promise.resolve()
        : new Promise<void>((resolve) =>
            window.addEventListener("load", () => resolve(), { once: true })
          );

    Promise.all([minTime, pageReady]).then(() => {
      if (!cancelled) setVisible(false);
    });

    return () => {
      cancelled = true;
    };
  }, [shouldReduceMotion]);

  useEffect(() => {
    if (!visible) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = original;
    };
  }, [visible]);

  if (pathname.startsWith("/admin")) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loading-screen"
          role="status"
          aria-live="polite"
          aria-label={`${common.loading} ${site.shortName}`}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="bg-navy-950 fixed inset-0 z-[90] flex items-center justify-center"
        >
          <div className="relative flex flex-col items-center gap-4">
            {!shouldReduceMotion && (
              <motion.div
                aria-hidden
                className="bg-gold-500/25 absolute inset-0 -z-10 rounded-full blur-2xl"
                animate={{ scale: [1, 1.35, 1], opacity: [0.25, 0.55, 0.25] }}
                transition={{
                  duration: 2.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            )}

            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <Image
                src={brandAsset("/brand/logo-mark.png")}
                alt=""
                width={200}
                height={200}
                priority
                className="size-20 rounded-2xl object-cover shadow-[0_0_40px_rgba(203,154,22,0.35)] sm:size-24"
              />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="font-heading text-cream text-sm font-semibold tracking-[0.2em] uppercase"
            >
              {site.shortName}
            </motion.p>

            {!shouldReduceMotion && (
              <div
                aria-hidden
                className="bg-cream/10 h-0.5 w-28 overflow-hidden rounded-full"
              >
                <motion.div
                  className="bg-gold-500 h-full w-1/3 rounded-full"
                  animate={{ x: ["-120%", "220%"] }}
                  transition={{
                    duration: 1.1,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
