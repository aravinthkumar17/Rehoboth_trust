import { Landmark, Lock, Newspaper, Receipt, ShieldCheck } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { CountUp } from "@/components/motion/count-up";
import { getContent } from "@/content/dynamic";
import { defaultLocale, type Locale } from "@/i18n/config";

const ICONS = { ShieldCheck, Receipt, Landmark, Newspaper } as const;

export async function DonateTrustPanel({
  locale = defaultLocale,
}: {
  locale?: Locale;
}) {
  const { site, stats, trustStrip, donatePage, donateForm } =
    await getContent(locale);
  const yearsOfMinistry = new Date().getFullYear() - site.since;

  return (
    <div className="space-y-8">
      <Reveal>
        <p className="text-gold-600 text-sm font-semibold tracking-wide uppercase">
          {donatePage.whyGiveEyebrow}
        </p>
        <h2 className="font-heading text-navy-900 mt-2 text-2xl font-bold text-balance sm:text-3xl">
          {donatePage.whyGiveTitle}
        </h2>
        <p className="text-muted-foreground mt-3 text-sm leading-relaxed sm:text-base">
          {site.description}
        </p>
      </Reveal>

      <div>
        <p className="text-gold-600 text-xs font-semibold tracking-wide uppercase">
          {donatePage.impactEyebrow}
        </p>
        <Stagger className="mt-3 grid grid-cols-2 gap-4">
          {stats.slice(0, 4).map((stat) => (
            <StaggerItem
              key={stat.label}
              className="border-navy-900/10 bg-card rounded-xl border p-4"
            >
              <CountUp
                value={stat.value ?? yearsOfMinistry}
                suffix={stat.suffix}
                className="font-heading text-navy-900 block text-2xl font-bold sm:text-3xl"
              />
              <p className="text-muted-foreground mt-1 text-xs leading-snug sm:text-sm">
                {stat.label}
              </p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>

      <Reveal
        delay={0.1}
        className="border-navy-900/10 bg-card rounded-2xl border p-5 sm:p-6"
      >
        <p className="text-gold-600 text-xs font-semibold tracking-wide uppercase">
          {donatePage.trustEyebrow}
        </p>
        <ul className="mt-4 space-y-4">
          {trustStrip.map((item) => {
            const Icon = ICONS[item.icon as keyof typeof ICONS];
            return (
              <li key={item.label} className="flex gap-3">
                <span className="bg-navy-800 text-gold-300 flex size-9 shrink-0 items-center justify-center rounded-full">
                  <Icon className="size-4" aria-hidden />
                </span>
                <div>
                  <p className="text-navy-900 text-sm font-semibold">
                    {item.label}
                  </p>
                  <p className="text-muted-foreground mt-0.5 text-xs">
                    {item.detail}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
        <div className="border-navy-900/10 text-muted-foreground mt-5 flex items-start gap-2 border-t pt-4 text-xs">
          <Lock className="mt-0.5 size-3.5 shrink-0" aria-hidden />
          {donateForm.securityNote}
        </div>
      </Reveal>
    </div>
  );
}
