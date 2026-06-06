import Link from "next/link";
import { footerContent } from "@/content/landing";
import { footerPolicyLinks } from "@/content/policies";

export function SiteFooter() {
  return (
    <footer className="bg-proud-navy text-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <nav
          aria-label="Footer navigation"
          className="flex flex-col flex-wrap gap-6 sm:flex-row sm:items-center sm:justify-between"
        >
          <ul className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-6 sm:gap-y-2">
            {footerContent.productLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-white/90 underline-offset-4 hover:text-proud-gold hover:underline"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            {footerPolicyLinks
              .filter((link) =>
                ["Privacy Policy", "DEI Policy"].includes(link.label)
              )
              .map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/90 underline-offset-4 hover:text-proud-gold hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            <li>
              <a
                href={`mailto:${footerContent.email}`}
                className="text-sm text-white/90 underline-offset-4 hover:text-proud-gold hover:underline"
              >
                Contact
              </a>
            </li>
          </ul>
        </nav>

        <p className="mt-8 border-t border-white/10 pt-6 text-xs text-white/60">
          © {new Date().getFullYear()} Proud Co.Lab · {footerContent.location} ·{" "}
          <a
            href="https://proudcolab.com"
            className="underline-offset-4 hover:text-proud-gold hover:underline"
          >
            proudcolab.com
          </a>{" "}
          · {footerContent.tagline}
        </p>
      </div>
    </footer>
  );
}
