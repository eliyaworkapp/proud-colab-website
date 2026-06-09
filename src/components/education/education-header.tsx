"use client";

import Image from "next/image";
import { LocaleSwitcher } from "@/components/locale-switcher";
import { MobileNavSheet } from "@/components/landing/mobile-nav-sheet";
import { SocialNavLink } from "@/components/landing/social-nav-link";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import type { SiteContent } from "@/content";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

function getNavHref(link: SiteContent["siteNavLinks"][number]): string | undefined {
  return "href" in link && typeof link.href === "string" ? link.href : undefined;
}

function NavStatusNote({ children }: { children: string }) {
  return (
    <span className="ml-1.5 font-semibold normal-case tracking-normal text-proud-sage">
      ({children})
    </span>
  );
}

export function EducationHeader({ content }: { content: SiteContent }) {
  const { siteNavCta, siteNavLinks, siteSocialLinks, chromeContent } = content;
  const pathname = usePathname();

  const mobileLinks = [
    ...siteNavLinks.map((link) => {
      const href = getNavHref(link);
      return {
        ...(href ? { href } : {}),
        label: link.label,
        badge: "badge" in link ? link.badge : undefined,
        disabled: "disabled" in link ? link.disabled : undefined,
      };
    }),
    ...siteSocialLinks.map((link) => ({
      href: link.href,
      label: link.label,
      icon: link.icon,
    })),
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-proud-navy/10 bg-proud-cream/95 backdrop-blur-sm supports-[backdrop-filter]:bg-proud-cream/90">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 sm:py-4 lg:px-8">
        <Link
          href="/"
          aria-label={chromeContent.aria.home}
          className="min-w-0 shrink-0 rounded-md focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-proud-focus-ring"
        >
          <Image
            src="/img/logo.png"
            alt=""
            width={140}
            height={52}
            priority
            className="h-10 w-auto sm:h-12"
          />
        </Link>

        <nav aria-label={chromeContent.aria.mainNavigation} className="hidden lg:block">
          <NavigationMenu viewport={false}>
            <NavigationMenuList className="gap-6">
              {siteNavLinks.map((link) => {
                const href = getNavHref(link);
                const isDisabled = "disabled" in link && link.disabled;
                const isActive =
                  href != null &&
                  !href.startsWith("http") &&
                  !href.startsWith("#") &&
                  pathname === href;

                const label = (
                  <span className="whitespace-nowrap">
                    {link.label}
                    {"badge" in link ? (
                      <NavStatusNote>{link.badge}</NavStatusNote>
                    ) : null}
                  </span>
                );

                return (
                  <NavigationMenuItem key={link.label}>
                    {isDisabled ? (
                      <span className="inline-flex cursor-default flex-nowrap items-center text-xs font-semibold uppercase tracking-wide text-proud-on-cream-disabled lg:text-sm">
                        {label}
                      </span>
                    ) : href ? (
                      <NavigationMenuLink asChild>
                        <Link
                          href={href}
                          className={cn(
                            "inline-flex flex-nowrap items-center rounded-md bg-transparent px-1 py-1 text-xs font-semibold uppercase tracking-wide hover:bg-transparent lg:text-sm focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-proud-focus-ring",
                            isActive
                              ? "text-proud-sage"
                              : "text-proud-navy hover:text-proud-text-muted"
                          )}
                        >
                          {label}
                        </Link>
                      </NavigationMenuLink>
                    ) : null}
                  </NavigationMenuItem>
                );
              })}
              <NavigationMenuItem>
                <div
                  role="group"
                  aria-label={chromeContent.aria.socialMedia}
                  className="flex items-center gap-0.5"
                >
                  {siteSocialLinks.map((link) => (
                    <SocialNavLink
                      key={link.href}
                      href={link.href}
                      label={link.label}
                      icon={link.icon}
                      opensInNewTabLabel={chromeContent.aria.opensInNewTab}
                    />
                  ))}
                </div>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <LocaleSwitcher className="text-proud-navy" />
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink asChild>
                  <Link
                    href={siteNavCta.href}
                    className="rounded-full bg-proud-navy px-5 py-2.5 text-xs font-bold uppercase tracking-wide text-proud-gold-accessible hover:bg-proud-navy/90 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-proud-focus-ring lg:text-sm"
                  >
                    {siteNavCta.label}
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </nav>

        <div className="flex items-center gap-2 lg:hidden">
          <LocaleSwitcher className="text-proud-navy" />
          <MobileNavSheet
            links={mobileLinks}
            activeHref={pathname}
            menuBreakpoint="lg"
            chrome={chromeContent}
            footerLink={{
              href: siteNavCta.href,
              label: siteNavCta.label,
            }}
          />
        </div>
      </div>
    </header>
  );
}
