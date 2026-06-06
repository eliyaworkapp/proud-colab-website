import Image from "next/image";
import Link from "next/link";
import { Rocket } from "lucide-react";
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

type SectionTone =
  | "cream"
  | "light"
  | "light-yellow"
  | "mint"
  | "navy"
  | "gold"
  | "sage"
  | "white";

const toneClasses: Record<SectionTone, string> = {
  cream: "bg-proud-cream text-proud-navy",
  light: "bg-proud-light-blue text-proud-navy",
  "light-yellow": "bg-proud-light-yellow text-proud-navy",
  mint: "bg-proud-mint text-proud-navy",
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

type HeroImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export function EducationHero({
  eyebrow,
  headline,
  subheadline,
  image,
  children,
}: {
  eyebrow: string;
  headline: string;
  subheadline?: string;
  image?: HeroImage;
  children?: React.ReactNode;
}) {
  const textContent = (
    <div className={cn(!image && "mx-auto max-w-4xl")}>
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

  if (!image) {
    return textContent;
  }

  return (
    <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
      {textContent}
      <div className="w-full">
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          priority
          className="mx-auto h-auto w-full max-w-xl lg:max-w-none"
        />
      </div>
    </div>
  );
}

export function SplitSection({
  children,
  image,
  imagePosition = "right",
}: {
  children: React.ReactNode;
  image: HeroImage;
  imagePosition?: "left" | "right";
}) {
  const imageBlock = (
    <div className="w-full">
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        className="mx-auto h-auto w-full max-w-md lg:max-w-none"
      />
    </div>
  );

  return (
    <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
      {imagePosition === "left" ? imageBlock : null}
      <div>{children}</div>
      {imagePosition === "right" ? imageBlock : null}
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
        <div className="flex items-start gap-4 lg:items-center lg:gap-6">
          <Rocket
            className={cn(
              "mt-0.5 size-8 shrink-0 sm:size-10",
              tone === "navy" ? "text-proud-gold" : "text-proud-navy"
            )}
            aria-hidden
          />
          <div
            className={cn(
              "max-w-3xl text-sm leading-relaxed sm:text-base md:text-lg",
              tone === "navy" ? "text-white" : "text-proud-navy"
            )}
          >
            {children}
          </div>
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
  avatarSrc,
  illustrationSrc,
}: {
  quote: string;
  attribution: string;
  role?: string;
  centered?: boolean;
  onDark?: boolean;
  avatarSrc?: string;
  illustrationSrc?: string;
}) {
  const hasVisualLayout = avatarSrc || illustrationSrc;

  if (!hasVisualLayout) {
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

  return (
    <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
      <blockquote className="relative space-y-6">
        <span
          className="block text-6xl font-serif leading-none text-proud-gold sm:text-7xl md:text-8xl"
          aria-hidden
        >
          &ldquo;
        </span>
        <p className="text-lg font-bold leading-relaxed italic text-proud-navy sm:text-xl md:text-2xl lg:text-3xl">
          {quote}
        </p>
        <footer className="flex items-center gap-4">
          {avatarSrc ? (
            <Image
              src={avatarSrc}
              alt={attribution}
              width={80}
              height={80}
              className="size-16 shrink-0 rounded-full object-cover sm:size-20"
            />
          ) : null}
          <div>
            <p className="text-sm font-bold uppercase tracking-wide text-proud-navy sm:text-base">
              {attribution}
            </p>
            {role ? (
              <p className="mt-1 text-xs text-proud-navy/70 sm:text-sm">{role}</p>
            ) : null}
          </div>
        </footer>
        <span
          className="absolute right-0 bottom-0 text-6xl font-serif leading-none text-proud-gold sm:text-7xl"
          aria-hidden
        >
          &rdquo;
        </span>
      </blockquote>
      {illustrationSrc ? (
        <div className="w-full">
          <Image
            src={illustrationSrc}
            alt=""
            width={320}
            height={280}
            className="mx-auto h-auto w-full max-w-sm lg:max-w-none"
          />
        </div>
      ) : null}
    </div>
  );
}

export function PathCard({
  eyebrow,
  headline,
  body,
  cta,
  href,
  imageSrc,
}: {
  eyebrow: string;
  headline: string;
  body: string;
  cta: string;
  href: string;
  imageSrc?: string;
}) {
  return (
    <Card className="h-full overflow-hidden border-proud-navy/15 bg-white shadow-md">
      <CardContent className="flex h-full flex-col gap-4 p-0">
        {imageSrc ? (
          <div className="relative aspect-[10/7] w-full overflow-hidden bg-proud-light-blue/50">
            <Image
              src={imageSrc}
              alt=""
              width={400}
              height={280}
              className="h-full w-full object-cover"
            />
          </div>
        ) : null}
        <div className="flex flex-1 flex-col gap-4 p-6 sm:p-8">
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
        </div>
      </CardContent>
    </Card>
  );
}

export function DimensionCard({
  title,
  description,
  iconSrc,
}: {
  title: string;
  description: string;
  iconSrc?: string;
}) {
  return (
    <div className="rounded-xl border border-proud-navy/10 bg-white p-5 shadow-md sm:p-6">
      {iconSrc ? (
        <Image
          src={iconSrc}
          alt=""
          width={48}
          height={48}
          className="mb-3 size-10 sm:size-12"
        />
      ) : null}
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
    <div className="flex flex-col gap-3 rounded-xl bg-white/10 p-4 shadow-sm sm:gap-4 sm:p-5 md:grid md:grid-cols-2 md:gap-6">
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
    <div className="rounded-xl border border-proud-navy/10 bg-white p-5 text-center shadow-md sm:p-6">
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
    <div className="rounded-xl border border-white/20 bg-white/5 p-5 shadow-md sm:p-6">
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
