import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PolicyDocumentView } from "@/components/legal/policy-document";
import { getContent } from "@/content";

const legalSlugs = ["dei", "cookies", "terms", "data-retention"] as const;

type LegalSlug = (typeof legalSlugs)[number];

function isLegalSlug(slug: string): slug is LegalSlug {
  return (legalSlugs as readonly string[]).includes(slug);
}

export function generateStaticParams() {
  return legalSlugs.flatMap((slug) =>
    ["en", "fr"].map((locale) => ({ locale, slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const { chromeContent, policies } = getContent(locale);

  if (!isLegalSlug(slug)) {
    return { title: chromeContent.metadata.legalFallback };
  }

  const policy = policies[slug];
  return {
    title: `${policy.title} | Proud Co.Lab`,
    description: chromeContent.metadata.legalDescription.replace(
      "{title}",
      policy.title
    ),
  };
}

export default async function LegalPolicyPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;

  if (!isLegalSlug(slug)) {
    notFound();
  }

  const { policies, chromeContent, policyLastUpdated } = getContent(locale);
  const policy = policies[slug];

  return (
    <section className="bg-white py-10 sm:py-16 lg:py-24">
      <PolicyDocumentView
        policy={policy}
        chrome={chromeContent}
        policyLastUpdated={policyLastUpdated}
        className="px-4 sm:px-6 lg:px-8"
      />
    </section>
  );
}
