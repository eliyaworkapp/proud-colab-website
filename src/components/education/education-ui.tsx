import Link from "next/link";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardTitle,
} from "@/components/ui/card";

const containerClass =
  "mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8";

type SectionTone = "cream" | "light" | "navy" | "gold" | "sage" | "white";

const toneClasses: Record<SectionTone, string> = {
  cream: "bg-proud-cream text-proud-navy",
  light: "bg-proud-light-blue text-proud-navy",
  navy: "bg-proud-navy text-white",
  gold: "bg-proud-gold text-proud-navy",
  sage: "bg-proud-sage text-white",
  white: "bg-white text-proud-navy",
};

export function EducationSection({
  id,
  tone = "cream",
  className,
  children,
  padding = "default",
}: {
  id?: string;
  tone?: SectionTone;
  className?: string;
  children: React.ReactNode;
  padding?: "default" | "compact";
}) {
  return (
    <section
      id={id}
      className={cn(toneClasses[tone], className)}
    >
      <div
        className={cn(
          containerClass,
          padding === "default"
            ? "py-10 sm:py-16 lg:py-24"
            : "py-8 sm:py-12 lg:py-16"
        )}
      >
        {children}
      </div>
    </section>
  );
}

export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        "text-xs font-bold uppercase tracking-[0.12em] text-proud-sage sm:text-sm sm:tracking-[0.2em]",
        className
      )}
    >
      {children}
    </p>
  );
}

export function EducationHero({
  eyebrow,
  headline,
  subheadline,
  children,
}: {
  eyebrow: string;
  headline: string;
  subheadline?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="mx-auto max-w-4xl">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h1 className="mt-3 text-balance text-2xl font-extrabold uppercase leading-[1.15] tracking-tight text-proud-navy sm:mt-4 sm:text-3xl md:text-4xl lg:text-5xl">
        {headline}
      </h1>
      {subheadline ? (
        <p className="mt-4 text-base font-medium leading-snug text-proud-sage sm:mt-6 sm:text-lg md:text-xl">
          {subheadline}
        </p>
      ) : null}
      {children ? (
        <div className="mt-6 space-y-4 text-sm leading-relaxed text-proud-navy/90 sm:mt-8 sm:text-base">
          {children}
        </div>
      ) : null}
    </div>
  );
}

export function SectionLabel({
  children,
  onDark,
}: {
  children: React.ReactNode;
  onDark?: boolean;
}) {
  return (
    <p
      className={cn(
        "mb-3 text-xs font-bold uppercase tracking-[0.15em]",
        onDark ? "text-proud-gold" : "text-proud-sage"
      )}
    >
      {children}
    </p>
  );
}

export function SectionHeadline({
  children,
  onDark,
  className,
}: {
  children: React.ReactNode;
  onDark?: boolean;
  className?: string;
}) {
  return (
    <h2
      className={cn(
        "text-balance text-xl font-extrabold uppercase leading-tight tracking-tight sm:text-2xl md:text-3xl lg:text-4xl",
        onDark ? "text-proud-gold" : "text-proud-navy",
        className
      )}
    >
      {children}
    </h2>
  );
}

export function AnnouncementBanner({
  children,
  cta,
  ctaHref = "#waitlist",
  tone = "navy",
}: {
  children: React.ReactNode;
  cta: string;
  ctaHref?: string;
  tone?: "navy" | "gold";
}) {
  return (
    <EducationSection tone={tone} padding="compact">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
        <div
          className={cn(
            "max-w-3xl text-sm leading-relaxed sm:text-base md:text-lg",
            tone === "navy" ? "text-proud-gold" : "text-proud-navy"
          )}
        >
          {children}
        </div>
        <Button
          variant="proud"
          size="cta"
          className={cn(
            "h-auto min-h-11 w-full shrink-0 whitespace-normal px-5 py-3 text-center text-xs leading-snug sm:w-auto sm:text-sm",
            tone === "navy" &&
              "bg-proud-gold text-proud-navy hover:bg-proud-gold/90"
          )}
          asChild
        >
          <Link href={ctaHref}>{cta}</Link>
        </Button>
      </div>
    </EducationSection>
  );
}

