"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const navLinks = [
  { href: "#proud-leadership-coaching", label: "Proud Leadership Coaching" },
  { href: "#job-dating", label: "Job Dating" },
  { href: "#for-enterprises", label: "For Enterprises" },
  { href: "#contact", label: "Contact Us" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-proud-dark-blue/10 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="shrink-0">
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

        <Sheet>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="text-proud-dark-blue xl:hidden"
            >
              <Menu className="size-6" />
              <span className="sr-only">Open menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-full sm:max-w-sm">
            <SheetHeader>
              <SheetTitle className="text-left text-proud-dark-blue">
                Menu
              </SheetTitle>
            </SheetHeader>
            <nav aria-label="Mobile" className="mt-6 flex flex-col gap-2">
              {navLinks.map((link) => (
                <SheetClose asChild key={link.href}>
                  <Button
                    variant="ghost"
                    className="h-auto justify-start px-0 py-3 text-sm font-semibold uppercase tracking-wide text-proud-dark-blue hover:bg-transparent hover:text-proud-dark-blue/70"
                    asChild
                  >
                    <Link href={link.href}>{link.label}</Link>
                  </Button>
                </SheetClose>
              ))}
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
