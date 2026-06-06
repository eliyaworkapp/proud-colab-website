import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { societiesContent } from "@/content/education";
import {
  AnnouncementBanner,
  CheckList,
  ComparisonGrid,
  ComparisonRow,
  EducationHero,
  EducationSection,
  PhaseCard,
  SectionHeadline,
  SectionLabel,
  StatCard,
} from "@/components/education/education-ui";
import { WaitlistForm } from "@/components/education/waitlist-form";

export const metadata: Metadata = {
  title: "Proud Leadership Coaching | Proud Co.Lab",
  description:
    "Proud Leadership Coaching for organisations — develop Human Intelligence in leaders and build cultures where every person thrives.",
};

const ctaButtonClass =
  "h-auto min-h-11 w-full whitespace-normal px-5 py-3 text-center text-xs leading-snug sm:w-auto sm:text-sm";

export default function SocietiesPage() {
  const {
    hero,
    problem,
    stats,
    programme,
    buddy,
    included,
    pricing,
    announcement,
    closing,
  } = societiesContent;

  return (
    <>
      <EducationSection tone="cream">
        <EducationHero
          eyebrow={hero.eyebrow}
          headline={hero.headline}
          subheadline={hero.subheadline}
          image={{
            src: hero.image,
            alt: "Organisation team collaborating together",
            width: 640,
            height: 520,
          }}
        >
          {hero.body.map((paragraph) => (
            <p key={paragraph.slice(0, 40)}>{paragraph}</p>
          ))}
        </EducationHero>
      </EducationSection>

      <EducationSection tone="navy">
        <SectionLabel onDark>{problem.label}</SectionLabel>
        <SectionHeadline onDark>{problem.headline}</SectionHeadline>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-proud-on-navy-muted sm:mt-6 sm:text-base">
          {problem.body}
        </p>
        <p className="mt-6 text-sm font-semibold text-proud-gold sm:mt-8">
          The difference:
        </p>
        <div className="mt-4 sm:mt-6">
        <ComparisonGrid>
          {problem.comparisons.map((row) => (
            <ComparisonRow key={row.positive} {...row} />
          ))}
        </ComparisonGrid>
        </div>
      </EducationSection>

      <EducationSection tone="light">
        <SectionHeadline>{stats.label}</SectionHeadline>
        <div className="mt-6 grid grid-cols-1 gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {stats.items.map((stat) => (
            <StatCard key={stat.value} {...stat} />
          ))}
        </div>
        <p className="mx-auto mt-8 max-w-3xl text-center text-sm leading-relaxed text-proud-text-muted sm:mt-10 sm:text-base">
          {stats.body}
        </p>
      </EducationSection>

      <EducationSection tone="navy">
        <SectionLabel onDark>{programme.label}</SectionLabel>
        <SectionHeadline onDark>{programme.headline}</SectionHeadline>
        <div className="mt-8 grid gap-4 sm:mt-12 sm:gap-6 md:grid-cols-2">
          {programme.phases.map((phase) => (
            <PhaseCard key={phase.title} {...phase} />
          ))}
        </div>
      </EducationSection>

      <EducationSection tone="cream">
        <div className="mx-auto max-w-3xl">
          <SectionLabel>{buddy.label}</SectionLabel>
          <SectionHeadline>{buddy.headline}</SectionHeadline>
          <div className="mt-4 space-y-4 text-sm leading-relaxed text-proud-text-muted sm:mt-6 sm:text-base">
            {buddy.body.map((paragraph) => (
              <p key={paragraph.slice(0, 40)}>{paragraph}</p>
            ))}
          </div>
        </div>
      </EducationSection>

      <EducationSection tone="sage">
        <SectionLabel onDark>{included.label}</SectionLabel>
        <SectionHeadline onDark>What&apos;s included</SectionHeadline>
        <div className="mt-6 max-w-2xl sm:mt-8">
          <CheckList items={included.items} />
        </div>
      </EducationSection>

      <EducationSection tone="white">
        <SectionLabel>{pricing.label}</SectionLabel>
        <div className="mt-6 grid gap-6 sm:mt-10 md:grid-cols-2 md:gap-8">
          <div className="rounded-xl border border-proud-navy/10 bg-proud-cream p-5 shadow-md sm:p-6 md:p-8">
            <h3 className="text-base font-extrabold uppercase text-proud-navy sm:text-lg">
              {pricing.cohort.title}
            </h3>
            <ul className="mt-4 space-y-2">
              {pricing.cohort.tiers.map((tier) => (
                <li
                  key={tier}
                  className="text-sm leading-relaxed text-proud-text-muted sm:text-base"
                >
                  {tier}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-proud-navy/10 bg-proud-light-blue p-5 shadow-md sm:p-6 md:p-8">
            <h3 className="text-base font-extrabold uppercase text-proud-navy sm:text-lg">
              {pricing.premium.title}
            </h3>
            <p className="mt-2 text-sm text-proud-text-muted">
              {pricing.premium.subtitle}
            </p>
            <ul className="mt-4 space-y-2">
              {pricing.premium.tiers.map((tier) => (
                <li
                  key={tier}
                  className="text-sm leading-relaxed text-proud-text-muted sm:text-base"
                >
                  {tier}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs italic text-proud-text-subtle">
              {pricing.premium.note}
            </p>
          </div>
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

      <EducationSection tone="cream" id="waitlist" className="scroll-mt-20">
        <div className="mx-auto max-w-3xl text-center">
          <SectionHeadline>{closing.headline}</SectionHeadline>
          <p className="mt-4 text-sm leading-relaxed text-proud-text-muted sm:mt-6 sm:text-base">
            {closing.body}
          </p>
          <Button variant="proud" size="cta" className={`mt-6 ${ctaButtonClass}`} asChild>
            <Link href="#waitlist-form">{closing.cta}</Link>
          </Button>
          <p className="mt-4 sm:mt-6">
            <Link
              href="mailto:hello@proudcolab.com"
              className="inline-flex min-h-11 items-center justify-center px-2 text-center text-xs font-semibold uppercase tracking-wide text-proud-sage underline-offset-4 hover:underline sm:text-sm"
            >
              {announcement.secondaryCta}
            </Link>
          </p>
        </div>
        <div
          id="waitlist-form"
          className="mx-auto mt-8 w-full max-w-2xl scroll-mt-24 sm:mt-12 md:mt-16"
        >
          <WaitlistForm variant="society" />
        </div>
      </EducationSection>
    </>
  );
}
