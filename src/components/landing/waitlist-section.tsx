"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { FormConsentNote } from "@/components/forms/form-consent-note";
import { waitlistContent } from "@/content/landing";
import { cn } from "@/lib/utils";

const inputClass =
  "min-h-11 w-full rounded-lg border border-proud-navy/20 bg-white px-4 py-2.5 text-base text-proud-navy outline-none transition-colors placeholder:text-proud-navy/40 focus:border-proud-sage focus:ring-2 focus:ring-proud-sage/20 sm:text-sm";

export function WaitlistSection() {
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
        }),
      });

      if (!response.ok) {
        setSubmitError(
          "We couldn't add you to the waitlist. Please try again in a moment."
        );
        return;
      }

      setSubmitted(true);
    } catch {
      setSubmitError(
        "We couldn't add you to the waitlist. Please try again in a moment."
      );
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
        <div className="mx-auto mt-4 max-w-xl space-y-2 text-proud-navy/80">
          {waitlistContent.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        {submitted ? (
          <div className="mx-auto mt-8 max-w-lg rounded-xl border border-proud-sage/30 bg-white p-8 text-center shadow-sm">
            <p className="text-lg font-bold text-proud-navy">
              {waitlistContent.success.headline}
            </p>
            <p className="mt-2 text-sm text-proud-navy/80">
              {waitlistContent.success.body}
            </p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-8 max-w-lg"
          >
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                id="waitlist-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder={waitlistContent.form.emailPlaceholder}
                className={cn(inputClass, "sm:flex-1")}
              />
              <Button
                type="submit"
                variant="proud"
                size="cta"
                disabled={isSubmitting}
                className="h-auto min-h-11 shrink-0 whitespace-normal py-3"
              >
                {isSubmitting
                  ? "Submitting…"
                  : waitlistContent.form.submitLabel}
              </Button>
            </div>

            {submitError ? (
              <p className="mt-3 text-sm text-destructive">{submitError}</p>
            ) : null}

            <p className="mt-4 text-xs text-proud-navy/60">
              {waitlistContent.form.note}
            </p>
            <FormConsentNote className="mt-2 text-xs text-proud-navy/60" />
          </form>
        )}
      </div>
    </section>
  );
}