export function PullQuote({
  quote,
  attribution,
  role,
  centered,
  onDark,
}: {
  quote: string;
  attribution: string;
  role?: string;
  centered?: boolean;
  onDark?: boolean;
}) {
  return (
    <blockquote
      className={cn(
        "space-y-4",
        centered && "mx-auto max-w-3xl text-center",
        onDark && "text-white"
      )}
    >
      <p
        className={cn(
          "text-lg font-medium leading-relaxed italic sm:text-xl md:text-2xl lg:text-3xl",
          onDark && "text-white"
        )}
      >
        &ldquo;{quote}&rdquo;
      </p>
      <footer
        className={cn(
          "text-xs font-semibold sm:text-sm md:text-base",
          onDark && "text-white/90"
        )}
      >
        <span>— {attribution}</span>
        {role ? (
          <span className="mt-1 block font-normal opacity-80">{role}</span>
        ) : null}
      </footer>
    </blockquote>
  );
}

export function PathCard({
  eyebrow,
  headline,
  body,
  cta,
  href,
}: {
  eyebrow: string;
  headline: string;
  body: string;
  cta: string;
  href: string;
}) {
  return (
    <Card className="h-full border-proud-navy/15 bg-white shadow-sm">
      <CardContent className="flex h-full flex-col gap-4 p-6 sm:p-8">
        <p className="text-xs font-bold uppercase tracking-wide text-proud-sage">
          {eyebrow}
        </p>
        <CardTitle className="text-balance text-base font-extrabold uppercase leading-snug text-proud-navy sm:text-lg md:text-xl">
          {headline}
        </CardTitle>
        <CardDescription className="flex-1 text-sm leading-relaxed text-proud-navy/90 sm:text-base">
          {body}
        </CardDescription>
        <Button
          variant="proud"
          size="cta"
          className="h-auto min-h-11 w-full whitespace-normal px-4 py-3 text-center text-xs leading-snug sm:text-sm"
          asChild
        >
          <Link href={href}>{cta}</Link>
        </Button>
      </CardContent>
    </Card>
  );
}

export function DimensionCard({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-xl border border-proud-navy/10 bg-white p-5 sm:p-6">
      <h3 className="mb-2 text-base font-bold text-proud-sage sm:text-lg">
        {title}
      </h3>
      <p className="text-sm leading-relaxed text-proud-navy/90 sm:text-base">
        {description}
      </p>
    </div>
  );
}

export function ProcessStep({
  step,
  label,
  description,
}: {
  step: string;
  label: string;
  description: string;
}) {
  return (
    <div className="border-l-4 border-proud-gold pl-4 sm:pl-6">
      <p className="text-xs font-bold uppercase tracking-wide text-proud-sage">
        {step}
      </p>
      <h3 className="mt-1 mb-3 text-base font-extrabold uppercase text-proud-navy sm:text-lg">
        {label}
      </h3>
      <p className="text-sm leading-relaxed text-proud-navy/90 sm:text-base">
        {description}
      </p>
    </div>
  );
}

export function ComparisonRow({
  negative,
  positive,
}: {
  negative: string;
  positive: string;
}) {
  return (
    <div className="flex flex-col gap-3 rounded-xl bg-white/10 p-4 sm:gap-4 sm:p-5 md:grid md:grid-cols-2 md:gap-6">
      <p className="text-sm leading-relaxed sm:text-base">
        <span className="mr-2 inline-block shrink-0 text-proud-gold" aria-hidden>
          ✕
        </span>
        {negative}
      </p>
      <p className="text-sm leading-relaxed sm:text-base">
        <span className="mr-2 inline-block shrink-0 text-proud-gold" aria-hidden>
          ✓
        </span>
        {positive}
      </p>
    </div>
  );
}

export function StatCard({
  value,
  label,
  detail,
  source,
}: {
  value: string;
  label: string;
  detail: string;
  source: string;
}) {
  return (
    <div className="rounded-xl border border-proud-navy/10 bg-white p-5 text-center sm:p-6">
      <p className="text-3xl font-extrabold text-proud-gold sm:text-4xl md:text-5xl">
        {value}
      </p>
      <p className="mt-2 text-sm font-bold uppercase tracking-wide text-proud-navy">
        {label}
      </p>
      <p className="mt-2 text-sm leading-relaxed text-proud-navy/80">
        {detail}
      </p>
      <p className="mt-3 text-xs text-proud-navy/60 italic">({source})</p>
    </div>
  );
}

export function PhaseCard({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-xl border border-white/20 bg-white/5 p-5 sm:p-6">
      <h3 className="mb-3 text-base font-bold text-proud-gold sm:text-lg">
        {title}
      </h3>
      <p className="text-sm leading-relaxed text-white/90 sm:text-base">
        {description}
      </p>
    </div>
  );
}

export function CheckList({ items }: { items: readonly string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li
          key={item}
          className="flex gap-3 text-sm leading-relaxed sm:text-base"
        >
          <span className="mt-0.5 shrink-0 font-bold text-proud-gold">—</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
