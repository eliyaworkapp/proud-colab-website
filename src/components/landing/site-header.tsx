"use client";

import Image from "next/image";
import Link from "next/link";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import { MobileNavSheet } from "@/components/landing/mobile-nav-sheet";

const navLinks = [
  { href: "/education", label: "Education Center" },
  { href: "#proud-leadership-coaching", label: "Proud Leadership Coaching" },
  { href: "#job-dating", label: "Job Dating" },
  { href: "#for-enterprises", label: "For Enterprises" },
  { href: "#contact", label: "Contact Us" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-proud-dark-blue/10 bg-white/95 backdrop-blur-sm supports-[backdrop-filter]:bg-white/90">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 sm:py-4 lg:px-8">
        <Link href="/" className="min-w-0 shrink-0">
          <Image
            src="/img/logo.png"
            alt="Proud Co Lab"
            width={140}
            height={52}
            priority
            className="h-10 w-auto sm:h-12"
          />
        </Link>

        <NavigationMenu viewport={false} className="hidden xl:flex">
          <NavigationMenuList className="gap-6 xl:gap-8">
            {navLinks.map((link) => (
              <NavigationMenuItem key={link.href}>
                <NavigationMenuLink asChild>
                  <Link
                    href={link.href}
                    className="bg-transparent px-0 py-0 text-xs font-semibold uppercase tracking-wide text-proud-dark-blue hover:bg-transparent hover:text-proud-dark-blue/70 focus:bg-transparent focus:text-proud-dark-blue xl:text-sm"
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
          menuBreakpoint="xl"
          className="text-proud-dark-blue hover:bg-proud-dark-blue/5"
        />
      </div>
    </header>
  );
}
