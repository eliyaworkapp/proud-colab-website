"use client";

import { useCallback, useEffect, useState, type KeyboardEvent } from "react";
import { WaitlistForm } from "@/components/education/waitlist-form";
import {
  audienceFromHash,
  hashForAudience,
  isWaitlistHash,
  scrollToWaitlistSection,
  type WaitlistAudience,
} from "@/lib/waitlist-navigation";
import { cn } from "@/lib/utils";

export { WAITLIST_SECTION_ID } from "@/lib/waitlist-navigation";

const TABS: { id: WaitlistAudience; label: string }[] = [
  { id: "talent", label: "For Talent" },
  { id: "organisation", label: "For organisations" },
];

function readAudienceFromLocation(): WaitlistAudience {
  if (typeof window === "undefined") {
    return "talent";
  }

  return isWaitlistHash(window.location.hash)
    ? audienceFromHash(window.location.hash)
    : "talent";
}

export function WaitlistTabs({
  submitLabels,
  formNote,
}: {
  submitLabels: { talent: string; organisation: string };
  formNote: string;
}) {
  const [activeAudience, setActiveAudience] =
    useState<WaitlistAudience>(readAudienceFromLocation);

  const syncFromHash = useCallback((hash: string, scroll: boolean) => {
    if (!isWaitlistHash(hash)) {
      return;
    }

    setActiveAudience(audienceFromHash(hash));

    if (scroll) {
      scrollToWaitlistSection();
    }
  }, []);

  useEffect(() => {
    syncFromHash(window.location.hash, true);

    function onHashChange() {
      syncFromHash(window.location.hash, true);
    }

    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, [syncFromHash]);

  function selectAudience(audience: WaitlistAudience) {
    setActiveAudience(audience);
    const hash = hashForAudience(audience);
    window.history.replaceState(
      null,
      "",
      `${window.location.pathname}#${hash}`
    );
  }

  function handleTabKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    index: number
  ) {
    let nextIndex: number | null = null;

    switch (event.key) {
      case "ArrowLeft":
        nextIndex = (index - 1 + TABS.length) % TABS.length;
        break;
      case "ArrowRight":
        nextIndex = (index + 1) % TABS.length;
        break;
      case "Home":
        nextIndex = 0;
        break;
      case "End":
        nextIndex = TABS.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    const nextAudience = TABS[nextIndex].id;
    selectAudience(nextAudience);
    document.getElementById(`waitlist-tab-${nextAudience}`)?.focus();
  }

  return (
    <div>
      <div
        role="tablist"
        aria-label="Waitlist audience"
        className="mb-4 flex flex-wrap gap-2"
      >
        {TABS.map((tab, index) => (
          <button
            key={tab.id}
            id={`waitlist-tab-${tab.id}`}
            type="button"
            role="tab"
            aria-selected={activeAudience === tab.id}
            aria-controls={`waitlist-panel-${tab.id}`}
            tabIndex={activeAudience === tab.id ? 0 : -1}
            onClick={() => selectAudience(tab.id)}
            onKeyDown={(event) => handleTabKeyDown(event, index)}
            className={cn(
              "min-h-11 rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-wide transition-colors focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-proud-focus-ring sm:text-sm",
              activeAudience === tab.id
                ? "bg-proud-gold text-proud-navy"
                : "border border-white/30 text-white hover:border-white/60"
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div
        id={`waitlist-panel-${activeAudience}`}
        role="tabpanel"
        aria-labelledby={`waitlist-tab-${activeAudience}`}
        tabIndex={0}
      >
        <WaitlistForm
          key={activeAudience}
          variant={activeAudience}
          hideHeading
          submitLabel={submitLabels[activeAudience]}
          formNote={formNote}
        />
      </div>
    </div>
  );
}
