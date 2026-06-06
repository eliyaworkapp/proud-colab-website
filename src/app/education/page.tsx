import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { educationImages, hubContent } from "@/content/education";
import {
  AnnouncementBanner,
  DimensionCard,
  EducationHero,
  EducationSection,
  PathCard,
  PullQuote,
  SectionHeadline,
  SectionLabel,
  SplitSection,
} from "@/components/education/education-ui";
import { WaitlistForm } from "@/components/education/waitlist-form";

export const metadata: Metadata = {
  title: "Proud Growth Center | Proud Co.Lab",
  description:
    "The Human Intelligence Amplifier — Proud Rise and Proud Leadership Coaching for Talent and Societies ready to align with their highest potential.",
};

export default function EducationHubPage() {
  const { hero, framework, paths, announcement, founderQuote, testimonials, finalCta } =
    hubContent;

  return (
    <>
      <EducationSection tone="cream">
        <EducationHero
          eyebrow={hero.eyebrow}
          headline={hero.headline}
          image={{
            src: educationImages.hero,
            alt: "Person working at a desk with laptop and coffee",
            width: 640,
            height: 520,
          }}
        >
          {hero.body.map((paragraph) => (
            <p key={paragraph.slice(0, 40)}>{paragraph}</p>
          ))}
        </EducationHero>
      </EducationSection>

      <EducationSection tone="light">
        <SplitSection
          image={{
            src: educationImages.frameworkPuzzle,
            alt: "Four interlocking puzzle pieces representing the Human Intelligence framework",
            width: 480,
            height: 400,
          }}
        >
          <SectionLabel>{framework.label}</SectionLabel>
          <SectionHeadline>{framework.headline}</SectionHeadline>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-proud-navy/90 sm:mt-6 sm:text-base">
            {framework.intro}
          </p>
        </SplitSection>
        <div className="mx-auto mt-8 grid max-w-5xl gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-6">
          {framework.dimensions.map((dimension, index) => (
            <DimensionCard
              key={dimension.title}
              title={dimension.title}
              description={dimension.description}
              iconSrc={educationImages.dimensionIcons[index]}
            />
          ))}
        </div>
      </EducationSection>

      <EducationSection tone="light-yellow">
        <div className="mx-auto max-w-3xl text-center">
          <SectionLabel>{paths.label}</SectionLabel>
          <SectionHeadline className="mx-auto">{paths.headline}</SectionHeadline>
          <p className="mt-4 text-sm leading-relaxed text-proud-navy/90 sm:mt-6 sm:text-base">
            {paths.body}
          </p>
        </div>
        <div className="mx-auto mt-8 grid max-w-5xl gap-6 sm:mt-12 md:grid-cols-2 md:gap-8">
          {paths.cards.map((card) => (
            <PathCard
              key={card.eyebrow}
              eyebrow={card.eyebrow}
              headline={card.headline}
              body={card.body}
              cta={card.cta}
              href={card.href}
              imageSrc={educationImages[card.imageKey]}
            />
          ))}
        </div>
      </EducationSection>

      <AnnouncementBanner cta={announcement.cta} ctaHref="#waitlist" tone="navy">
        {announcement.text}
      </AnnouncementBanner>

      <EducationSection tone="white">
        <PullQuote
          quote={founderQuote.quote}
          attribution={founderQuote.attribution}
          role={founderQuote.role}
          avatarSrc={educationImages.founderAvatar}
          illustrationSrc={educationImages.founderIllustration}
        />
      </EducationSection>

      <EducationSection tone="mint" id="testimonials">
        <SectionLabel>{testimonials.label}</SectionLabel>
        <p className="mt-4 max-w-xl text-sm italic text-proud-navy/70 sm:text-base">
          {testimonials.placeholder}
        </p>
      </EducationSection>

      <EducationSection tone="navy" id="waitlist" className="scroll-mt-20">
        <div className="grid gap-8 md:gap-10 lg:grid-cols-2 lg:items-start lg:gap-12">
          <div>
            <SectionHeadline onDark>{finalCta.headline}</SectionHeadline>
            <p className="mt-4 text-sm leading-relaxed text-white/90 sm:text-base">
              {finalCta.body}
            </p>
            <Button
              variant="proud"
              size="cta"
              className="mt-6 h-auto min-h-11 w-full whitespace-normal bg-proud-gold py-3 text-proud-navy hover:bg-proud-gold/90 sm:w-auto"
              asChild
            >
              <Link href="mailto:hello@proudcolab.com">{finalCta.cta}</Link>
            </Button>
          </div>
          <WaitlistForm variant="talent" />
        </div>
      </EducationSection>
    </>
  );
}
