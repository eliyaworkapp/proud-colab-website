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
import { siteNavCta, siteNavLinks } from "@/content/landing";
import { cn } from "@/lib/utils";

const homeLink = { href: "/", label: "Home" };

const mobileLinks = [
  homeLink,
  ...siteNavLinks.map((link) => ({
    href: link.href,
    label: "badge" in link ? `${link.label} (${link.badge})` : link.label,
  })),
];

export function EducationHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-proud-navy/10 bg-proud-cream/95 backdrop-blur-sm supports-[backdrop-filter]:bg-proud-cream/90">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 sm:py-4 lg:px-8">
        <Link href="/" className="min-w-0 shrink-0">
          <Image
            src="/img/logo.png"
            alt="Proud Co.Lab"
            width={140}
            height={52}
            priority
            className="h-10 w-auto sm:h-12"
          />
        </Link>

        <NavigationMenu viewport={false} className="hidden lg:flex">
          <NavigationMenuList className="gap-6">
            {siteNavLinks.map((link) => {
              const isActive =
                !link.href.startsWith("http") &&
                !link.href.startsWith("#") &&
                pathname === link.href;

              return (
                <NavigationMenuItem key={link.href}>
                  <NavigationMenuLink asChild>
                    <Link
                      href={link.href}
                      target={"external" in link ? "_blank" : undefined}
                      rel={
                        "external" in link ? "noopener noreferrer" : undefined
                      }
                      className={cn(
                        "bg-transparent px-0 py-0 text-xs font-semibold uppercase tracking-wide hover:bg-transparent focus:bg-transparent lg:text-sm",
                        isActive
                          ? "text-proud-sage"
                          : "text-proud-navy hover:text-proud-navy/70"
                      )}
                    >
                      {link.label}
                      {"badge" in link ? (
                        <span className="ml-1.5 text-[10px] font-bold normal-case text-proud-sage">
                          ({link.badge})
                        </span>
                      ) : null}
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
              );
            })}
            <NavigationMenuItem>
              <NavigationMenuLink asChild>
                <Link
                  href={siteNavCta.href}
                  className="rounded-full bg-proud-navy px-5 py-2.5 text-xs font-bold uppercase tracking-wide text-proud-gold hover:bg-proud-navy/90 lg:text-sm"
                >
                  {siteNavCta.label}
                </Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>

        <MobileNavSheet
          links={mobileLinks}
          activeHref={pathname}
          menuBreakpoint="lg"
          footerLink={{
            href: siteNavCta.href,
            label: siteNavCta.label,
          }}
        />
      </div>
    </header>
  );
}
