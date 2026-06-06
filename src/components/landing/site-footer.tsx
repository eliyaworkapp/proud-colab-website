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
              <li key={link.label}>
                {"disabled" in link && link.disabled ? (
                  <span className="cursor-default text-sm text-proud-on-navy-disabled">
                    {link.label}{" "}
                    <span className="font-normal normal-case">(coming soon)</span>
                  </span>
                ) : "href" in link ? (
                  <Link
                    href={link.href}
                    className="rounded-sm text-sm text-proud-on-navy-muted underline-offset-4 hover:text-proud-gold-accessible hover:underline focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-proud-focus-ring"
                  >
                    {link.label}
                  </Link>
                ) : null}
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
                    className="rounded-sm text-sm text-proud-on-navy-muted underline-offset-4 hover:text-proud-gold-accessible hover:underline focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-proud-focus-ring"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            <li>
              <a
                href={`mailto:${footerContent.email}`}
                className="rounded-sm text-sm text-proud-on-navy-muted underline-offset-4 hover:text-proud-gold-accessible hover:underline focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-proud-focus-ring"
              >
                Contact
              </a>
            </li>
          </ul>
        </nav>

        <p className="mt-8 border-t border-white/10 pt-6 text-xs text-proud-on-navy-muted">
          © {new Date().getFullYear()} Proud Co.Lab · {footerContent.location} ·{" "}
          <a
            href="https://proudcolab.com"
            className="rounded-sm underline-offset-4 hover:text-proud-gold-accessible hover:underline focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-proud-focus-ring"
          >
            proudcolab.com
          </a>{" "}
          · {footerContent.tagline}
        </p>
      </div>
    </footer>
  );
}
