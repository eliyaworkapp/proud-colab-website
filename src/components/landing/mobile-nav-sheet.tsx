"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Menu, X } from "lucide-react";
import { SocialNavLink } from "@/components/landing/social-nav-link";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

export type MobileNavLink = {
  href?: string;
  label: string;
  badge?: string;
  disabled?: boolean;
  icon?: "instagram" | "linkedin";
};

type MobileNavSheetProps = {
  links: MobileNavLink[];
  activeHref?: string;
  /** Breakpoint below which the menu is shown (Tailwind prefix, e.g. "xl" or "lg") */
  menuBreakpoint?: "lg" | "xl";
  className?: string;
  footerLink?: {
    href: string;
    label: string;
  };
  extraFooterLink?: {
    href: string;
    label: string;
  };
};

export function MobileNavSheet({
  links,
  activeHref,
  menuBreakpoint = "xl",
  className,
  footerLink = {
    href: "/education",
    label: "Explore Education Center",
  },
  extraFooterLink,
}: MobileNavSheetProps) {
  const hiddenClass = menuBreakpoint === "lg" ? "lg:hidden" : "xl:hidden";

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className={cn(
            "size-10 rounded-lg text-proud-navy hover:bg-proud-navy/5",
            hiddenClass,
            className
          )}
        >
          <Menu className="size-6" />
          <span className="sr-only">Open menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent
        side="right"
        showCloseButton={false}
        className="flex w-full max-w-[min(100vw,20rem)] flex-col gap-0 border-l border-proud-navy/10 bg-proud-cream p-0 sm:max-w-xs"
      >
        <SheetTitle className="sr-only">Navigation menu</SheetTitle>
        <div className="flex items-center justify-between border-b border-proud-navy/10 px-5 py-4">
          <Link href="/" className="shrink-0">
            <Image
              src="/img/logo.png"
              alt="Proud Co.Lab"
              width={120}
              height={44}
              className="h-9 w-auto"
            />
          </Link>
          <SheetClose asChild>
            <Button
              variant="outline"
              size="icon"
              className="size-10 shrink-0 rounded-lg border-proud-navy/20 bg-white text-proud-navy hover:bg-proud-light-blue"
            >
              <X className="size-5" />
              <span className="sr-only">Close menu</span>
            </Button>
          </SheetClose>
        </div>

        <nav
          aria-label="Mobile navigation"
          className="flex flex-1 flex-col gap-2 overflow-y-auto px-4 py-6"
        >
          <p className="px-2 text-xs font-bold uppercase tracking-[0.15em] text-proud-sage">
            Navigate
          </p>
          <ul className="flex flex-col gap-2">
            {links
              .filter((link) => !link.icon)
              .map((link) => {
                const isActive = link.href ? activeHref === link.href : false;

                if (link.disabled || !link.href) {
                  return (
                    <li key={link.label}>
                      <span className="flex min-h-12 cursor-default items-center justify-between gap-3 rounded-xl border border-proud-navy/10 bg-proud-cream/80 px-4 py-3.5 text-sm font-semibold text-proud-on-cream-disabled">
                        <span className="min-w-0 flex-1 whitespace-nowrap leading-snug uppercase tracking-wide">
                          {link.label}
                          {link.badge ? (
                            <span className="ml-1.5 font-semibold normal-case tracking-normal text-proud-sage">
                              ({link.badge})
                            </span>
                          ) : null}
                        </span>
                      </span>
                    </li>
                  );
                }

                return (
                  <li key={link.href}>
                    <SheetClose asChild>
                      <Link
                        href={link.href}
                        className={cn(
                          "flex min-h-12 items-center justify-between gap-3 rounded-xl border px-4 py-3.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-proud-focus-ring",
                          isActive
                            ? "border-proud-sage/40 bg-proud-sage/10 text-proud-sage"
                            : "border-proud-navy/10 bg-white text-proud-navy hover:border-proud-sage/30 hover:bg-proud-light-blue"
                        )}
                      >
                        <span className="min-w-0 flex-1 whitespace-nowrap leading-snug uppercase tracking-wide">
                          {link.label}
                          {link.badge ? (
                            <span className="ml-1.5 font-semibold normal-case tracking-normal text-proud-sage">
                              ({link.badge})
                            </span>
                          ) : null}
                        </span>
                        <ChevronRight
                          className={cn(
                            "size-4 shrink-0 opacity-60",
                            isActive && "text-proud-sage opacity-100"
                          )}
                          aria-hidden
                        />
                      </Link>
                    </SheetClose>
                  </li>
                );
              })}
          </ul>

          {links.some((link) => link.icon) ? (
            <div className="mt-4 flex justify-center gap-3 px-2">
              {links
                .filter(
                  (
                    link
                  ): link is MobileNavLink & {
                    href: string;
                    icon: "instagram" | "linkedin";
                  } => Boolean(link.icon && link.href)
                )
                .map((link) => (
                  <SheetClose key={link.href} asChild>
                    <SocialNavLink
                      href={link.href}
                      label={link.label}
                      icon={link.icon}
                      className="size-11 border border-proud-navy/10 bg-white hover:bg-proud-light-blue"
                    />
                  </SheetClose>
                ))}
            </div>
          ) : null}
        </nav>

        {extraFooterLink || footerLink ? (
          <div className="mt-auto flex flex-col gap-3 border-t border-proud-navy/10 px-4 py-5">
            {extraFooterLink ? (
              <SheetClose asChild>
                <Button variant="proud" size="cta" className="w-full" asChild>
                  <Link href={extraFooterLink.href}>
                    {extraFooterLink.label}
                  </Link>
                </Button>
              </SheetClose>
            ) : null}
            {footerLink ? (
              <SheetClose asChild>
                <Button
                  variant="outline"
                  size="cta"
                  className="w-full border-proud-navy bg-proud-navy font-bold uppercase tracking-wide text-proud-gold-accessible hover:bg-proud-navy/90 hover:text-proud-gold-accessible"
                  asChild
                >
                  <Link href={footerLink.href}>{footerLink.label}</Link>
                </Button>
              </SheetClose>
            ) : null}
          </div>
        ) : null}
      </SheetContent>
    </Sheet>
  );
}
