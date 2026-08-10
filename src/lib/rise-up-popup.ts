export const RISE_UP_CTA_ANSWERED_KEY = "proud.riseUpProud.ctaAnswered";

export function hasAnsweredRiseUpCta(): boolean {
  if (typeof window === "undefined") {
    return false;
  }

  try {
    return localStorage.getItem(RISE_UP_CTA_ANSWERED_KEY) === "true";
  } catch {
    return false;
  }
}

export function markRiseUpCtaAnswered(): void {
  if (typeof window === "undefined") {
    return;
  }

  try {
    localStorage.setItem(RISE_UP_CTA_ANSWERED_KEY, "true");
  } catch {
    // Storage may be unavailable in private browsing or restricted contexts.
  }
}
