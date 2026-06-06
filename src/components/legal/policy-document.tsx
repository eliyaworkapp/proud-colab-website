import type { PolicyDocument } from "@/content/policies";
import { policyLastUpdated } from "@/content/policies";
import { cn } from "@/lib/utils";

function linkify(text: string) {
  const emailMatch = text.match(/^([\w.+-]+@[\w.-]+\.\w+)$/);
  if (emailMatch) {
    return (
      <a
        href={`mailto:${emailMatch[1]}`}
        className="font-medium text-proud-sage underline-offset-4 hover:underline"
      >
        {text}
      </a>
    );
  }

  const urlMatch = text.match(/^(https?:\/\/\S+|www\.\S+)$/);
  if (urlMatch) {
    const href = text.startsWith("http") ? text : `https://${text}`;
    return (
      <a
        href={href}
        className="rounded-sm font-medium text-proud-sage underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-proud-focus-ring"
        target="_blank"
        rel="noopener noreferrer"
      >
        {text}
        <span className="sr-only"> (opens in new tab)</span>
      </a>
    );
  }

  return text;
}

function PolicyParagraph({
  children,
  className,
}: {
  children: string;
  className?: string;
}) {
  return (
    <p className={cn("text-sm leading-relaxed text-proud-text-muted sm:text-base", className)}>
      {linkify(children)}
    </p>
  );
}

export function PolicyDocumentView({
  policy,
  className,
}: {
  policy: PolicyDocument;
  className?: string;
}) {
  return (
    <article className={cn("mx-auto max-w-3xl", className)}>
      <p className="text-xs font-semibold uppercase tracking-wide text-proud-sage">
        Last updated: {policyLastUpdated}
      </p>
      <h1 className="mt-3 text-balance text-2xl font-extrabold uppercase leading-tight text-proud-navy sm:text-3xl md:text-4xl">
        {policy.title}
      </h1>

      {policy.intro.length > 0 ? (
        <div className="mt-6 space-y-4 rounded-xl border border-proud-navy/10 bg-proud-cream p-5 sm:p-6">
          {policy.intro.map((paragraph, index) => (
            <PolicyParagraph key={`intro-${index}`} className="text-proud-navy">
              {paragraph}
            </PolicyParagraph>
          ))}
        </div>
      ) : null}

      <div className="mt-10 space-y-10 sm:mt-12">
        {policy.subsections.map((section, sectionIndex) => (
          <section key={`${sectionIndex}-${section.title}`}>
            <h2 className="text-lg font-bold text-proud-sage sm:text-xl">{section.title}</h2>
            <div className="mt-4 space-y-3">
              {section.paragraphs.map((paragraph, paragraphIndex) => (
                <PolicyParagraph key={`${sectionIndex}-${paragraphIndex}`}>
                  {paragraph}
                </PolicyParagraph>
              ))}
            </div>
          </section>
        ))}
      </div>
    </article>
  );
}
