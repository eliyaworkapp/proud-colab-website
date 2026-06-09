"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { FormConsentNote } from "@/components/forms/form-consent-note";
import { cn } from "@/lib/utils";
import {
  organisationSizeOptions,
  talentWaitlistReasons,
} from "@/content/education";

const inputClass =
  "min-h-11 w-full rounded-lg border border-proud-navy/20 bg-white px-4 py-2.5 text-base text-proud-navy outline-none transition-colors placeholder:text-proud-placeholder focus-visible:border-proud-sage focus-visible:ring-[3px] focus-visible:ring-proud-focus-ring sm:text-sm";

const labelClass = "mb-1.5 text-sm font-semibold text-proud-navy";

const selectTriggerClass =
  "h-11 w-full min-h-11 border-proud-navy/20 bg-white text-proud-navy shadow-xs focus-visible:border-proud-sage focus-visible:ring-[3px] focus-visible:ring-proud-focus-ring data-[placeholder]:text-proud-placeholder";

const countryOptions = [
  { value: "AU", label: "Australia" },
  { value: "NZ", label: "New Zealand" },
  { value: "US", label: "United States" },
  { value: "GB", label: "United Kingdom" },
  { value: "FR", label: "France" },
  { value: "OTHER", label: "Other" },
] as const;

type WaitlistVariant = "talent" | "organisation";

