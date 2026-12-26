"use client";

import { useEffect } from "react";
import { Section } from "@/components/common/section";
import { ButtonLink } from "@/components/common/button-link";
import { Reveal } from "@/components/motion/reveal";

export default function LocaleError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <Section className="flex min-h-[70dvh] items-center pt-28 sm:pt-32">
      <Reveal className="mx-auto max-w-xl text-center">
        <p className="text-gold-600 text-sm font-semibold tracking-wide uppercase">
          Something went wrong
        </p>
        <h1 className="font-heading text-navy-900 mt-3 text-3xl font-bold text-balance sm:text-4xl">
          This page hit a snag
        </h1>
        <p className="text-muted-foreground mt-4 text-base leading-relaxed sm:text-lg">
          Our side, not yours — please try again, or head back to the home page.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={reset}
            className="bg-navy-800 text-cream hover:bg-navy-700 inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors duration-200 ease-out"
          >
            Try again
          </button>
          <ButtonLink href="/" variant="outline">
            Back to home
          </ButtonLink>
        </div>
      </Reveal>
    </Section>
  );
}
