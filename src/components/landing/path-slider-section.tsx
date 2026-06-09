"use client";

import { useCallback, useEffect, useState, type KeyboardEvent } from "react";
import { Button } from "@/components/ui/button";
import type { SiteContent } from "@/content";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

export function PathSliderSection({ content }: { content: SiteContent }) {
  const { pathSliderContent, chromeContent } = content;
  const [activeTab, setActiveTab] = useState(0);
  const [activeSlide, setActiveSlide] = useState(0);

  const currentTab = pathSliderContent.tabs[activeTab];
  const currentSlide = currentTab.slides[activeSlide];
  const sectionHeadingId = "path-slider-heading";

  const goToSlide = useCallback((index: number) => {
    setActiveSlide(index);
  }, []);

  useEffect(() => {
    setActiveSlide(0);
  }, [activeTab]);

  function handleTabKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    index: number
  ) {
    const tabCount = pathSliderContent.tabs.length;
    let nextIndex: number | null = null;

    switch (event.key) {
      case "ArrowLeft":
        nextIndex = (index - 1 + tabCount) % tabCount;
        break;
      case "ArrowRight":
        nextIndex = (index + 1) % tabCount;
        break;
      case "Home":
        nextIndex = 0;
        break;
      case "End":
        nextIndex = tabCount - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    setActiveTab(nextIndex);
    document.getElementById(`tab-${pathSliderContent.tabs[nextIndex].id}`)?.focus();
  }

  return (
    <section
      id={pathSliderContent.id}
      className="bg-proud-navy text-white"
      aria-labelledby={sectionHeadingId}
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <h2 id={sectionHeadingId} className="sr-only">
          {pathSliderContent.headline}
        </h2>

        <div
          role="tablist"
          aria-label={chromeContent.aria.audience}
          className="mb-8 flex flex-wrap justify-center gap-2 sm:mb-10"
        >
          {pathSliderContent.tabs.map((tab, index) => (
            <button
              key={tab.id}
              id={`tab-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={activeTab === index}
              aria-controls={`${tab.id}-panel`}
              tabIndex={activeTab === index ? 0 : -1}
              onClick={() => setActiveTab(index)}
              onKeyDown={(event) => handleTabKeyDown(event, index)}
              className={cn(
                "min-h-11 rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-wide transition-colors focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-proud-focus-ring sm:text-sm",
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
          aria-labelledby={`tab-${currentTab.id}`}
          aria-live="polite"
          className="grid gap-6 lg:grid-cols-2 lg:gap-0"
        >
          <div className="flex flex-col justify-center rounded-t-2xl bg-proud-dark-blue/60 p-6 sm:p-8 lg:rounded-l-2xl lg:rounded-tr-none">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.15em] text-proud-gold-accessible">
              {currentSlide.painLabel}
            </p>
            <p className="text-balance text-lg leading-relaxed sm:text-xl">
              {currentSlide.pain}
            </p>
          </div>

          <div className="flex flex-col justify-center rounded-b-2xl bg-proud-sage/20 p-6 sm:p-8 lg:rounded-r-2xl lg:rounded-bl-none">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.15em] text-proud-gold-accessible">
              {currentSlide.solutionLabel}
            </p>
            <p className="text-balance text-lg leading-relaxed sm:text-xl">
              {currentSlide.solution}
            </p>
            {"source" in currentSlide &&
            typeof currentSlide.source === "string" &&
            currentSlide.source ? (
              <p className="mt-3 text-sm italic text-proud-on-navy-muted">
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

        <div
          role="group"
          aria-label={chromeContent.aria.slideNavigation}
          className="mt-6 flex justify-center gap-1"
        >
          {currentTab.slides.map((_, index) => (
            <button
              key={index}
              type="button"
              aria-label={chromeContent.pathSlider.goToSlide
                .replace("{current}", String(index + 1))
                .replace("{total}", String(currentTab.slides.length))}
              aria-current={activeSlide === index ? "true" : undefined}
              onClick={() => goToSlide(index)}
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-proud-focus-ring"
            >
              <span
                className={cn(
                  "size-2.5 rounded-full transition-colors",
                  activeSlide === index ? "bg-proud-gold" : "bg-white/30"
                )}
                aria-hidden
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
