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
  opensInNewTabLabel: string;
  className?: string;
};

export function SocialNavLink({
  href,
  label,
  icon,
  opensInNewTabLabel,
  className,
}: SocialNavLinkProps) {
  const Icon = socialIcons[icon];

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label} ${opensInNewTabLabel}`}
      className={cn(
        "inline-flex min-h-11 min-w-11 items-center justify-center rounded-full text-proud-navy transition-colors hover:bg-proud-navy/8 hover:text-proud-sage focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-proud-focus-ring",
        className
      )}
    >
      <Icon className="size-[18px]" strokeWidth={1.75} aria-hidden />
    </a>
  );
}