function FormSelectField({
  id,
  label,
  name,
  placeholder,
  value,
  onValueChange,
  options,
  error,
  required = true,
}: {
  id: string;
  label: string;
  name: string;
  placeholder: string;
  value: string;
  onValueChange: (value: string) => void;
  options: { value: string; label: string }[];
  error?: string;
  required?: boolean;
}) {
  const errorId = `${id}-error`;

  return (
    <div className="space-y-2">
      <Label htmlFor={id} className={labelClass}>
        {label}
      </Label>
      <Select value={value || undefined} onValueChange={onValueChange}>
        <SelectTrigger
          id={id}
          className={cn(selectTriggerClass, error && "border-destructive")}
          aria-invalid={!!error}
          aria-required={required}
          aria-describedby={error ? errorId : undefined}
        >
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent position="popper" className="max-h-[min(16rem,50vh)]">
          {options.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <input type="hidden" name={name} value={value} readOnly />
      {error ? (
        <p id={errorId} className="mt-1.5 text-xs text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function WaitlistForm({
  variant,
  className,
  submitLabel,
  formNote,
  hideHeading,
}: {
  variant: WaitlistVariant;
  className?: string;
  submitLabel?: string;
  formNote?: string;
  hideHeading?: boolean;
}) {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [reason, setReason] = useState("");
  const [country, setCountry] = useState("");
  const [organisationSize, setOrganisationSize] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const errors: Record<string, string> = {};
    if (variant === "talent") {
      if (!reason) errors.reason = "Please select what brings you here.";
      if (!country) errors.country = "Please select your country.";
    } else if (!organisationSize) {
      errors.organisationSize = "Please select your organisation size.";
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setFieldErrors({});
    setSubmitError(null);
    setIsSubmitting(true);

    const form = e.currentTarget;
    const data = new FormData(form);

    const body =
      variant === "talent"
        ? {
            formType: "talent" as const,
            firstName: data.get("firstName"),
            email: data.get("email"),
            reason: data.get("reason") ?? reason,
            country: data.get("country") ?? country,
          }
        : {
            formType: "organisation" as const,
            firstName: data.get("firstName"),
            email: data.get("email"),
            organisation: data.get("organisation"),
            role: data.get("role"),
            organisationSize: data.get("organisationSize") ?? organisationSize,
            challenge: data.get("challenge"),
          };

    try {
      const response = await fetch("/api/mailchimp/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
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

  if (submitted) {
    return (
      <div
        role="status"
        aria-live="polite"
        className={cn(
          "rounded-xl border border-proud-sage/30 bg-white p-8 text-center",
          className
        )}
      >
        <p className="text-lg font-bold text-proud-navy">You&apos;re on the list.</p>
        <p className="mt-2 text-sm text-proud-text-muted">
          Watch your inbox! Cohort dates landing in 2 weeks.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={cn(
        "rounded-xl border border-proud-navy/10 bg-white p-4 shadow-sm sm:p-6 md:p-8",
        className
      )}
      noValidate
    >
      {hideHeading ? null : (
        <h3 className="mb-6 text-lg font-extrabold uppercase text-proud-navy">
          {variant === "talent"
            ? "Join the waitlist"
            : "Reserve your organisation's place"}
        </h3>
      )}

      <div className="grid min-w-0 gap-5 sm:grid-cols-2 sm:gap-6">
        <div className="space-y-2">
          <Label htmlFor={`${variant}-first-name`} className={labelClass}>
            First name
          </Label>
          <input
            id={`${variant}-first-name`}
            name="firstName"
            type="text"
            required
            className={inputClass}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor={`${variant}-email`} className={labelClass}>
            Email
          </Label>
          <input
            id={`${variant}-email`}
            name="email"
            type="email"
            required
            className={inputClass}
          />
        </div>

        {variant === "organisation" ? (
          <>
            <div className="space-y-2">
              <Label htmlFor="organisation" className={labelClass}>
                Organisation name
              </Label>
              <input
                id="organisation"
                name="organisation"
                type="text"
                required
                className={inputClass}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="role" className={labelClass}>
                Role / title
              </Label>
              <input
                id="role"
                name="role"
                type="text"
                required
                className={inputClass}
              />
            </div>
            <FormSelectField
              id="organisation-size"
              label="Organisation size"
              name="organisationSize"
              placeholder="Select size"
              value={organisationSize}
              onValueChange={(value) => {
                setOrganisationSize(value);
                setFieldErrors((prev) => {
                  const next = { ...prev };
                  delete next.organisationSize;
                  return next;
                });
              }}
              options={organisationSizeOptions.map((size) => ({
                value: size,
                label: `${size} Talent`,
              }))}
              error={fieldErrors.organisationSize}
            />
          </>
        ) : null}

        {variant === "talent" ? (
          <>
            <FormSelectField
              id="reason"
              label="What brings you here?"
              name="reason"
              placeholder="Select one"
              value={reason}
              onValueChange={(value) => {
                setReason(value);
                setFieldErrors((prev) => {
                  const next = { ...prev };
                  delete next.reason;
                  return next;
                });
              }}
              options={talentWaitlistReasons.map((r) => ({
                value: r,
                label: r,
              }))}
              error={fieldErrors.reason}
            />
            <FormSelectField
              id="country"
              label="Where are you based?"
              name="country"
              placeholder="Select country"
              value={country}
              onValueChange={(value) => {
                setCountry(value);
                setFieldErrors((prev) => {
                  const next = { ...prev };
                  delete next.country;
                  return next;
                });
              }}
              options={countryOptions.map((c) => ({
                value: c.value,
                label: c.label,
              }))}
              error={fieldErrors.country}
            />
          </>
        ) : (
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="challenge" className={labelClass}>
              What&apos;s your biggest challenge right now?{" "}
              <span className="font-normal text-proud-text-subtle">(optional)</span>
            </Label>
            <textarea
              id="challenge"
              name="challenge"
              rows={3}
              className={cn(inputClass, "resize-y")}
            />
          </div>
        )}
      </div>

      <div role="status" aria-live="polite">
        {submitError ? (
          <p className="mt-4 text-sm text-destructive">{submitError}</p>
        ) : null}
      </div>

      <Button
        type="submit"
        variant="proud"
        size="cta"
        disabled={isSubmitting}
        className="mt-6 h-auto min-h-11 w-full whitespace-normal py-3 sm:w-auto"
      >
        {isSubmitting
          ? "Submitting…"
          : submitLabel ??
            (variant === "talent"
              ? "Join the waitlist"
              : "Reserve our place")}
      </Button>

      {formNote ? (
        <p className="mt-3 text-xs text-proud-text-subtle">{formNote}</p>
      ) : null}
      <FormConsentNote className="mt-3 text-xs text-proud-text-subtle" />
    </form>
  );
}
