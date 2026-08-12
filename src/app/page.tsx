import { AboutProudSection } from "@/components/landing/about-proud-section";
import { HeroSection } from "@/components/landing/hero-section";
import { PathSliderSection } from "@/components/landing/path-slider-section";
import { CredibilityStripSection } from "@/components/landing/credibility-strip-section";
import { WhyProudSection } from "@/components/landing/why-proud-section";
import { WaitlistSection } from "@/components/landing/waitlist-section";
import { RiseUpPopup } from "@/components/landing/rise-up-popup";

export default function Home() {
  return (
    <>
      <RiseUpPopup />
      <HeroSection />
      <PathSliderSection />
      <CredibilityStripSection />
      <WhyProudSection />
      <AboutProudSection />
      <WaitlistSection />
    </>
  );
}
