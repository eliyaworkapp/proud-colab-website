"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import { MobileNavSheet } from "@/components/landing/mobile-nav-sheet";
import { SocialNavLink } from "@/components/landing/social-nav-link";
import { siteNavConferenceCta, siteNavLinks, siteSocialLinks } from "@/content/landing";
import { cn } from "@/lib/utils";

function getNavHref(link: (typeof siteNavLinks)[number]): string | undefined {
  return "href" in link && typeof link.href === "string" ? link.href : undefined;
}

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

function NavStatusNote({ children }: { children: string }) {
  return (
    <span className="ml-1.5 font-semibold normal-case tracking-normal text-proud-sage">
      ({children})
    </span>
  );
}

export function EducationHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-proud-navy/10 bg-proud-cream/95 backdrop-blur-sm supports-[backdrop-filter]:bg-proud-cream/90">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 sm:py-4 lg:px-8">
        <Link
          href="/"
          aria-label="Proud Co.Lab home"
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

        <nav aria-label="Main navigation" className="hidden lg:block">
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
                aria-label="Social media"
                className="flex items-center gap-0.5"
              >
                {siteSocialLinks.map((link) => (
                  <SocialNavLink
                    key={link.href}
                    href={link.href}
                    label={link.label}
                    icon={link.icon}
                  />
                ))}
              </div>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuLink asChild>
                <Link
                  href={siteNavConferenceCta.href}
                  className={cn(
                    "rounded-full bg-proud-yellow px-5 py-2.5 text-xs font-bold uppercase tracking-wide text-proud-dark-blue hover:bg-proud-yellow/90 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-proud-focus-ring lg:text-sm",
                    pathname === siteNavConferenceCta.href && "ring-2 ring-proud-sage ring-offset-2"
                  )}
                >
                  {siteNavConferenceCta.label}
                </Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
        </nav>

        <MobileNavSheet
          links={mobileLinks}
          activeHref={pathname}
          menuBreakpoint="lg"
          footerLink={{
            href: siteNavConferenceCta.href,
            label: siteNavConferenceCta.label,
          }}
        />
      </div>
    </header>
  );
}
