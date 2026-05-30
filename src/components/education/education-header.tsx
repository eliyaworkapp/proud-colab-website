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
import { educationNavLinks } from "@/content/education";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Home" },
  ...educationNavLinks,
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
            {navLinks.map((link) => (
              <NavigationMenuItem key={link.href}>
                <NavigationMenuLink asChild>
                  <Link
                    href={link.href}
                    className={cn(
                      "bg-transparent px-0 py-0 text-xs font-semibold uppercase tracking-wide hover:bg-transparent focus:bg-transparent lg:text-sm",
                      pathname === link.href
                        ? "text-proud-sage"
                        : "text-proud-navy hover:text-proud-navy/70"
                    )}
                  >
                    {link.label}
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>

        <MobileNavSheet
          links={navLinks}
          activeHref={pathname}
          menuBreakpoint="lg"
          footerLink={{
            href: "mailto:hello@proudcolab.com",
            label: "Talk to us",
          }}
        />
      </div>
    </header>
  );
}
