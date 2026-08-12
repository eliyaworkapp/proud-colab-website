import type { Metadata } from "next";
import { RiseUpProudSignupForm } from "@/components/rise-up-proud/signup-form";
import { MarkRiseUpCtaAnswered } from "@/components/rise-up-proud/mark-cta-answered";
import {
  EducationSection,
  Eyebrow,
  SectionHeadline,
} from "@/components/education/education-ui";
import { Button } from "@/components/ui/button";
import { riseUpProudPageContent } from "@/content/rise-up-proud";

export const metadata: Metadata = {
  title: riseUpProudPageContent.metadata.title,
  description: riseUpProudPageContent.metadata.description,
};

export default function RiseUpProudSignupPage() {
  const { title, tagline, paragraphs, signature, cta } = riseUpProudPageContent;

  return (
    <EducationSection tone="cream">
      <MarkRiseUpCtaAnswered />
      <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:items-start lg:gap-12">
        <div>
          <SectionHeadline>{title}</SectionHeadline>
          <Eyebrow className="mt-3">{tagline}</Eyebrow>
          <div className="mt-5 space-y-4 text-sm leading-relaxed text-proud-text-muted sm:text-base">
            {paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <p className="mt-6 text-base font-semibold text-proud-navy sm:text-lg">
            {signature}
          </p>
          <Button
            variant="proud"
            size="cta"
            className="mt-6 h-auto min-h-11 lg:hidden"
            asChild
          >
            <a href="#rise-up-proud-signup">{cta}</a>
          </Button>
        </div>
        <div id="rise-up-proud-signup">
          <RiseUpProudSignupForm />
        </div>
      </div>
    </EducationSection>
  );
}
