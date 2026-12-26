import { Section } from "@/components/common/section";
import { PageHero } from "@/components/common/page-hero";
import { Reveal } from "@/components/motion/reveal";

export function LegalPage({
  eyebrow,
  title,
  image,
  draftNotice,
  sections,
}: {
  eyebrow: string;
  title: string;
  image?: string;
  draftNotice: string;
  sections: readonly { heading: string; body: readonly string[] }[];
}) {
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} image={image} />
      <Section>
        <div className="mx-auto max-w-3xl">
          <Reveal className="border-gold-500/40 bg-gold-500/10 text-navy-900 mb-10 rounded-xl border p-4 text-sm leading-relaxed">
            {draftNotice}
          </Reveal>
          <div className="space-y-10">
            {sections.map((section) => (
              <div key={section.heading}>
                <h2 className="font-heading text-navy-900 text-xl font-semibold">
                  {section.heading}
                </h2>
                <div className="text-muted-foreground mt-3 space-y-3 text-sm leading-relaxed sm:text-base">
                  {section.body.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
