import type { Metadata } from "next";
import Image from "next/image";
import { educationImages, hubContent } from "@/content/education";
import {
  EducationHero,
  EducationSection,
  Eyebrow,
  PathCard,
  PillarCard,
  ProofStat,
  SectionHeadline,
  SectionLabel,
} from "@/components/education/education-ui";
import { WaitlistForm } from "@/components/education/waitlist-form";

export const metadata: Metadata = {
  title: "Proud Growth Center | Proud Co.Lab",
  description:
    "Where growth gets real — Proud Rise and Proud Leadership Coaching for Talent and Societies ready to stop surviving and start growing.",
};

export default function EducationHubPage() {
  const { hero, paths, pillarsSection, pillars, proofStats, waitlist } =
    hubContent;

  return (
    <>
      <EducationSection tone="cream">
        <EducationHero
          eyebrow={
            <div className="flex items-center gap-3">
              <Image
                src="/img/logo.png"
                alt="Proud Co.Lab"
                width={100}
                height={38}
                className="h-8 w-auto sm:h-9"
              />
              <Eyebrow className="mb-0">Growth Center</Eyebrow>
            </div>
          }
          headline={hero.headline}
          subheadline={
            <>
              <p>
                {hero.subheadline.talent.split("RISE").map((part, index, parts) =>
                  index < parts.length - 1 ? (
                    <span key={index}>
                      {part}
                      <span className="font-extrabold text-proud-navy">RISE</span>
                    </span>
                  ) : (
                    <span key={index}>{part}</span>
                  )
                )}
              </p>
              <p>
                {hero.subheadline.society.split("GROW").map((part, index, parts) =>
                  index < parts.length - 1 ? (
                    <span key={index}>
                      {part}
                      <span className="font-extrabold text-proud-navy">GROW</span>
                    </span>
                  ) : (
                    <span key={index}>{part}</span>
                  )
                )}
              </p>
            </>
          }
          image={{
            src: educationImages.hero,
            alt: "Talent and leaders growing together at the Proud Growth Center",
            width: 555,
            height: 380,
          }}
          cta={hero.cta}
        >
          <p>{hero.body}</p>
        </EducationHero>
      </EducationSection>

      <EducationSection tone="light-yellow" id="paths" className="scroll-mt-20">
        <div className="mx-auto max-w-3xl text-center">
          <SectionLabel>{paths.label}</SectionLabel>
        </div>
        <div className="mx-auto mt-8 grid max-w-5xl gap-6 sm:mt-12 md:grid-cols-2 md:gap-8">
          {paths.cards.map((card) => (
            <PathCard
              key={card.eyebrow}
              eyebrow={card.eyebrow}
              pathEyebrow={card.pathEyebrow}
              headline={card.headline}
              body={card.body}
              cta={card.cta}
              href={card.href}
              imageSrc={educationImages[card.imageKey]}
              imageBg={card.imageBg}
            />
          ))}
        </div>
      </EducationSection>

      <EducationSection tone="light">
        <div className="mx-auto max-w-5xl">
          <SectionLabel>{pillarsSection.label}</SectionLabel>
          <SectionHeadline className="max-w-2xl">
            {pillarsSection.headline}
          </SectionHeadline>
          <ul className="mt-8 grid gap-4 sm:mt-10 lg:grid-cols-3 lg:gap-5">
            {pillars.map((pillar, index) => (
              <li key={pillar.title} className="h-full">
                <PillarCard
                  index={index + 1}
                  title={pillar.title}
                  body={pillar.body}
                  icon={pillar.icon}
                />
              </li>
            ))}
          </ul>
        </div>
      </EducationSection>

      <EducationSection tone="cream" padding="compact">
        <h2 className="sr-only">Research highlights</h2>
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
          {proofStats.map((stat) => (
            <ProofStat
              key={stat.source}
              value={stat.value}
              detail={stat.detail}
              source={stat.source}
            />
          ))}
        </div>
      </EducationSection>

      <EducationSection tone="navy" id="waitlist" className="scroll-mt-20">
        <div className="grid gap-8 md:gap-10 lg:grid-cols-2 lg:items-start lg:gap-12">
          <div>
            <SectionLabel onDark>{waitlist.eyebrow}</SectionLabel>
            <SectionHeadline onDark>{waitlist.headline}</SectionHeadline>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-proud-on-navy-muted sm:text-base">
              {waitlist.body.map((paragraph) => (
                <p key={paragraph.slice(0, 40)}>{paragraph}</p>
              ))}
            </div>
          </div>
          <WaitlistForm
            variant="talent"
            hideHeading
            submitLabel={waitlist.submitLabel}
            formNote={waitlist.formNote}
          />
        </div>
      </EducationSection>
    </>
  );
}
