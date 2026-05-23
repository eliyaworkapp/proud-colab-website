import { SiteHeader } from "@/components/landing/site-header";
import { HeroSection } from "@/components/landing/hero-section";
import { ValuePropositionSection } from "@/components/landing/value-proposition-section";
import { WhyProudSection } from "@/components/landing/why-proud-section";
import { AboutProudSection } from "@/components/landing/about-proud-section";
import { ContactSection } from "@/components/landing/contact-section";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <ValuePropositionSection />
        <WhyProudSection />
        <AboutProudSection />
        <ContactSection />
      </main>
    </>
  );
}
