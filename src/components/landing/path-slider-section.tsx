"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { pathSliderContent } from "@/content/landing";
import { cn } from "@/lib/utils";

const AUTO_ADVANCE_MS = 5000;

export function PathSliderSection() {
  const [activeTab, setActiveTab] = useState(0);
  const [activeSlide, setActiveSlide] = useState(0);

  const currentTab = pathSliderContent.tabs[activeTab];
  const currentSlide = currentTab.slides[activeSlide];

  const goToSlide = useCallback((index: number) => {
    setActiveSlide(index);
  }, []);

  useEffect(() => {
    setActiveSlide(0);
  }, [activeTab]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % currentTab.slides.length);
    }, AUTO_ADVANCE_MS);

    return () => window.clearInterval(timer);
  }, [activeTab, currentTab.slides.length]);

  return (
    <section
      id={pathSliderContent.id}
      className="bg-proud-navy text-white"
      aria-label="Paths for Talent and Societies"
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div
          role="tablist"
          aria-label="Audience"
          className="mb-8 flex flex-wrap justify-center gap-2 sm:mb-10"
        >
          {pathSliderContent.tabs.map((tab, index) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === index}
              aria-controls={`${tab.id}-panel`}
              onClick={() => setActiveTab(index)}
              className={cn(
                "rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-wide transition-colors sm:text-sm",
                activeTab === index
                  ? "bg-proud-gold text-proud-navy"
                  : "border border-white/30 text-white hover:border-white/60"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div
          id={`${currentTab.id}-panel`}
          role="tabpanel"
          className="grid gap-6 lg:grid-cols-2 lg:gap-0"
        >
          <div className="flex flex-col justify-center rounded-t-2xl bg-proud-dark-blue/60 p-6 sm:p-8 lg:rounded-l-2xl lg:rounded-tr-none">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.15em] text-proud-gold">
              {currentSlide.painLabel}
            </p>
            <p className="text-balance text-lg leading-relaxed sm:text-xl">
              {currentSlide.pain}
            </p>
          </div>

          <div className="flex flex-col justify-center rounded-b-2xl bg-proud-sage/20 p-6 sm:p-8 lg:rounded-r-2xl lg:rounded-bl-none">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.15em] text-proud-gold">
              {currentSlide.solutionLabel}
            </p>
            <p className="text-balance text-lg leading-relaxed sm:text-xl">
              {currentSlide.solution}
            </p>
            {"source" in currentSlide && currentSlide.source ? (
              <p className="mt-3 text-sm italic text-white/70">
                {currentSlide.source}
              </p>
            ) : null}
            <Button
              variant="proud"
              size="cta"
              className="mt-6 h-auto min-h-11 w-full py-3 sm:w-auto"
              asChild
            >
              <Link href={currentSlide.cta.href}>{currentSlide.cta.label}</Link>
            </Button>
          </div>
        </div>

        <div className="mt-6 flex justify-center gap-2">
          {currentTab.slides.map((_, index) => (
            <button
              key={index}
              type="button"
              aria-label={`Go to slide ${index + 1}`}
              onClick={() => goToSlide(index)}
              className={cn(
                "size-2.5 rounded-full transition-colors",
                activeSlide === index ? "bg-proud-gold" : "bg-white/30"
              )}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
