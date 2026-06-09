import type { SiteContent } from "@/content";

export function CredibilityStripSection({ content }: { content: SiteContent }) {
  const { credibilityStats, chromeContent } = content;

  return (
    <section className="bg-proud-cream">
      <h2 className="sr-only">{chromeContent.aria.credibilityHighlights}</h2>
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-10 sm:px-6 sm:py-12 lg:grid-cols-4 lg:gap-8 lg:px-8">
        {credibilityStats.map((stat) => (
          <div key={stat.value} className="text-center">
            <p className="text-xl font-extrabold text-proud-navy sm:text-2xl">
              {stat.value}
            </p>
            <p className="mt-1 text-xs leading-snug text-proud-text-muted sm:text-sm">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
