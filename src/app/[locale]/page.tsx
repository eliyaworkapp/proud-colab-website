import { AboutProudSection } from "@/components/landing/about-proud-section";
import { CredibilityStripSection } from "@/components/landing/credibility-strip-section";
import { HeroSection } from "@/components/landing/hero-section";
import { PathSliderSection } from "@/components/landing/path-slider-section";
import { WaitlistSection } from "@/components/landing/waitlist-section";
import { WhyProudSection } from "@/components/landing/why-proud-section";
import { getContent } from "@/content";

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const content = getContent(locale);

  return (
    <>
      <HeroSection content={content} />
      <PathSliderSection content={content} />
      <CredibilityStripSection content={content} />
      <WhyProudSection content={content} />
      <AboutProudSection content={content} />
      <WaitlistSection content={content} locale={locale} />
    </>
  );
}
