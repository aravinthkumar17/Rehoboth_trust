import { ShieldCheck, Receipt, Landmark, Newspaper } from "lucide-react";
import { Section } from "@/components/common/section";
import { Stagger, StaggerItem } from "@/components/motion/reveal";
import { getDictionary } from "@/content/i18n";
import { defaultLocale, type Locale } from "@/i18n/config";

const ICONS = { ShieldCheck, Receipt, Landmark, Newspaper } as const;

export function TrustStrip({ locale = defaultLocale }: { locale?: Locale }) {
  const { trustStrip, common } = getDictionary(locale);
  return (
    <Section className="py-12 sm:py-14" ariaLabelledBy="trust-strip-heading">
      <h2 id="trust-strip-heading" className="sr-only">
        {common.trustStripSr}
      </h2>
      <Stagger className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {trustStrip.map((item) => {
          const Icon = ICONS[item.icon as keyof typeof ICONS];
          return (
            <StaggerItem key={item.label} className="flex gap-4">
              <span className="bg-navy-800 text-gold-300 flex size-11 shrink-0 items-center justify-center rounded-full">
                <Icon className="size-5" aria-hidden />
              </span>
              <div>
                <p className="text-navy-900 font-semibold">{item.label}</p>
                <p className="text-muted-foreground mt-1 text-sm">
                  {item.detail}
                </p>
              </div>
            </StaggerItem>
          );
        })}
      </Stagger>
    </Section>
  );
}
