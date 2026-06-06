import Link from "next/link";
import { whyProudContent } from "@/content/landing";
import { cn } from "@/lib/utils";

export function WhyProudSection() {
  return (
    <section id={whyProudContent.id} className="bg-proud-light-blue">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold uppercase tracking-wide text-proud-sage">
            {whyProudContent.subheadline}
          </p>
          <h2 className="mt-2 text-balance text-2xl font-extrabold uppercase tracking-tight text-proud-dark-blue sm:text-3xl md:text-4xl">
            {whyProudContent.headline}
          </h2>
          <p className="mt-4 text-proud-dark-blue/80 italic">
            {whyProudContent.tagline}
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:gap-10">
          {whyProudContent.products.map((product) => (
            <article
              key={product.title}
              id={"id" in product ? product.id : undefined}
              className="rounded-2xl border border-proud-dark-blue/10 bg-white p-6 shadow-sm sm:p-8"
            >
              <div className="mb-3 flex items-center gap-3">
                <span className="text-sm font-bold text-proud-gold">
                  {product.number}
                </span>
                <h3 className="text-lg font-bold text-proud-dark-blue sm:text-xl">
                  {product.title}
                </h3>
                {"badge" in product && product.badge ? (
                  <span className="rounded-full bg-proud-navy/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-proud-navy">
                    {product.badge}
                  </span>
                ) : null}
              </div>
              <p className="text-sm leading-relaxed text-proud-dark-blue/80 sm:text-base">
                {product.description}
              </p>
              {"href" in product && product.href ? (
                <Link
                  href={product.href}
                  className={cn(
                    "mt-4 inline-block text-sm font-semibold text-proud-sage underline-offset-4 hover:underline"
                  )}
                >
                  Learn more →
                </Link>
              ) : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
