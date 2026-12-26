"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/common/logo";
import { SocialIcons } from "@/components/common/social-icons";
import { useLocaleContent } from "@/components/providers/site-settings-provider";
import { localeHref, type Locale } from "@/i18n/config";
import { useLocale } from "@/i18n/use-locale";

export function Footer() {
  const pathname = usePathname();
  const locale = useLocale();
  const { site, contact, footerNav, social } = useLocaleContent(locale);
  const year = new Date().getFullYear();

  if (pathname.startsWith("/admin")) return null;

  return (
    <footer className="border-navy-900/10 bg-navy-950 text-cream border-t">
      <div className="container-site py-14 sm:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Logo variant="on-dark" locale={locale} />
            <p className="text-gold-400 mt-3 text-sm font-medium tracking-wide">
              {site.tagline}
            </p>
            <p className="text-cream/70 mt-4 max-w-sm text-sm leading-relaxed">
              {site.description}
            </p>
            <SocialIcons links={[...social]} className="mt-5" />
          </div>

          <FooterColumn
            title={footerNav.exploreTitle}
            links={footerNav.explore}
            locale={locale}
          />
          <FooterColumn
            title={footerNav.involveTitle}
            links={footerNav.involve}
            locale={locale}
          />

          <div>
            <h3 className="text-cream/90 text-sm font-semibold tracking-wide uppercase">
              {footerNav.contactTitle}
            </h3>
            <address className="text-cream/70 mt-4 space-y-3 text-sm not-italic">
              <p className="flex items-start gap-2">
                <MapPin className="text-gold-400 mt-0.5 size-4 shrink-0" />
                <span>{contact.address.lines.join(", ")}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="text-gold-400 size-4 shrink-0" />
                <a
                  href={`tel:+91${contact.phones[0].replace(/\s/g, "")}`}
                  className="hover:text-cream"
                >
                  {contact.phones.join(" / ")}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="text-gold-400 size-4 shrink-0" />
                <a
                  href={`mailto:${contact.email}`}
                  className="hover:text-cream"
                >
                  {contact.email}
                </a>
              </p>
            </address>
          </div>
        </div>

        <div className="border-cream/10 text-cream/60 mt-12 flex flex-col gap-4 border-t pt-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {site.shortName}. All rights reserved.{" "}
            <span className="text-gold-400/80 italic">
              {site.actionTagline}
            </span>
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            {footerNav.legal.map((item) => (
              <Link
                key={item.href}
                href={localeHref(locale, item.href)}
                className="hover:text-cream"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
  locale,
}: {
  title: string;
  links: readonly { label: string; href: string }[];
  locale: Locale;
}) {
  return (
    <div>
      <h3 className="text-cream/90 text-sm font-semibold tracking-wide uppercase">
        {title}
      </h3>
      <ul className="text-cream/70 mt-4 space-y-2.5 text-sm">
        {links.map((link) => (
          <li key={link.label}>
            <Link
              href={localeHref(locale, link.href)}
              className="hover:text-cream"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
