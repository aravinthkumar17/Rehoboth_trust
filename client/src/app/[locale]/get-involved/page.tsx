import type { Metadata } from "next";
import { Section } from "@/components/common/section";
import { PageHero } from "@/components/common/page-hero";
import { InquiryForm } from "@/components/common/inquiry-form";
import { JsonLd } from "@/components/common/json-ld";
import { getDictionary } from "@/content/i18n";
import { site } from "@/content/site";
import { isLocale, defaultLocale, pageAlternates } from "@/i18n/config";
import { breadcrumbJsonLd, webPageJsonLd } from "@/lib/seo";

const PATH = "/get-involved";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = isLocale(rawLocale) ? rawLocale : defaultLocale;
  const { pageHeaders } = getDictionary(locale);
  return {
    title: pageHeaders.getInvolved.title,
    description: pageHeaders.getInvolved.description,
    alternates: pageAlternates(locale, PATH),
    openGraph: {
      title: pageHeaders.getInvolved.title,
      description: pageHeaders.getInvolved.description,
    },
    twitter: {
      title: pageHeaders.getInvolved.title,
      description: pageHeaders.getInvolved.description,
    },
  };
}

export default async function GetInvolvedPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = isLocale(rawLocale) ? rawLocale : defaultLocale;
  const { pageHeaders, inquiryForm, img } = getDictionary(locale);

  const typeOptions = [
    { value: "volunteer" as const, label: inquiryForm.types.volunteer },
    { value: "partner" as const, label: inquiryForm.types.partner },
    { value: "sponsor" as const, label: inquiryForm.types.sponsor },
  ];

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd(site.url, locale, [
            { name: "Home", path: "" },
            { name: pageHeaders.getInvolved.title, path: PATH },
          ]),
          webPageJsonLd(
            site.url,
            locale,
            PATH,
            pageHeaders.getInvolved.title,
            pageHeaders.getInvolved.description
          ),
        ]}
      />
      <PageHero
        eyebrow={pageHeaders.getInvolved.eyebrow}
        title={pageHeaders.getInvolved.title}
        description={pageHeaders.getInvolved.description}
        image={img.pillars["community-care-relief"]}
      />
      <Section>
        <div className="mx-auto max-w-lg">
          <InquiryForm locale={locale} typeOptions={typeOptions} />
        </div>
      </Section>
    </>
  );
}
