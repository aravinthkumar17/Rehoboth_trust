import type { Metadata } from "next";
import { Section } from "@/components/common/section";
import { ButtonLink } from "@/components/common/button-link";
import { Reveal } from "@/components/motion/reveal";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <Section className="flex min-h-[70dvh] items-center pt-28 sm:pt-32">
      <Reveal className="mx-auto max-w-xl text-center">
        <p className="text-gold-600 text-sm font-semibold tracking-wide uppercase">
          404
        </p>
        <h1 className="font-heading text-navy-900 mt-3 text-3xl font-bold text-balance sm:text-4xl">
          This page hasn&rsquo;t found its way home yet
        </h1>
        <p className="text-muted-foreground mt-4 text-base leading-relaxed sm:text-lg">
          The page you&rsquo;re looking for doesn&rsquo;t exist, or hasn&rsquo;t
          been built yet. Let&rsquo;s get you back to somewhere useful.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <ButtonLink href="/" variant="primary">
            Back to home
          </ButtonLink>
          <ButtonLink href="/donate" variant="donate">
            Donate instead
          </ButtonLink>
        </div>
      </Reveal>
    </Section>
  );
}
