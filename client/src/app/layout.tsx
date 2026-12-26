import type { Metadata } from "next";
import "./globals.css";
import { ThemeScript } from "@/components/providers/theme-script";
import { LocaleScript } from "@/components/providers/locale-script";
import { GoogleAnalytics } from "@/components/providers/google-analytics";
import { SmoothScrollProvider } from "@/components/providers/smooth-scroll-provider";
import { SiteSettingsProvider } from "@/components/providers/site-settings-provider";
import { LoadingScreen } from "@/components/providers/loading-screen";
import { SkipLink } from "@/components/layout/skip-link";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { StickyDonateBar } from "@/components/layout/sticky-donate-bar";
import { WhatsAppButton } from "@/components/layout/whatsapp-button";
import { BackToTopButton } from "@/components/layout/back-to-top-button";
import { site } from "@/content/site";
import { getSiteSettings } from "@/lib/site-settings";
import { brandAsset } from "@/lib/brand";

export async function generateMetadata(): Promise<Metadata> {
  const { en } = await getSiteSettings();

  return {
    metadataBase: new URL(site.url),
    title: {
      default: `${en.name} — ${en.tagline}`,
      template: `%s | ${en.shortName}`,
    },
    description: en.description,
    keywords: [
      "NGO in Thiruvallur",
      "charitable trust Sholavaram",
      "tribal welfare Gudalur Nilgiris",
      "donate to NGO Tamil Nadu",
    ],
    alternates: {
      canonical: "/",
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: site.url,
      title: en.name,
      description: en.description,
      siteName: en.shortName,
      images: [
        {
          url: brandAsset("/brand/logo-square-512.png"),
          width: 512,
          height: 512,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: en.name,
      description: en.description,
      images: [brandAsset("/brand/logo-square-512.png")],
    },
    ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION && {
      verification: {
        google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
      },
    }),
  };
}

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f8fb" },
    { media: "(prefers-color-scheme: dark)", color: "#060e20" },
  ],
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const settings = await getSiteSettings();

  return (
    <html
      lang="en"
      className="h-full font-sans antialiased"
      suppressHydrationWarning
    >
      <head>
        <ThemeScript />
        <LocaleScript />
        <GoogleAnalytics />
      </head>
      <body
        className="bg-background text-foreground flex min-h-full flex-col"
        suppressHydrationWarning
      >
        <SiteSettingsProvider settings={settings}>
          <LoadingScreen />
          <SkipLink />
          <SmoothScrollProvider>
            <Navbar />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <Footer />
            <StickyDonateBar />
            <WhatsAppButton />
            <BackToTopButton />
          </SmoothScrollProvider>
        </SiteSettingsProvider>
      </body>
    </html>
  );
}
