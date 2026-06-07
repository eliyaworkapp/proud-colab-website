import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { heroContent } from "@/content/landing";

function renderHeadlineRemainder(text: string) {
  return text.split("rise up").map((part, index, parts) =>
    index < parts.length - 1 ? (
      <span key={index}>
        {part}
        <em className="not-italic text-proud-sage">rise up</em>
      </span>
    ) : (
      <span key={index}>{part}</span>
    )
  );
}

export function HeroSection() {
  const periodIndex = heroContent.headline.indexOf(". ");
  const opening =
    periodIndex !== -1 ? heroContent.headline.slice(0, periodIndex + 1) : "";
  const remainder =
    periodIndex !== -1
      ? heroContent.headline.slice(periodIndex + 2)
      : heroContent.headline;

  return (
    <section className="bg-proud-light-blue">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-8 px-4 py-12 sm:gap-10 sm:px-6 sm:py-16 lg:flex-row lg:gap-16 lg:px-8 lg:py-24">
        <div className="w-full lg:w-1/2">
          <Image
            src="/img/banner.png"
            alt="Diverse team members showing up authentically at work"
            width={640}
            height={520}
            priority
            className="mx-auto h-auto w-full max-w-xl lg:max-w-none"
          />
        </div>

        <div className="flex w-full flex-col items-start gap-6 text-proud-dark-blue lg:w-1/2">
          <h1 className="text-balance text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl md:text-4xl lg:text-5xl">
            {opening ? <em className="italic">{opening}</em> : null}
            {opening && remainder ? " " : null}
            {renderHeadlineRemainder(remainder)}
          </h1>
          <p className="max-w-lg text-sm italic leading-relaxed text-proud-text-muted sm:text-base">
            {heroContent.subheading}
            <span className="mt-1 block not-italic text-xs text-proud-text-subtle">
              — {heroContent.subheadingSource}
            </span>
          </p>
          <p className="max-w-lg text-sm leading-relaxed sm:text-base md:text-lg">
            {heroContent.body}
          </p>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
            <Button
              variant="proud"
              size="cta"
              className="h-auto min-h-11 w-full py-3 sm:w-auto"
              asChild
            >
              <Link href={heroContent.primaryCta.href}>
                {heroContent.primaryCta.label}
              </Link>
            </Button>
            <Button
              variant="outline"
              size="cta"
              className="h-auto min-h-11 w-full rounded-full border-proud-dark-blue py-3 text-proud-dark-blue sm:w-auto"
              asChild
            >
              <Link href={heroContent.secondaryCta.href}>
                {heroContent.secondaryCta.label}
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
