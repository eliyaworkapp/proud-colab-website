import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PolicyDocumentView } from "@/components/legal/policy-document";
import { policies } from "@/content/policies";

const legalSlugs = ["dei", "cookies", "terms", "data-retention"] as const;

type LegalSlug = (typeof legalSlugs)[number];

function isLegalSlug(slug: string): slug is LegalSlug {
  return (legalSlugs as readonly string[]).includes(slug);
}

export function generateStaticParams() {
  return legalSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  if (!isLegalSlug(slug)) {
    return { title: "Policy | Proud Co.Lab" };
  }

  const policy = policies[slug];
  return {
    title: `${policy.title} | Proud Co.Lab`,
    description: `${policy.title} for PROUD Co.Lab.`,
  };
}

export default async function LegalPolicyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  if (!isLegalSlug(slug)) {
    notFound();
  }

  const policy = policies[slug];

  return (
    <section className="bg-white py-10 sm:py-16 lg:py-24">
      <PolicyDocumentView policy={policy} className="px-4 sm:px-6 lg:px-8" />
    </section>
  );
}
