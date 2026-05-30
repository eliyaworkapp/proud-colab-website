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
import { cn } from "@/lib/utils";
import {
  societySizeOptions,
  talentWaitlistReasons,
} from "@/content/education";

const inputClass =
  "min-h-11 w-full rounded-lg border border-proud-navy/20 bg-white px-4 py-2.5 text-base text-proud-navy outline-none transition-colors placeholder:text-proud-navy/40 focus:border-proud-sage focus:ring-2 focus:ring-proud-sage/20 sm:text-sm";

const labelClass = "mb-1.5 text-sm font-semibold text-proud-navy";

const selectTriggerClass =
  "h-11 w-full min-h-11 border-proud-navy/20 bg-white text-proud-navy shadow-xs focus-visible:border-proud-sage focus-visible:ring-proud-sage/20 data-[placeholder]:text-proud-navy/40";

const countryOptions = [
  { value: "AU", label: "Australia" },
  { value: "NZ", label: "New Zealand" },
  { value: "US", label: "United States" },
  { value: "GB", label: "United Kingdom" },
  { value: "FR", label: "France" },
  { value: "OTHER", label: "Other" },
] as const;

type WaitlistVariant = "talent" | "society";

function FormSelectField({
  id,
  label,
  name,
  placeholder,
  value,
  onValueChange,
  options,
  error,
}: {
  id: string;
  label: string;
  name: string;
  placeholder: string;
  value: string;
  onValueChange: (value: string) => void;
  options: { value: string; label: string }[];
  error?: string;
}) {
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
        <p className="mt-1.5 text-xs text-destructive">{error}</p>
      ) : null}
    </div>
  );
}

export function WaitlistForm({
  variant,
  className,
}: {
  variant: WaitlistVariant;
  className?: string;
}) {
  const [submitted, setSubmitted] = useState(false);
  const [reason, setReason] = useState("");
  const [country, setCountry] = useState("");
  const [societySize, setSocietySize] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const errors: Record<string, string> = {};
    if (variant === "talent") {
      if (!reason) errors.reason = "Please select what brings you here.";
      if (!country) errors.country = "Please select your country.";
    } else if (!societySize) {
      errors.societySize = "Please select your society size.";
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setFieldErrors({});
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div
        className={cn(
          "rounded-xl border border-proud-sage/30 bg-white p-8 text-center",
          className
        )}
      >
        <p className="text-lg font-bold text-proud-navy">You&apos;re on the list.</p>
        <p className="mt-2 text-sm text-proud-navy/80">
          We&apos;ll be in touch when cohort dates are announced.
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
    >
      <h3 className="mb-6 text-lg font-extrabold uppercase text-proud-navy">
        {variant === "talent" ? "Join the waitlist" : "Reserve your Society's place"}
      </h3>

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

        {variant === "society" ? (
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
              id="society-size"
              label="Society size"
              name="societySize"
              placeholder="Select size"
              value={societySize}
              onValueChange={(value) => {
                setSocietySize(value);
                setFieldErrors((prev) => {
                  const next = { ...prev };
                  delete next.societySize;
                  return next;
                });
              }}
              options={societySizeOptions.map((size) => ({
                value: size,
                label: `${size} Talent`,
              }))}
              error={fieldErrors.societySize}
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
              <span className="font-normal text-proud-navy/60">(optional)</span>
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

      <Button
        type="submit"
        variant="proud"
        size="cta"
        className="mt-6 h-auto min-h-11 w-full whitespace-normal py-3 sm:w-auto"
      >
        {variant === "talent" ? "Join the waitlist" : "Reserve our place"}
      </Button>
    </form>
  );
}
