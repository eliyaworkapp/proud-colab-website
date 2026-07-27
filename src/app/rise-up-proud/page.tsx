import type { Metadata } from "next";
import { RiseUpProudSignupForm } from "@/components/rise-up-proud/signup-form";
import {
  EducationSection,
  Eyebrow,
  SectionHeadline,
} from "@/components/education/education-ui";
import { riseUpProudPageContent } from "@/content/rise-up-proud";

export const metadata: Metadata = {
  title: riseUpProudPageContent.metadata.title,
  description: riseUpProudPageContent.metadata.description,
};

export default function RiseUpProudSignupPage() {
  const { eyebrow, headline, subheadline, body } = riseUpProudPageContent;

  return (
    <EducationSection tone="cream">
      <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:items-start lg:gap-12">
        <div>
          <Eyebrow>{eyebrow}</Eyebrow>
          <SectionHeadline className="mt-3">{headline}</SectionHeadline>
          <p className="mt-4 text-sm leading-relaxed text-proud-text-muted sm:text-base">
            {subheadline}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-proud-text-muted sm:text-base">
            {body}
          </p>
        </div>
        <RiseUpProudSignupForm />
      </div>
    </EducationSection>
  );
}
