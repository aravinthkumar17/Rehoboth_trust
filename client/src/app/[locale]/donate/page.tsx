import type { Metadata } from "next";
import { Section } from "@/components/common/section";
import { PageHero } from "@/components/common/page-hero";
import { DonateForm } from "@/components/donate/donate-form";
import { DonateTrustPanel } from "@/components/donate/donate-trust-panel";
import { JsonLd } from "@/components/common/json-ld";
import { getContent } from "@/content/dynamic";
import { isLocale, defaultLocale, pageAlternates } from "@/i18n/config";
import { breadcrumbJsonLd, webPageJsonLd } from "@/lib/seo";

const PATH = "/donate";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = isLocale(rawLocale) ? rawLocale : defaultLocale;
  const { pageHeaders } = await getContent(locale);
  return {
    title: pageHeaders.donate.title,
    description: pageHeaders.donate.description,
    alternates: pageAlternates(locale, PATH),
    openGraph: {
      title: pageHeaders.donate.title,
      description: pageHeaders.donate.description,
    },
    twitter: {
      title: pageHeaders.donate.title,
      description: pageHeaders.donate.description,
    },
  };
}

export default async function DonatePage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ amount?: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = isLocale(rawLocale) ? rawLocale : defaultLocale;
  const { donateVerse, pageHeaders, img, site } = await getContent(locale);

  const { amount } = await searchParams;
  const parsedAmount = amount ? Number(amount) : undefined;
  const initialAmount =
    parsedAmount !== undefined &&
    Number.isFinite(parsedAmount) &&
    parsedAmount > 0
      ? parsedAmount
      : undefined;

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd(site.url, locale, [
            { name: "Home", path: "" },
            { name: pageHeaders.donate.title, path: PATH },
          ]),
          webPageJsonLd(
            site.url,
            locale,
            PATH,
            pageHeaders.donate.title,
            pageHeaders.donate.description
          ),
        ]}
      />
      <PageHero
        eyebrow={pageHeaders.donate.eyebrow}
        title={pageHeaders.donate.title}
        description={`“${donateVerse.text}” — ${donateVerse.reference}`}
        image={img.featuredStory}
      />
      <Section>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="order-2 lg:order-1 lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <DonateTrustPanel locale={locale} />
            </div>
          </div>
          <div className="order-1 lg:order-2 lg:col-span-7">
            <DonateForm initialAmount={initialAmount} locale={locale} />
          </div>
        </div>
      </Section>
    </>
  );
}
