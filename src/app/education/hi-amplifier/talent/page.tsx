import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { talentContent } from "@/content/education";
import {
  AnnouncementBanner,
  EducationHero,
  EducationSection,
  ProcessStep,
  PullQuote,
  SectionHeadline,
  SectionLabel,
} from "@/components/education/education-ui";
import { WaitlistForm } from "@/components/education/waitlist-form";

export const metadata: Metadata = {
  title: "Proud Rise | Proud Co.Lab",
  description:
    "A 6 week Human Intelligence coaching programme for Talent at the crossroads — discover who you are and build the freedom to live it.",
};

const ctaButtonClass =
  "h-auto min-h-11 w-full whitespace-normal px-5 py-3 text-center text-xs leading-snug sm:w-auto sm:text-sm";

export default function TalentPage() {
  const { hero, whoFor, process, announcement, manifesto } = talentContent;

  return (
    <>
      <EducationSection tone="cream">
        <EducationHero
          eyebrow={hero.eyebrow}
          headline={hero.headline}
          subheadline={hero.subheadline}
          image={{
            src: hero.image,
            alt: "Individual at a crossroads seeking direction",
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
        <SectionLabel>{whoFor.label}</SectionLabel>
        <ul className="mx-auto mt-6 max-w-3xl space-y-4 sm:mt-8 sm:space-y-5">
          {whoFor.reasons.map((reason) => (
            <li
              key={reason.slice(0, 48)}
              className="flex gap-3 text-sm leading-relaxed text-proud-text-muted sm:gap-4 sm:text-base"
            >
              <span className="mt-0.5 shrink-0 font-bold text-proud-gold">—</span>
              <span>{reason}</span>
            </li>
          ))}
        </ul>
        <p className="mx-auto mt-8 max-w-2xl text-balance text-center text-sm font-bold text-proud-navy sm:mt-12 sm:text-base md:text-lg">
          {whoFor.closing}
        </p>
      </EducationSection>

      <EducationSection tone="cream" id="process" className="scroll-mt-20">
        <div className="mx-auto max-w-3xl">
          <SectionLabel>{process.label}</SectionLabel>
          <SectionHeadline>{process.headline}</SectionHeadline>
        </div>
        <div className="mx-auto mt-8 flex max-w-3xl flex-col gap-8 sm:mt-12 sm:gap-10">
          {process.steps.map((step) => (
            <ProcessStep key={step.step} {...step} />
          ))}
        </div>
      </EducationSection>

      <AnnouncementBanner
        cta={announcement.primaryCta}
        ctaHref="#waitlist"
        tone="navy"
      >
        <p className="text-balance text-lg font-extrabold uppercase leading-tight sm:text-xl md:text-2xl">
          {announcement.headline}
        </p>
        <p className="mt-3 text-sm font-normal normal-case leading-relaxed sm:text-base">
          {announcement.body}
        </p>
      </AnnouncementBanner>

      <EducationSection tone="mint" id="testimonials">
        <SectionLabel>What Talent say</SectionLabel>
        <p className="mt-4 text-sm italic text-proud-text-subtle sm:text-base">
          Testimonials coming soon — add after pilot cohort is complete.
        </p>
      </EducationSection>

      <EducationSection tone="navy" id="waitlist" className="scroll-mt-20">
        <PullQuote
          quote={manifesto.quote}
          attribution={manifesto.attribution}
          centered
          onDark
        />
        <div className="mt-8 flex justify-center sm:mt-10">
          <Button
            variant="proud"
            size="cta"
            className={`${ctaButtonClass} bg-proud-gold text-proud-navy hover:bg-proud-gold/90`}
            asChild
          >
            <Link href="#waitlist-form">{manifesto.cta}</Link>
          </Button>
        </div>
        <div
          id="waitlist-form"
          className="mx-auto mt-10 w-full max-w-xl scroll-mt-24 sm:mt-16"
        >
          <WaitlistForm variant="talent" />
        </div>
      </EducationSection>
    </>
  );
}
