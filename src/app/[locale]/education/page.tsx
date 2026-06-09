import type { Metadata } from "next";
import { EmphasisText } from "@/components/content/emphasis-text";
import {
  EducationHero,
  EducationSection,
  PathCard,
  PillarCard,
  ProofStat,
  SectionHeadline,
  SectionLabel,
} from "@/components/education/education-ui";
import {
  WAITLIST_SECTION_ID,
  WaitlistTabs,
} from "@/components/education/waitlist-tabs";
import { getContent } from "@/content";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const { chromeContent } = getContent(locale);

  return {
    title: chromeContent.metadata.education.title,
    description: chromeContent.metadata.education.description,
  };
}

export default async function EducationHubPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const {
    educationImages,
    hubContent,
    chromeContent,
    formsContent,
    talentWaitlistReasons,
    organisationSizeOptions,
  } = getContent(locale);
  const { hero, paths, pillarsSection, pillars, proofStats, waitlist } =
    hubContent;

  return (
    <>
      <EducationSection tone="cream">
        <EducationHero
          eyebrow={hero.eyebrow}
          headline={hero.headline}
          subheadline={
            <>
              <p>
                <EmphasisText
                  {...hero.subheadline.talent}
                  className="font-extrabold text-proud-navy"
                />
              </p>
              <p>
                <EmphasisText
                  {...hero.subheadline.organisation}
                  className="font-extrabold text-proud-navy"
                />
              </p>
            </>
          }
          image={{
            src: educationImages.hero,
            alt: chromeContent.images.educationHero,
            width: 555,
            height: 380,
          }}
          cta={hero.cta}
        >
          {hero.body.map((paragraph) => (
            <p key={paragraph.slice(0, 40)} className="whitespace-pre-line">
              {paragraph}
            </p>
          ))}
          <p className="font-bold text-proud-navy">{hero.bodyEmphasis}</p>
        </EducationHero>
      </EducationSection>

      <EducationSection tone="light-yellow" id="paths" className="scroll-mt-20">
        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2 md:gap-8">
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
        <h2 className="sr-only">{chromeContent.aria.researchHighlights}</h2>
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

      <EducationSection
        tone="navy"
        id={WAITLIST_SECTION_ID}
        className="scroll-mt-20"
      >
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
          <WaitlistTabs
            submitLabel={waitlist.submitLabel}
            formNote={waitlist.formNote}
            formsContent={formsContent}
            talentWaitlistReasons={talentWaitlistReasons}
            organisationSizeOptions={organisationSizeOptions}
            locale={locale}
          />
        </div>
      </EducationSection>
    </>
  );
}
