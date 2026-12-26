import type { Metadata } from "next";
import { LegalPage } from "@/components/common/legal-page";
import { JsonLd } from "@/components/common/json-ld";
import { getDictionary } from "@/content/i18n";
import { site } from "@/content/site";
import { isLocale, defaultLocale, pageAlternates } from "@/i18n/config";
import { breadcrumbJsonLd, webPageJsonLd } from "@/lib/seo";

const PATH = "/terms";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = isLocale(rawLocale) ? rawLocale : defaultLocale;
  const { pageHeaders } = getDictionary(locale);
  return {
    title: pageHeaders.terms.title,
    description: pageHeaders.terms.description,
    alternates: pageAlternates(locale, PATH),
  };
}

export default async function TermsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = isLocale(rawLocale) ? rawLocale : defaultLocale;
  const { pageHeaders, legalPages, img } = getDictionary(locale);

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd(site.url, locale, [
            { name: "Home", path: "" },
            { name: pageHeaders.terms.title, path: PATH },
          ]),
          webPageJsonLd(
            site.url,
            locale,
            PATH,
            pageHeaders.terms.title,
            pageHeaders.terms.description
          ),
        ]}
      />
      <LegalPage
        eyebrow={pageHeaders.terms.eyebrow}
        title={pageHeaders.terms.title}
        image={img.heroBg}
        draftNotice={legalPages.draftNotice}
        sections={legalPages.terms.sections}
      />
    </>
  );
}
