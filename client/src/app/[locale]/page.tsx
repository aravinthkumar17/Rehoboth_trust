import { Hero } from "@/components/home/hero";
import { WhoWeAre } from "@/components/home/who-we-are";
import { ImpactStats } from "@/components/home/impact-stats";
import { OurWork } from "@/components/home/our-work";
import { FeaturedStory } from "@/components/home/featured-story";
import { TrustStrip } from "@/components/home/trust-strip";
import { Journey } from "@/components/home/journey";
import { News } from "@/components/home/news";
import { SocialFeedSections } from "@/components/home/social-feed-sections";
import { DonateBand } from "@/components/home/donate-band";
import type { Metadata } from "next";
import { JsonLd } from "@/components/common/json-ld";
import { getContent } from "@/content/dynamic";
import { getBanners } from "@/lib/banners";
import { brandAsset } from "@/lib/brand";
import { isLocale, defaultLocale, pageAlternates } from "@/i18n/config";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) return {};

  return {
    alternates: pageAlternates(rawLocale),
  };
}

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = isLocale(rawLocale) ? rawLocale : defaultLocale;
  const { site, contact, social } = await getContent(locale);
  const banners = await getBanners();

  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "NGO",
    name: site.name,
    description: site.description,
    url: site.url,
    logo: `${site.url}${brandAsset("/brand/logo-square-512.png")}`,
    foundingDate: String(site.since),
    address: {
      "@type": "PostalAddress",
      streetAddress: contact.address.lines[0],
      addressLocality: "Sholavaram",
      addressRegion: "Tamil Nadu",
      postalCode: "600067",
      addressCountry: "IN",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: `+91${contact.phones[0].replace(/\s/g, "")}`,
      email: contact.email,
      contactType: "customer service",
    },
    areaServed: [
      "Gudalur, Nilgiris District",
      "Sholavaram, Thiruvallur District",
      "Pulicat",
      "Katpadi, Vellore District",
    ],
    potentialAction: {
      "@type": "DonateAction",
      target: `${site.url}/${locale}/donate`,
    },
    ...(social.length > 0 && { sameAs: social.map((s) => s.href) }),
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.name,
    url: site.url,
  };

  return (
    <>
      <JsonLd data={[organizationJsonLd, websiteJsonLd]} />
      <Hero locale={locale} banners={banners} />
      <WhoWeAre locale={locale} />
      <ImpactStats locale={locale} />
      <OurWork locale={locale} />
      <FeaturedStory locale={locale} />
      <TrustStrip locale={locale} />
      <Journey locale={locale} />
      <News locale={locale} />
      <SocialFeedSections locale={locale} />
      <DonateBand locale={locale} />
    </>
  );
}
