import { NextResponse } from "next/server";

import type { MailchimpFormType } from "@/lib/mailchimp/constants";
import { subscribeToMailchimp } from "@/lib/mailchimp/subscribe";
import { sendRiseUpProudConfirmationEmail } from "@/lib/resend/rise-up-proud-confirmation";

const FORM_TYPES = new Set<MailchimpFormType>([
  "contact",
  "talent",
  "organisation",
  "waitlist",
  "rise-up-proud",
]);

const INTEREST_TRACKS = new Set(["leadership", "talent"]);

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function isBoolean(value: unknown): value is boolean {
  return typeof value === "boolean";
}

function optionalString(body: object, key: string): string | undefined {
  if (!(key in body)) return undefined;
  const value = (body as Record<string, unknown>)[key];
  if (typeof value !== "string") return undefined;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : undefined;
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  if (typeof body !== "object" || body === null || !("formType" in body)) {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }

  const { formType } = body as { formType: unknown };

  if (
    !isNonEmptyString(formType) ||
    !FORM_TYPES.has(formType as MailchimpFormType)
  ) {
    return NextResponse.json({ error: "Invalid form type" }, { status: 400 });
  }

  const email =
    "email" in body && isNonEmptyString((body as { email: unknown }).email)
      ? (body as { email: string }).email
      : null;

  if (!email || !email.includes("@")) {
    return NextResponse.json(
      { error: "Valid email is required" },
      { status: 400 }
    );
  }

  let payload;

  if (formType === "contact") {
    const name =
      "name" in body && isNonEmptyString((body as { name: unknown }).name)
        ? (body as { name: string }).name
        : null;
    const message =
      "message" in body &&
      isNonEmptyString((body as { message: unknown }).message)
        ? (body as { message: string }).message
        : null;

    if (!name || !message) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    payload = { formType: "contact" as const, email, name, message };
  } else if (formType === "waitlist") {
    payload = { formType: "waitlist" as const, email };
  } else if (formType === "talent") {
    const firstName =
      "firstName" in body &&
      isNonEmptyString((body as { firstName: unknown }).firstName)
        ? (body as { firstName: string }).firstName
        : null;
    const reason =
      "reason" in body &&
      isNonEmptyString((body as { reason: unknown }).reason)
        ? (body as { reason: string }).reason
        : null;
    const country =
      "country" in body &&
      isNonEmptyString((body as { country: unknown }).country)
        ? (body as { country: string }).country
        : null;

    if (!firstName || !reason || !country) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    payload = {
      formType: "talent" as const,
      email,
      firstName,
      reason,
      country,
    };
  } else if (formType === "rise-up-proud") {
    const name =
      "name" in body && isNonEmptyString((body as { name: unknown }).name)
        ? (body as { name: string }).name
        : null;
    const country =
      "country" in body &&
      isNonEmptyString((body as { country: unknown }).country)
        ? (body as { country: string }).country
        : null;
    const interestTrack =
      "interestTrack" in body &&
      isNonEmptyString((body as { interestTrack: unknown }).interestTrack)
        ? (body as { interestTrack: string }).interestTrack
        : null;
    const conferenceConsent =
      "conferenceConsent" in body &&
      isBoolean((body as { conferenceConsent: unknown }).conferenceConsent)
        ? (body as { conferenceConsent: boolean }).conferenceConsent
        : false;
    const marketingConsent =
      "marketingConsent" in body &&
      isBoolean((body as { marketingConsent: unknown }).marketingConsent)
        ? (body as { marketingConsent: boolean }).marketingConsent
        : false;
    const photoConsent =
      "photoConsent" in body &&
      isBoolean((body as { photoConsent: unknown }).photoConsent)
        ? (body as { photoConsent: boolean }).photoConsent
        : false;

    if (
      !name ||
      !country ||
      !interestTrack ||
      !INTEREST_TRACKS.has(interestTrack) ||
      !conferenceConsent
    ) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    payload = {
      formType: "rise-up-proud" as const,
      email,
      name,
      country,
      interestTrack,
      organisation: optionalString(body, "organisation"),
      role: optionalString(body, "role"),
      hearAbout: optionalString(body, "hearAbout"),
      linkedin: optionalString(body, "linkedin"),
      marketingConsent,
      photoConsent,
    };
  } else {
    const firstName =
      "firstName" in body &&
      isNonEmptyString((body as { firstName: unknown }).firstName)
        ? (body as { firstName: string }).firstName
        : null;
    const organisation =
      "organisation" in body &&
      isNonEmptyString((body as { organisation: unknown }).organisation)
        ? (body as { organisation: string }).organisation
        : null;
    const role =
      "role" in body && isNonEmptyString((body as { role: unknown }).role)
        ? (body as { role: string }).role
        : null;
    const organisationSize =
      "organisationSize" in body &&
      isNonEmptyString((body as { organisationSize: unknown }).organisationSize)
        ? (body as { organisationSize: string }).organisationSize
        : null;
    const challenge =
      "challenge" in body &&
      typeof (body as { challenge: unknown }).challenge === "string"
        ? (body as { challenge: string }).challenge
        : undefined;

    if (!firstName || !organisation || !role || !organisationSize) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    payload = {
      formType: "organisation" as const,
      email,
      firstName,
      organisation,
      role,
      organisationSize,
      challenge,
    };
  }

  const result = await subscribeToMailchimp(payload);

  if (!result.ok) {
    const status = result.reason === "config" ? 503 : 502;
    return NextResponse.json(
      { error: "Unable to save your details. Please try again later." },
      { status }
    );
  }

  if (payload.formType === "rise-up-proud") {
    const emailResult = await sendRiseUpProudConfirmationEmail({
      email: payload.email,
      name: payload.name,
    });

    if (!emailResult.ok) {
      console.error(
        "[rise-up-proud] Confirmation email not sent:",
        emailResult.reason
      );
    }
  }

  return NextResponse.json({ ok: true });
}
