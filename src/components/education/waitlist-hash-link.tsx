"use client";

import type { ComponentProps } from "react";
import { navigateToWaitlistHash } from "@/lib/waitlist-navigation";

export function WaitlistHashLink({
  href,
  onClick,
  ...props
}: ComponentProps<"a"> & { href: string }) {
  function handleClick(event: React.MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    onClick?.(event);
    if (!event.defaultPrevented) {
      navigateToWaitlistHash(href);
    }
  }

  return <a href={href} onClick={handleClick} {...props} />;
}
