"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

type NavItem = {
  href: string;
  label: string;
  exact?: boolean;
};

const navItems: NavItem[] = [
  { href: "/", label: "Home", exact: true },
  { href: "/testimonials", label: "Testimonials" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact us" },
  { href: "/privacy", label: "Privacy Policy" },
];

const PrimaryNavigation = () => {
  const pathname = usePathname();

  return (
    <nav aria-label="Primary" className="w-1/2">
      <div>
        <ul className="flex items-center justify-between md:justify-around gap-4 md:gap-8 px-4 md:px-8 py-3 overflow-x-auto">
          {navItems.map((item) => {
            const isActive = item.exact
              ? pathname === item.href
              : pathname?.startsWith(item.href);

            return (
              <li key={item.href} className="shrink-0">
                <Link
                  href={item.href}
                  className={cn(
                    "text-base md:text-lg font-medium transition-colors",
                    isActive
                      ? "text-pink-600"
                      : "text-foreground hover:text-pink-600"
                  )}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
};

export default PrimaryNavigation;
