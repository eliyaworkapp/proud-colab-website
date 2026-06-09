import type { Metadata } from "next";
import { PolicyDocumentView } from "@/components/legal/policy-document";
import { getContent } from "@/content";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const { chromeContent } = getContent(locale);

  return {
    title: chromeContent.metadata.privacy.title,
    description: chromeContent.metadata.privacy.description,
  };
}

export default async function PrivacyPolicyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const { policies, chromeContent, policyLastUpdated } = getContent(locale);

  return (
    <section className="bg-white py-10 sm:py-16 lg:py-24">
      <PolicyDocumentView
        policy={policies.privacy}
        chrome={chromeContent}
        policyLastUpdated={policyLastUpdated}
        className="px-4 sm:px-6 lg:px-8"
      />
    </section>
  );
}
