import type { Metadata } from "next";
import { PolicyDocumentView } from "@/components/legal/policy-document";
import { policies } from "@/content/policies";

export const metadata: Metadata = {
  title: "Privacy Policy | Proud Co.Lab",
  description:
    "How PROUD Co.Lab collects, uses, and protects your personal data under GDPR.",
};

export default function PrivacyPolicyPage() {
  return (
    <section className="bg-white py-10 sm:py-16 lg:py-24">
      <PolicyDocumentView policy={policies.privacy} className="px-4 sm:px-6 lg:px-8" />
    </section>
  );
}
