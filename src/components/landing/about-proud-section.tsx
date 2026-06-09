import Image from "next/image";
import { Button } from "@/components/ui/button";
import type { SiteContent } from "@/content";
import { Link } from "@/i18n/navigation";

export function AboutProudSection({ content }: { content: SiteContent }) {
  const { aboutProudContent } = content;

  return (
    <section id={aboutProudContent.id} className="bg-proud-cream">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-8 px-4 py-12 sm:gap-10 sm:px-6 sm:py-16 lg:flex-row lg:gap-16 lg:px-8 lg:py-20">
        <div className="w-full lg:w-1/2">
          <Image
            src={aboutProudContent.image.src}
            alt={aboutProudContent.image.alt}
            width={aboutProudContent.image.width}
            height={aboutProudContent.image.height}
            className="mx-auto h-auto w-full max-w-md rounded-2xl lg:max-w-none"
          />
        </div>
        <div className="w-full lg:w-1/2">
          <h2 className="text-balance text-2xl font-extrabold uppercase tracking-tight text-proud-navy sm:text-3xl">
            {aboutProudContent.headline}
          </h2>
          <div className="mt-4 space-y-3 text-sm leading-relaxed text-proud-text-muted sm:text-base">
            {aboutProudContent.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <Button
            variant="proud"
            size="cta"
            className="mt-6 h-auto min-h-11 w-full py-3 sm:w-auto"
            asChild
          >
            <Link href={aboutProudContent.cta.href}>
              {aboutProudContent.cta.label}
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
