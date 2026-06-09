import type { Metadata } from "next";
import { TeamSection } from "@/components/about/team-section";
import {
  EducationHero,
  EducationSection,
  ProcessStep,
  PullQuote,
  SectionHeadline,
} from "@/components/education/education-ui";
import { Button } from "@/components/ui/button";
import { getContent } from "@/content";
import { Link } from "@/i18n/navigation";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const { aboutPageContent } = getContent(locale);

  return {
    title: aboutPageContent.metadata.title,
    description: aboutPageContent.metadata.description,
  };
}

function MissionProofStat({
  value,
  detail,
  source,
}: {
  value: string;
  detail: string;
  source: string;
}) {
  return (
    <div className="text-center">
      <p className="text-2xl font-extrabold text-proud-gold sm:text-3xl">{value}</p>
      <p className="mt-2 text-sm leading-relaxed text-proud-on-navy-muted sm:text-base">
        {detail}
      </p>
      <p className="mt-2 text-xs italic text-proud-on-navy-muted">— {source}</p>
    </div>
  );
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const { aboutPageContent, chromeContent } = getContent(locale);
  const { hero, story, mission, products, team, cta } = aboutPageContent;

  return (
    <>
      <EducationSection tone="cream">
        <EducationHero
          eyebrow={hero.eyebrow}
          headline={hero.headline}
          subheadline={hero.subheadline}
        >
          <p>{hero.body}</p>
          <blockquote className="mt-6 border-l-4 border-proud-gold pl-4 not-italic">
            <p className="text-sm font-medium leading-relaxed text-proud-navy sm:text-base">
              &ldquo;{hero.proofStat.quote}&rdquo;
            </p>
            <footer className="mt-2 text-xs text-proud-text-subtle italic">
              — {hero.proofStat.source}
            </footer>
          </blockquote>
        </EducationHero>
      </EducationSection>

      <EducationSection tone="white">
        <div className="mx-auto max-w-3xl">
          <SectionHeadline>{story.headline}</SectionHeadline>
          <div className="mt-6 space-y-4 text-sm leading-relaxed text-proud-text-muted sm:mt-8 sm:text-base">
            {story.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 48)}>{paragraph}</p>
            ))}
          </div>
          <div className="mt-10 sm:mt-12">
            <PullQuote
              quote={story.pullQuote.quote}
              attribution={story.pullQuote.attribution}
              role={story.pullQuote.role}
            />
          </div>
        </div>
      </EducationSection>

      <EducationSection tone="navy">
        <div className="mx-auto max-w-4xl text-center">
          <SectionHeadline onDark>{mission.headline}</SectionHeadline>
          <div className="mt-6 space-y-2">
            {mission.taglines.map((tagline) => (
              <p
                key={tagline}
                className="text-base font-bold text-proud-gold-accessible sm:text-lg"
              >
                {tagline}
              </p>
            ))}
          </div>
          <p className="mx-auto mt-6 max-w-3xl text-sm leading-relaxed text-proud-on-navy-muted sm:text-base">
            {mission.body}
          </p>
        </div>
        <div className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-8 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
          {mission.stats.map((stat) => (
            <MissionProofStat
              key={stat.source}
              value={stat.value}
              detail={stat.detail}
              source={stat.source}
            />
          ))}
        </div>
      </EducationSection>

      <EducationSection tone="light-yellow">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-3xl">
            <SectionHeadline>{products.headline}</SectionHeadline>
            <p className="mt-4 text-sm leading-relaxed text-proud-text-muted sm:text-base">
              {products.intro}
            </p>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-8 sm:mt-10 lg:grid-cols-3 lg:gap-6">
            {products.items.map((item) => (
              <article
                key={item.number}
                className="flex h-full flex-col rounded-xl border border-proud-navy/10 bg-white p-5 shadow-sm sm:p-6"
              >
                <ProcessStep
                  step={item.number}
                  label={item.title}
                  description={item.description}
                />
                {"badge" in item && item.badge ? (
                  <p className="mt-auto pt-4 pl-4 text-xs font-bold uppercase tracking-wide text-proud-sage sm:pl-6">
                    {item.badge}
                  </p>
                ) : null}
                {"href" in item && item.href && "linkLabel" in item ? (
                  <p className="mt-auto pt-4 pl-4 sm:pl-6">
                    <Link
                      href={item.href}
                      className="text-sm font-bold text-proud-sage underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-proud-focus-ring focus-visible:ring-offset-2"
                    >
                      {item.linkLabel}
                    </Link>
                  </p>
                ) : null}
              </article>
            ))}
          </div>
        </div>
      </EducationSection>

      <EducationSection tone="cream">
        <div className="mx-auto max-w-5xl">
          <SectionHeadline>{team.headline}</SectionHeadline>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-proud-text-muted sm:text-base">
            {team.intro}
          </p>
          <TeamSection
            members={team.members}
            chrome={chromeContent}
          />
          <p className="mt-10 text-center text-sm font-bold uppercase tracking-wide text-proud-sage sm:mt-12 sm:text-base">
            {team.footer}
          </p>
        </div>
      </EducationSection>

      <EducationSection tone="light">
        <div className="mx-auto max-w-2xl text-center">
          <SectionHeadline>{cta.headline}</SectionHeadline>
          <p className="mt-4 text-sm leading-relaxed text-proud-text-muted sm:text-base">
            {cta.body}
          </p>
          <Button
            variant="proud"
            size="cta"
            className="mt-6 h-auto min-h-11 w-full py-3 sm:mt-8 sm:w-auto"
            asChild
          >
            <Link href={cta.button.href}>{cta.button.label}</Link>
          </Button>
        </div>
      </EducationSection>
    </>
  );
}
