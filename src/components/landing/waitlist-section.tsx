"use client";

import { useState } from "react";
import { FormConsentNote } from "@/components/forms/form-consent-note";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import type { SiteContent } from "@/content";
import { cn } from "@/lib/utils";

const inputClass =
  "min-h-11 w-full rounded-lg border border-proud-navy/20 bg-white px-4 py-2.5 text-base text-proud-navy outline-none transition-colors placeholder:text-proud-placeholder focus-visible:border-proud-sage focus-visible:ring-[3px] focus-visible:ring-proud-focus-ring sm:text-sm";

export function WaitlistSection({
  content,
  locale,
}: {
  content: SiteContent;
  locale: string;
}) {
  const { waitlistContent, formsContent } = content;
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError(null);

    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const response = await fetch("/api/mailchimp/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          formType: "waitlist",
          email: data.get("email"),
          locale,
        }),
      });

      if (!response.ok) {
        setSubmitError(formsContent.submitError);
        return;
      }

      setSubmitted(true);
    } catch {
      setSubmitError(formsContent.submitError);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section id={waitlistContent.id} className="bg-proud-light-blue">
      <div className="mx-auto max-w-3xl px-4 py-12 text-center sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <p className="text-xs font-bold uppercase tracking-[0.15em] text-proud-sage">
          {waitlistContent.eyebrow}
        </p>
        <h2 className="mt-3 text-balance text-2xl font-extrabold uppercase tracking-tight text-proud-navy sm:text-3xl">
          {waitlistContent.headline}
        </h2>
        <div className="mx-auto mt-4 max-w-xl space-y-2 text-proud-text-muted">
          {waitlistContent.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <div role="status" aria-live="polite" className="mx-auto mt-8 max-w-lg">
          {submitted ? (
            <div className="rounded-xl border border-proud-sage/30 bg-white p-8 text-center shadow-sm">
              <p className="text-lg font-bold text-proud-navy">
                {waitlistContent.success.headline}
              </p>
              <p className="mt-2 text-sm text-proud-text-muted">
                {waitlistContent.success.body}
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="flex flex-col gap-3 text-left sm:flex-row sm:items-end">
                <div className="flex-1 space-y-1.5">
                  <Label
                    htmlFor="waitlist-email"
                    className="text-sm font-semibold text-proud-navy"
                  >
                    {waitlistContent.form.emailLabel}
                  </Label>
                  <input
                    id="waitlist-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder={waitlistContent.form.emailPlaceholder}
                    aria-invalid={submitError ? true : undefined}
                    aria-describedby={
                      submitError ? "waitlist-email-error" : undefined
                    }
                    className={cn(
                      inputClass,
                      "sm:flex-1",
                      submitError && "border-destructive"
                    )}
                  />
                </div>
                <Button
                  type="submit"
                  variant="proud"
                  size="cta"
                  disabled={isSubmitting}
                  className="h-auto min-h-11 shrink-0 whitespace-normal py-3"
                >
                  {isSubmitting
                    ? formsContent.submitting
                    : waitlistContent.form.submitLabel}
                </Button>
              </div>

              {submitError ? (
                <p
                  id="waitlist-email-error"
                  className="mt-3 text-left text-sm text-destructive"
                >
                  {submitError}
                </p>
              ) : null}

              <p className="mt-4 text-left text-xs text-proud-text-subtle">
                {waitlistContent.form.note}
              </p>
              <FormConsentNote
                text={formsContent.consent}
                className="mt-2 text-left text-xs text-proud-text-subtle"
              />
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
