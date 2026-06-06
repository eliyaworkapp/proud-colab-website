import { credibilityStats } from "@/content/landing";

export function CredibilityStripSection() {
  return (
    <section
      aria-label="Credibility highlights"
      className="border-y border-proud-navy/10 bg-proud-cream"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-10 sm:grid-cols-2 sm:gap-10 sm:px-6 lg:px-8">
        {credibilityStats.map((stat) => (
          <div key={stat.label} className="text-center">
            <p className="text-2xl font-extrabold text-proud-navy sm:text-3xl">
              {stat.value}
            </p>
            <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-proud-navy/70 sm:text-sm">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
