export const WAITLIST_SECTION_ID = "waitlist";

export type WaitlistAudience = "talent" | "organisation";

const WAITLIST_HASHES = new Set([
  "waitlist",
  "waitlist-talent",
  "waitlist-organisation",
  "waitlist-society",
]);

export function normalizeHash(hash: string): string {
  return hash.replace(/^#/, "");
}

export function isWaitlistHash(hash: string): boolean {
  return WAITLIST_HASHES.has(normalizeHash(hash));
}

export function isWaitlistHashHref(href: string): boolean {
  return href.startsWith("#") && isWaitlistHash(href);
}

export function audienceFromHash(hash: string): WaitlistAudience {
  const normalized = normalizeHash(hash);
  if (
    normalized === "waitlist-organisation" ||
    normalized === "waitlist-society"
  ) {
    return "organisation";
  }
  return "talent";
}

export function hashForAudience(audience: WaitlistAudience): string {
  return audience === "talent" ? "waitlist-talent" : "waitlist-organisation";
}

export function scrollToWaitlistSection(): void {
  requestAnimationFrame(() => {
    document
      .getElementById(WAITLIST_SECTION_ID)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

export function navigateToWaitlistHash(hash: string): void {
  const normalized = normalizeHash(hash);
  const nextHash = `#${normalized}`;

  if (window.location.hash === nextHash) {
    scrollToWaitlistSection();
    window.dispatchEvent(new HashChangeEvent("hashchange"));
    return;
  }

  window.location.hash = normalized;
}
