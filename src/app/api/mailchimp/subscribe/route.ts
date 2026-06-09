import { NextResponse } from "next/server";

import { getContent } from "@/content";
import type { MailchimpFormType } from "@/lib/mailchimp/constants";
import { subscribeToMailchimp } from "@/lib/mailchimp/subscribe";

const FORM_TYPES = new Set<MailchimpFormType>([
  "contact",
  "talent",
  "organisation",
  "waitlist",
]);

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function getLocale(body: unknown): string | undefined {
  if (
    typeof body === "object" &&
    body !== null &&
    "locale" in body &&
    isNonEmptyString((body as { locale: unknown }).locale)
  ) {
    return (body as { locale: string }).locale;
  }
  return undefined;
}

function apiErrors(locale?: string) {
  return getContent(locale ?? "en").chromeContent.apiErrors;
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: apiErrors().invalidJson },
      { status: 400 }
    );
  }

  const locale = getLocale(body);
  const errors = apiErrors(locale);

  if (typeof body !== "object" || body === null || !("formType" in body)) {
    return NextResponse.json({ error: errors.invalidPayload }, { status: 400 });
  }

  const { formType } = body as { formType: unknown };

  if (!isNonEmptyString(formType) || !FORM_TYPES.has(formType as MailchimpFormType)) {
    return NextResponse.json({ error: errors.invalidFormType }, { status: 400 });
  }

  const email =
    "email" in body && isNonEmptyString((body as { email: unknown }).email)
      ? (body as { email: string }).email
      : null;

  if (!email || !email.includes("@")) {
    return NextResponse.json(
      { error: errors.validEmailRequired },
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
      return NextResponse.json({ error: errors.missingFields }, { status: 400 });
    }

    payload = {
      formType: "contact" as const,
      email,
      name,
      message,
      locale,
    };
  } else if (formType === "waitlist") {
    payload = { formType: "waitlist" as const, email, locale };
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
      return NextResponse.json({ error: errors.missingFields }, { status: 400 });
    }

    payload = {
      formType: "talent" as const,
      email,
      firstName,
      reason,
      country,
      locale,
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
      return NextResponse.json({ error: errors.missingFields }, { status: 400 });
    }

    payload = {
      formType: "organisation" as const,
      email,
      firstName,
      organisation,
      role,
      organisationSize,
      challenge,
      locale,
    };
  }

  const result = await subscribeToMailchimp(payload);

  if (!result.ok) {
    const status = result.reason === "config" ? 503 : 502;
    return NextResponse.json({ error: errors.unableToSave }, { status });
  }

  return NextResponse.json({ ok: true });
}
