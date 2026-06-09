"use client";

import { useCallback, useEffect, useState, type KeyboardEvent } from "react";
import { WaitlistForm } from "@/components/education/waitlist-form";
import type { SiteContent } from "@/content";
import { cn } from "@/lib/utils";

export const WAITLIST_SECTION_ID = "waitlist";

export type WaitlistAudience = "talent" | "organisation";

const WAITLIST_HASHES = new Set([
  "waitlist",
  "waitlist-talent",
  "waitlist-organisation",
  "waitlist-society",
]);

function audienceFromHash(hash: string): WaitlistAudience {
  const normalized = hash.replace(/^#/, "");
  if (
    normalized === "waitlist-organisation" ||
    normalized === "waitlist-society"
  ) {
    return "organisation";
  }
  return "talent";
}

function hashForAudience(audience: WaitlistAudience): string {
  return audience === "talent" ? "waitlist-talent" : "waitlist-organisation";
}

function isWaitlistHash(hash: string): boolean {
  return WAITLIST_HASHES.has(hash.replace(/^#/, ""));
}

export function WaitlistTabs({
  submitLabel,
  formNote,
  formsContent,
  talentWaitlistReasons,
  organisationSizeOptions,
  locale,
}: {
  submitLabel: string;
  formNote: string;
  formsContent: SiteContent["formsContent"];
  talentWaitlistReasons: readonly string[];
  organisationSizeOptions: readonly string[];
  locale: string;
}) {
  const tabs: { id: WaitlistAudience; label: string }[] = [
    { id: "talent", label: formsContent.waitlistTabs.talent },
    { id: "organisation", label: formsContent.waitlistTabs.organisation },
  ];

  const [activeAudience, setActiveAudience] = useState<WaitlistAudience>("talent");

  const syncFromHash = useCallback((hash: string, scroll: boolean) => {
    if (!isWaitlistHash(hash)) {
      return;
    }

    setActiveAudience(audienceFromHash(hash));

    if (scroll) {
      document
        .getElementById(WAITLIST_SECTION_ID)
        ?.scrollIntoView({ behavior: "smooth" });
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
        nextIndex = (index - 1 + tabs.length) % tabs.length;
        break;
      case "ArrowRight":
        nextIndex = (index + 1) % tabs.length;
        break;
      case "Home":
        nextIndex = 0;
        break;
      case "End":
        nextIndex = tabs.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    const nextAudience = tabs[nextIndex].id;
    selectAudience(nextAudience);
    document.getElementById(`waitlist-tab-${nextAudience}`)?.focus();
  }

  return (
    <div>
      <div
        role="tablist"
        aria-label={formsContent.waitlistTabs.ariaLabel}
        className="mb-4 flex flex-wrap gap-2"
      >
        {tabs.map((tab, index) => (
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
          submitLabel={submitLabel}
          formNote={formNote}
          formsContent={formsContent}
          talentWaitlistReasons={talentWaitlistReasons}
          organisationSizeOptions={organisationSizeOptions}
          locale={locale}
        />
      </div>
    </div>
  );
}
