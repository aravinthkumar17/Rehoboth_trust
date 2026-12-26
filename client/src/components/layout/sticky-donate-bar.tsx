"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ButtonLink } from "@/components/common/button-link";
import { getDictionary } from "@/content/i18n";
import { localeHref } from "@/i18n/config";
import { useLocale, usePathWithoutLocale } from "@/i18n/use-locale";

const HIDDEN_ON = ["/donate", "/admin"];

export function StickyDonateBar() {
  const pathWithoutLocale = usePathWithoutLocale();
  const locale = useLocale();
  const { common } = getDictionary(locale);
  const [pastHero, setPastHero] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () =>
      setPastHero(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const hidden = HIDDEN_ON.some((path) => pathWithoutLocale.startsWith(path));
  if (hidden) return null;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 sm:hidden">
      <AnimatePresence>
        {pastHero && (
          <motion.div
            initial={shouldReduceMotion ? undefined : { y: "100%" }}
            animate={{ y: 0 }}
            exit={shouldReduceMotion ? undefined : { y: "100%" }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="border-navy-900/10 bg-cream/95 pointer-events-auto border-t p-3 shadow-[var(--shadow-lifted)] backdrop-blur-md"
            style={{
              paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))",
            }}
          >
            <ButtonLink
              href={localeHref(locale, "/donate")}
              variant="donate"
              size="lg"
              className="w-full justify-center"
            >
              {common.donateNow}
            </ButtonLink>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
