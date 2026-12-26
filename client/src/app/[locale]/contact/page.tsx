import type { Metadata } from "next";
import { Landmark, Mail, MapPin, Phone } from "lucide-react";
import { Section } from "@/components/common/section";
import { PageHero } from "@/components/common/page-hero";
import { InquiryForm } from "@/components/common/inquiry-form";
import { Reveal } from "@/components/motion/reveal";
import { JsonLd } from "@/components/common/json-ld";
import { getContent } from "@/content/dynamic";
import { isLocale, defaultLocale, pageAlternates } from "@/i18n/config";
import { breadcrumbJsonLd, webPageJsonLd } from "@/lib/seo";

const PATH = "/contact";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = isLocale(rawLocale) ? rawLocale : defaultLocale;
  const { pageHeaders } = await getContent(locale);
  return {
    title: pageHeaders.contact.title,
    description: pageHeaders.contact.description,
    alternates: pageAlternates(locale, PATH),
    openGraph: {
      title: pageHeaders.contact.title,
      description: pageHeaders.contact.description,
    },
    twitter: {
      title: pageHeaders.contact.title,
      description: pageHeaders.contact.description,
    },
  };
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = isLocale(rawLocale) ? rawLocale : defaultLocale;
  const { contact, donateVerse, pageHeaders, img, bankDetails, site } =
    await getContent(locale);
  const hasBankDetails = Object.values(bankDetails).some(
    (value) => value.trim() !== ""
  );

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd(site.url, locale, [
            { name: "Home", path: "" },
            { name: pageHeaders.contact.title, path: PATH },
          ]),
          webPageJsonLd(
            site.url,
            locale,
            PATH,
            pageHeaders.contact.title,
            pageHeaders.contact.description
          ),
        ]}
      />
      <PageHero
        eyebrow={pageHeaders.contact.eyebrow}
        title={pageHeaders.contact.title}
        description={`“${donateVerse.text}” — ${donateVerse.reference}`}
        image={img.heroBg}
      />
      <Section>
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="space-y-8">
            <Reveal className="border-navy-900/10 bg-card rounded-2xl border p-6">
              <h2 className="font-heading text-navy-900 text-lg font-medium">
                {contact.address.label}
              </h2>
              <address className="text-muted-foreground mt-4 space-y-3 text-sm not-italic">
                <p className="flex items-start gap-2">
                  <MapPin className="text-navy-600 mt-0.5 size-4 shrink-0" />
                  {contact.address.lines.join(", ")}
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="text-navy-600 size-4 shrink-0" />
                  <a href={`tel:+91${contact.phones[0].replace(/\s/g, "")}`}>
                    {contact.phones.join(" / ")}
                  </a>
                </p>
                <p className="flex items-center gap-2">
                  <Mail className="text-navy-600 size-4 shrink-0" />
                  <a href={`mailto:${contact.email}`}>{contact.email}</a>
                </p>
              </address>
            </Reveal>

            <Reveal
              delay={0.1}
              className="border-navy-900/10 bg-card rounded-2xl border p-6"
            >
              <h2 className="font-heading text-navy-900 text-lg font-medium">
                {contact.secondaryAddress.label}
              </h2>
              <address className="text-muted-foreground mt-4 space-y-3 text-sm not-italic">
                <p className="flex items-start gap-2">
                  <MapPin className="text-navy-600 mt-0.5 size-4 shrink-0" />
                  {contact.secondaryAddress.lines.join(", ")}
                </p>
              </address>
            </Reveal>

            {hasBankDetails && (
              <Reveal
                delay={0.15}
                className="border-navy-900/10 bg-card rounded-2xl border p-6"
              >
                <h2 className="font-heading text-navy-900 flex items-center gap-2 text-lg font-medium">
                  <Landmark className="text-navy-600 size-4 shrink-0" />
                  Bank transfer details
                </h2>
                <dl className="text-muted-foreground mt-4 space-y-2 text-sm">
                  {bankDetails.accountName && (
                    <BankDetailRow
                      label="Account name"
                      value={bankDetails.accountName}
                    />
                  )}
                  {bankDetails.accountNumber && (
                    <BankDetailRow
                      label="Account number"
                      value={bankDetails.accountNumber}
                    />
                  )}
                  {bankDetails.bankName && (
                    <BankDetailRow label="Bank" value={bankDetails.bankName} />
                  )}
                  {bankDetails.branch && (
                    <BankDetailRow label="Branch" value={bankDetails.branch} />
                  )}
                  {bankDetails.ifsc && (
                    <BankDetailRow label="IFSC" value={bankDetails.ifsc} />
                  )}
                  {bankDetails.upiId && (
                    <BankDetailRow label="UPI ID" value={bankDetails.upiId} />
                  )}
                </dl>
              </Reveal>
            )}
          </div>

          <Reveal delay={0.15}>
            <InquiryForm locale={locale} fixedType="contact" />
          </Reveal>
        </div>
      </Section>
    </>
  );
}

function BankDetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <dt className="shrink-0">{label}</dt>
      <dd className="text-navy-900 text-right font-medium">{value}</dd>
    </div>
  );
}
