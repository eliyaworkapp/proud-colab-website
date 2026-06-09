import Image from "next/image";
import type { SiteContent } from "@/content";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

export function WhyProudSection({ content }: { content: SiteContent }) {
  const { whyProudContent, chromeContent } = content;

  return (
    <section id={whyProudContent.id} className="bg-proud-light-blue">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-proud-sage">
            {whyProudContent.subheadline}
          </p>
          <h2 className="mt-2 text-balance text-2xl font-extrabold uppercase tracking-tight text-proud-dark-blue sm:text-3xl">
            {whyProudContent.headline}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-proud-text-muted italic sm:text-base">
            {whyProudContent.tagline}
          </p>
        </div>

        <ul className="mt-8 grid gap-6 sm:mt-10 sm:grid-cols-2 sm:gap-8">
          {whyProudContent.products.map((product) => {
            const hasLink = "href" in product && product.href;

            return (
              <li key={product.title} id={"id" in product ? product.id : undefined}>
                <article
                  className={cn(
                    "group h-full rounded-xl bg-white p-4 ring-1 ring-proud-navy/[0.06] transition-[box-shadow,ring-color] sm:p-5",
                    hasLink && "hover:ring-proud-sage/25 hover:shadow-sm"
                  )}
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:gap-4">
                    <Image
                      src={product.image}
                      alt={product.imageAlt}
                      width={64}
                      height={64}
                      className="size-14 shrink-0 object-contain sm:size-16"
                    />

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                        <span className="text-[11px] font-bold tabular-nums tracking-widest text-proud-gold">
                          {product.number}
                        </span>
                        <h3 className="text-sm font-bold leading-snug text-proud-dark-blue sm:text-[15px]">
                          {product.title}
                        </h3>
                        {"badge" in product && product.badge ? (
                          <span className="text-[11px] font-semibold normal-case text-proud-sage">
                            ({product.badge})
                          </span>
                        ) : null}
                      </div>

                      <p className="mt-2 text-[13px] leading-relaxed text-proud-text-muted sm:text-sm">
                        {product.description}
                      </p>

                      {hasLink ? (
                        <Link
                          href={product.href}
                          className="mt-3 inline-flex items-center gap-1 rounded-sm text-[11px] font-semibold uppercase tracking-wider text-proud-sage transition-colors group-hover:text-proud-navy focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-proud-focus-ring"
                        >
                          {"linkLabel" in product
                            ? product.linkLabel
                            : chromeContent.whyProud.learnMoreFallback}
                          <span
                            aria-hidden
                            className="transition-transform group-hover:translate-x-0.5"
                          >
                            →
                          </span>
                        </Link>
                      ) : null}
                    </div>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
