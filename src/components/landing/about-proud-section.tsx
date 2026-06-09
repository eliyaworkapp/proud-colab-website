import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { aboutProudContent } from "@/content/landing";

export function AboutProudSection() {
  return (
    <section id={aboutProudContent.id} className="bg-white text-proud-navy">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-8 px-4 py-12 sm:gap-10 sm:px-6 sm:py-16 lg:flex-row lg:gap-16 lg:px-8 lg:py-24">
        <div className="flex w-full flex-col items-start gap-6 lg:w-1/2">
          <h2 className="text-balance text-2xl font-extrabold uppercase tracking-tight text-proud-navy sm:text-3xl md:text-4xl">
            {aboutProudContent.headline}
          </h2>
          <div className="space-y-4 text-sm leading-relaxed text-proud-text-muted sm:text-base">
            {aboutProudContent.body.map((paragraph) => (
              <p key={paragraph.slice(0, 40)}>{paragraph}</p>
            ))}
          </div>
          <Button
            variant="proud"
            size="cta"
            className="h-auto min-h-11 w-full py-3 sm:w-auto"
            asChild
          >
            <Link
              href={aboutProudContent.cta.href}
              className="focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-proud-focus-ring"
            >
              {aboutProudContent.cta.label}
            </Link>
          </Button>
        </div>

        <div className="flex w-full justify-center lg:w-1/2">
          <Image
            src={aboutProudContent.image.src}
            alt={aboutProudContent.image.alt}
            width={aboutProudContent.image.width}
            height={aboutProudContent.image.height}
            className="h-auto w-4/5 max-w-xl lg:max-w-none"
          />
        </div>
      </div>
    </section>
  );
}
