import Link from "next/link";
import { Instagram, Linkedin } from "lucide-react";
import { cn } from "@/lib/utils";

const socialIcons = {
  instagram: Instagram,
  linkedin: Linkedin,
} as const;

export type SocialNavLinkProps = {
  href: string;
  label: string;
  icon: keyof typeof socialIcons;
  className?: string;
};

export function SocialNavLink({
  href,
  label,
  icon,
  className,
}: SocialNavLinkProps) {
  const Icon = socialIcons[icon];

  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label} (opens in new tab)`}
      className={cn(
        "inline-flex min-h-11 min-w-11 items-center justify-center rounded-full text-proud-navy transition-colors hover:bg-proud-navy/8 hover:text-proud-sage focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-proud-focus-ring",
        className
      )}
    >
      <Icon className="size-[18px]" strokeWidth={1.75} aria-hidden />
    </Link>
  );
}
