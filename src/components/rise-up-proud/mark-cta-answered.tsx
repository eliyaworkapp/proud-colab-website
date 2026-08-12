"use client";

import { useEffect } from "react";
import { markRiseUpCtaAnswered } from "@/lib/rise-up-popup";

export function MarkRiseUpCtaAnswered() {
  useEffect(() => {
    markRiseUpCtaAnswered();
  }, []);

  return null;
}
