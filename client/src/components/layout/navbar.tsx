"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ButtonLink } from "@/components/common/button-link";
import { Logo } from "@/components/common/logo";
import { ThemeToggle } from "@/components/common/theme-toggle";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";
import { useLocaleContent } from "@/components/providers/site-settings-provider";
import { localeHref } from "@/i18n/config";
import { useLocale } from "@/i18n/use-locale";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const locale = useLocale();
  const { nav, pillarLinks, site, common } = useLocaleContent(locale);
  const transparent = !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (pathname.startsWith("/admin")) return null;

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className={cn(
        "fixed top-0 z-50 w-full border-b transition-all duration-300",
        transparent
          ? "border-transparent bg-transparent"
          : "border-navy-900/10 bg-cream/90 shadow-sm backdrop-blur-md"
      )}
    >
      <div
        className={cn(
          "container-site flex items-center justify-between transition-all duration-300",
          scrolled ? "py-3" : "py-5"
        )}
      >
        <Logo variant={transparent ? "on-dark" : "on-light"} locale={locale} />

        <nav
          className="hidden items-center gap-1 lg:flex"
          aria-label={common.primaryNav}
        >
          <NavigationMenu>
            <NavigationMenuList>
              {nav.map((item) =>
                item.href === "/our-work" ? (
                  <NavigationMenuItem key={item.href}>
                    <NavigationMenuTrigger
                      className={cn(
                        "h-9 rounded-lg bg-transparent px-4 text-sm font-medium",
                        transparent
                          ? "text-cream hover:bg-cream/10 data-[state=open]:bg-cream/10"
                          : "text-navy-900 hover:bg-muted dark:hover:bg-muted/50 data-[state=open]:bg-muted dark:data-[state=open]:bg-muted/50"
                      )}
                    >
                      {common.ourWorkMenu}
                    </NavigationMenuTrigger>
                    <NavigationMenuContent>
                      <ul className="grid w-[320px] gap-1 p-3">
                        {pillarLinks.map((pillar) => (
                          <li key={pillar.href}>
                            <NavigationMenuLink
                              asChild
                              className="bg-transparent p-0 hover:bg-transparent focus:bg-transparent data-active:bg-transparent data-active:hover:bg-transparent data-active:focus:bg-transparent"
                            >
                              <Link
                                href={localeHref(locale, pillar.href)}
                                className="hover:bg-navy-50 block rounded-lg p-3 transition-colors"
                              >
                                <span className="text-navy-900 block text-sm font-medium">
                                  {pillar.label}
                                </span>
                                <span className="text-muted-foreground mt-0.5 block text-xs">
                                  {pillar.description}
                                </span>
                              </Link>
                            </NavigationMenuLink>
                          </li>
                        ))}
                        <li>
                          <NavigationMenuLink
                            asChild
                            className="bg-transparent p-0 hover:bg-transparent focus:bg-transparent data-active:bg-transparent data-active:hover:bg-transparent data-active:focus:bg-transparent"
                          >
                            <Link
                              href={localeHref(locale, "/our-work")}
                              className="hover:bg-navy-50 text-gold-600 block rounded-lg p-3 text-sm font-semibold"
                            >
                              {common.viewAllProgrammes} &rarr;
                            </Link>
                          </NavigationMenuLink>
                        </li>
                      </ul>
                    </NavigationMenuContent>
                  </NavigationMenuItem>
                ) : (
                  <NavigationMenuItem key={item.href}>
                    <NavigationMenuLink
                      asChild
                      className="bg-transparent p-0 hover:bg-transparent focus:bg-transparent data-active:bg-transparent data-active:hover:bg-transparent data-active:focus:bg-transparent"
                    >
                      <Link
                        href={localeHref(locale, item.href)}
                        className={cn(
                          "inline-flex h-9 items-center rounded-lg px-4 text-sm font-medium transition-colors",
                          transparent
                            ? "text-cream hover:bg-cream/10"
                            : "text-navy-900 hover:bg-muted dark:hover:bg-muted/50"
                        )}
                      >
                        {item.label}
                      </Link>
                    </NavigationMenuLink>
                  </NavigationMenuItem>
                )
              )}
            </NavigationMenuList>
          </NavigationMenu>
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <ThemeToggle
            className={
              transparent ? "text-cream hover:bg-cream/10 hover:text-cream" : ""
            }
          />
          <ButtonLink
            href={localeHref(locale, "/donate")}
            variant="donate"
            size="sm"
          >
            {common.donate}
          </ButtonLink>
        </div>

        <div className="flex items-center gap-1 lg:hidden">
          <ThemeToggle
            className={
              transparent ? "text-cream hover:bg-cream/10 hover:text-cream" : ""
            }
          />
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className={
                  transparent
                    ? "text-cream hover:bg-cream/10 hover:text-cream"
                    : ""
                }
                aria-label={common.openMenu}
              >
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[360px]">
              <SheetHeader>
                <SheetTitle className="font-heading text-navy-900">
                  {site.shortName}
                </SheetTitle>
              </SheetHeader>
              <nav
                className="flex flex-col gap-1 px-4 pb-6"
                aria-label={common.mobileNav}
              >
                {nav.map((item) => (
                  <SheetClose asChild key={item.href}>
                    <Link
                      href={localeHref(locale, item.href)}
                      className="hover:bg-navy-50 text-navy-900 rounded-lg px-3 py-2.5 text-base font-medium"
                    >
                      {item.label}
                    </Link>
                  </SheetClose>
                ))}
                <div className="border-navy-900/10 mt-2 border-t pt-2">
                  <p className="text-muted-foreground px-3 pb-1 text-xs font-semibold tracking-wide uppercase">
                    {common.ourWorkMenu}
                  </p>
                  {pillarLinks.map((pillar) => (
                    <SheetClose asChild key={pillar.href}>
                      <Link
                        href={localeHref(locale, pillar.href)}
                        className="hover:bg-navy-50 text-navy-800 block rounded-lg px-3 py-2 text-sm"
                      >
                        {pillar.label}
                      </Link>
                    </SheetClose>
                  ))}
                </div>
                <div className="mt-4 flex flex-col gap-2">
                  <SheetClose asChild>
                    <ButtonLink
                      href={localeHref(locale, "/donate")}
                      variant="donate"
                    >
                      {common.donate}
                    </ButtonLink>
                  </SheetClose>
                  <SheetClose asChild>
                    <ButtonLink
                      href={localeHref(locale, "/get-involved")}
                      variant="outline"
                    >
                      {common.volunteer}
                    </ButtonLink>
                  </SheetClose>
                </div>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </motion.header>
  );
}
