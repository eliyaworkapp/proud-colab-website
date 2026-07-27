"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { riseUpProudFormContent } from "@/content/rise-up-proud";
import { cn } from "@/lib/utils";

const inputClass =
  "min-h-11 w-full rounded-lg border border-proud-navy/20 bg-white px-4 py-2.5 text-base text-proud-navy outline-none transition-colors placeholder:text-proud-placeholder focus-visible:border-proud-sage focus-visible:ring-[3px] focus-visible:ring-proud-focus-ring sm:text-sm";

const labelClass = "mb-1.5 text-sm font-semibold text-proud-navy";

const selectTriggerClass =
  "h-11 w-full min-h-11 border-proud-navy/20 bg-white text-proud-navy shadow-xs focus-visible:border-proud-sage focus-visible:ring-[3px] focus-visible:ring-proud-focus-ring data-[placeholder]:text-proud-placeholder";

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
  optionalLabel,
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
  optionalLabel?: string;
}) {
  const errorId = `${id}-error`;

  return (
    <div className="space-y-2">
      <Label htmlFor={id} className={labelClass}>
        {label}
        {!required && optionalLabel ? (
          <>
            {" "}
            <span className="font-normal text-proud-text-subtle">
              {optionalLabel}
            </span>
          </>
        ) : null}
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

function ConsentRow({
  id,
  checked,
  onCheckedChange,
  label,
  required,
  error,
}: {
  id: string;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  label: string;
  required?: boolean;
  error?: string;
}) {
  const errorId = `${id}-error`;

  return (
    <div className="space-y-1.5">
      <div className="flex items-start gap-3">
        <Checkbox
          id={id}
          checked={checked}
          onCheckedChange={(value) => onCheckedChange(value === true)}
          aria-required={required}
          aria-invalid={!!error}
          aria-describedby={error ? errorId : undefined}
          className="mt-0.5 border-proud-navy/30 data-[state=checked]:border-proud-navy data-[state=checked]:bg-proud-navy"
        />
        <Label
          htmlFor={id}
          className="text-sm font-normal leading-relaxed text-proud-navy"
        >
          {label}
          {required ? <span className="sr-only"> (required)</span> : null}
        </Label>
      </div>
      {error ? (
        <p id={errorId} className="pl-7 text-xs text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function RiseUpProudSignupForm({ className }: { className?: string }) {
  const copy = riseUpProudFormContent;
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [country, setCountry] = useState("");
  const [interestTrack, setInterestTrack] = useState("");
  const [hearAbout, setHearAbout] = useState("");
  const [conferenceConsent, setConferenceConsent] = useState(false);
  const [marketingConsent, setMarketingConsent] = useState(false);
  const [photoConsent, setPhotoConsent] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const showLeadershipFields = interestTrack === "leadership";

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const errors: Record<string, string> = {};
    if (!country) errors.country = copy.validation.country;
    if (!interestTrack) errors.interestTrack = copy.validation.interestTrack;
    if (!conferenceConsent) {
      errors.conferenceConsent = copy.validation.conferenceConsent;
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

    const body = {
      formType: "rise-up-proud" as const,
      name: data.get("name"),
      email: data.get("email"),
      country,
      interestTrack,
      organisation: showLeadershipFields
        ? data.get("organisation") || undefined
        : undefined,
      role: showLeadershipFields ? data.get("role") || undefined : undefined,
      hearAbout: hearAbout || undefined,
      linkedin: data.get("linkedin") || undefined,
      conferenceConsent,
      marketingConsent,
      photoConsent,
    };

    try {
      const response = await fetch("/api/mailchimp/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (!response.ok) {
        setSubmitError(copy.submitError);
        return;
      }

      setSubmitted(true);
    } catch {
      setSubmitError(copy.submitError);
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
        <p className="text-lg font-bold text-proud-navy">
          {copy.success.headline}
        </p>
        <p className="mt-2 text-sm text-proud-text-muted">{copy.success.body}</p>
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
      <div className="grid min-w-0 gap-5 sm:grid-cols-2 sm:gap-6">
        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="rup-full-name" className={labelClass}>
            {copy.fullName}
          </Label>
          <input
            id="rup-full-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            className={inputClass}
          />
        </div>

        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="rup-email" className={labelClass}>
            {copy.email}
          </Label>
          <input
            id="rup-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            className={inputClass}
          />
        </div>

        <FormSelectField
          id="rup-country"
          label={copy.country}
          name="country"
          placeholder={copy.selectCountry}
          value={country}
          onValueChange={(value) => {
            setCountry(value);
            setFieldErrors((prev) => {
              const next = { ...prev };
              delete next.country;
              return next;
            });
          }}
          options={copy.countries.map((c) => ({
            value: c.value,
            label: c.label,
          }))}
          error={fieldErrors.country}
        />

        <FormSelectField
          id="rup-interest-track"
          label={copy.interestTrack}
          name="interestTrack"
          placeholder={copy.selectTrack}
          value={interestTrack}
          onValueChange={(value) => {
            setInterestTrack(value);
            setFieldErrors((prev) => {
              const next = { ...prev };
              delete next.interestTrack;
              return next;
            });
          }}
          options={copy.interestTracks.map((track) => ({
            value: track.value,
            label: track.label,
          }))}
          error={fieldErrors.interestTrack}
        />

        {showLeadershipFields ? (
          <>
            <div className="space-y-2">
              <Label htmlFor="rup-organisation" className={labelClass}>
                {copy.organisationName}{" "}
                <span className="font-normal text-proud-text-subtle">
                  {copy.optional}
                </span>
              </Label>
              <input
                id="rup-organisation"
                name="organisation"
                type="text"
                autoComplete="organization"
                className={inputClass}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="rup-role" className={labelClass}>
                {copy.jobTitle}{" "}
                <span className="font-normal text-proud-text-subtle">
                  {copy.optional}
                </span>
              </Label>
              <input
                id="rup-role"
                name="role"
                type="text"
                autoComplete="organization-title"
                className={inputClass}
              />
            </div>
          </>
        ) : null}

        <FormSelectField
          id="rup-hear-about"
          label={copy.hearAbout}
          name="hearAbout"
          placeholder={copy.selectOne}
          value={hearAbout}
          onValueChange={setHearAbout}
          options={copy.hearAboutOptions.map((option) => ({
            value: option.value,
            label: option.label,
          }))}
          required={false}
          optionalLabel={copy.optional}
        />

        <div className="space-y-2">
          <Label htmlFor="rup-linkedin" className={labelClass}>
            {copy.linkedin}{" "}
            <span className="font-normal text-proud-text-subtle">
              {copy.optional}
            </span>
          </Label>
          <input
            id="rup-linkedin"
            name="linkedin"
            type="url"
            inputMode="url"
            placeholder="https://linkedin.com/in/…"
            className={inputClass}
          />
        </div>
      </div>

      <fieldset className="mt-8 space-y-4">
        <legend className="sr-only">Consent</legend>
        <ConsentRow
          id="rup-conference-consent"
          checked={conferenceConsent}
          onCheckedChange={(checked) => {
            setConferenceConsent(checked);
            setFieldErrors((prev) => {
              const next = { ...prev };
              delete next.conferenceConsent;
              return next;
            });
          }}
          label={copy.consents.conference}
          required
          error={fieldErrors.conferenceConsent}
        />
        <ConsentRow
          id="rup-marketing-consent"
          checked={marketingConsent}
          onCheckedChange={setMarketingConsent}
          label={copy.consents.marketing}
        />
        <ConsentRow
          id="rup-photo-consent"
          checked={photoConsent}
          onCheckedChange={setPhotoConsent}
          label={copy.consents.photo}
        />
      </fieldset>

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
        {isSubmitting ? copy.submitting : copy.submit}
      </Button>

      <p className="mt-3 text-xs text-proud-text-subtle">
        {copy.privacyNote.before}
        <Link
          href="/privacy"
          className="font-semibold text-proud-sage underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-proud-focus-ring"
        >
          {copy.privacyNote.link}
        </Link>
        {copy.privacyNote.after}
      </p>
    </form>
  );
}
