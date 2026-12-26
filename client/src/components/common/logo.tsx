"use client";

import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { brandAsset } from "@/lib/brand";
import { useLocaleContent } from "@/components/providers/site-settings-provider";
import { defaultLocale, localeHref, type Locale } from "@/i18n/config";

export function Logo({
  variant = "on-light",
  className,
  href,
  locale = defaultLocale,
}: {
  variant?: "on-light" | "on-dark";
  className?: string;
  href?: string;
  locale?: Locale;
}) {
  const { site } = useLocaleContent(locale);

  return (
    <Link
      href={href ?? localeHref(locale, "/")}
      className={cn(
        "font-heading inline-flex items-center gap-2 text-lg font-semibold",
        variant === "on-light" ? "text-navy-900" : "text-cream",
        className
      )}
    >
      <Image
        src={brandAsset("/brand/logo-mark.png")}
        alt=""
        width={128}
        height={128}
        className="size-9 shrink-0 rounded-lg object-cover"
        priority
      />
      {site.shortName}
    </Link>
  );
}
