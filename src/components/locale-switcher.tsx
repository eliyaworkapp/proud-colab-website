"use client";

import { useParams } from "next/navigation";
import { Link, usePathname } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { cn } from "@/lib/utils";

export function LocaleSwitcher({ className }: { className?: string }) {
  const pathname = usePathname();
  const params = useParams();
  const currentLocale = params.locale as Locale;

  return (
    <div
      className={cn("flex items-center gap-1 text-xs font-bold uppercase", className)}
      role="group"
      aria-label="Language"
    >
      {routing.locales.map((locale, index) => (
        <span key={locale} className="flex items-center gap-1">
          {index > 0 ? (
            <span className="font-normal text-proud-text-subtle" aria-hidden>
              |
            </span>
          ) : null}
          <Link
            href={pathname}
            locale={locale}
            className={cn(
              "rounded px-1.5 py-0.5 transition-colors focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-proud-focus-ring",
              currentLocale === locale
                ? "text-proud-sage"
                : "text-proud-navy/60 hover:text-proud-navy"
            )}
            aria-current={currentLocale === locale ? "true" : undefined}
          >
            {locale.toUpperCase()}
          </Link>
        </span>
      ))}
    </div>
  );
}
