"use client";

import { useEffect } from "react";
import type { WaitlistAudience } from "@/lib/waitlist-navigation";
import { hashForAudience } from "@/lib/waitlist-navigation";

export function WaitlistRedirect({ audience }: { audience: WaitlistAudience }) {
  useEffect(() => {
    const hash = hashForAudience(audience);
    window.location.replace(`/education#${hash}`);
  }, [audience]);

  return null;
}
