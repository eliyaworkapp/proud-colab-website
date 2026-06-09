import { getContent } from "@/content";
import {
  MAILCHIMP_MERGE,
  MAILCHIMP_SUBMISSION_TAGS,
  type MailchimpFormType,
} from "@/lib/mailchimp/constants";
import {
  getMailchimpConfig,
  mailchimpRequest,
  subscriberHash,
} from "@/lib/mailchimp/client";
import { splitFullName } from "@/lib/split-full-name";

type SubscribePayload = {
  locale?: string;
} & (
  | {
      formType: "contact";
      email: string;
      name: string;
      message: string;
    }
  | {
      formType: "waitlist";
      email: string;
    }
  | {
      formType: "talent";
      email: string;
      firstName: string;
      reason: string;
      country: string;
    }
  | {
      formType: "organisation";
      email: string;
      firstName: string;
      organisation: string;
      role: string;
      organisationSize: string;
      challenge?: string;
    }
);

function getCountryLabel(code: string, locale?: string): string {
  const { formsContent } = getContent(locale ?? "en");
  const match = formsContent.countries.find((country) => country.value === code);
  return match?.label ?? code;
}

function buildMergeFields(payload: SubscribePayload): Record<string, string> {
  const mergeFields: Record<string, string> = {};

  if (payload.locale) {
    mergeFields[MAILCHIMP_MERGE.LOCALE] = payload.locale;
  }

  if (payload.formType === "contact") {
    const { firstName, lastName } = splitFullName(payload.name);
    mergeFields.FNAME = firstName;
    if (lastName) mergeFields.LNAME = lastName;
    mergeFields[MAILCHIMP_MERGE.MESSAGE] = payload.message;
    return mergeFields;
  }

  if (payload.formType === "waitlist") {
    return mergeFields;
  }

  mergeFields.FNAME = payload.firstName.trim();

  if (payload.formType === "talent") {
    mergeFields[MAILCHIMP_MERGE.REASON] = payload.reason;
    mergeFields[MAILCHIMP_MERGE.COUNTRY] = getCountryLabel(
      payload.country,
      payload.locale
    );
    return mergeFields;
  }

  mergeFields[MAILCHIMP_MERGE.ORGANISATION] = payload.organisation;
  mergeFields[MAILCHIMP_MERGE.ROLE] = payload.role;
  mergeFields[MAILCHIMP_MERGE.ORGANISATION_SIZE] = payload.organisationSize;
  if (payload.challenge?.trim()) {
    mergeFields[MAILCHIMP_MERGE.CHALLENGE] = payload.challenge.trim();
  }

  return mergeFields;
}

function isMemberExistsError(body: unknown): boolean {
  return (
    typeof body === "object" &&
    body !== null &&
    "title" in body &&
    (body as { title?: string }).title === "Member Exists"
  );
}

export async function subscribeToMailchimp(
  payload: SubscribePayload
): Promise<{ ok: true } | { ok: false; reason: "config" | "mailchimp" }> {
  const config = getMailchimpConfig();
  if (!config) {
    return { ok: false, reason: "config" };
  }

  const email = payload.email.trim().toLowerCase();
  const tag = MAILCHIMP_SUBMISSION_TAGS[payload.formType as MailchimpFormType];
  const merge_fields = buildMergeFields(payload);
  const hash = subscriberHash(email);
  const memberPath = `/lists/${config.audienceId}/members/${hash}`;

  const createResult = await mailchimpRequest<{ id: string }>(
    config,
    `/lists/${config.audienceId}/members?skip_merge_validation=true`,
    {
      method: "POST",
      body: JSON.stringify({
        email_address: email,
        status: "subscribed",
        merge_fields,
        tags: [tag],
      }),
    }
  );

  if (createResult.ok) {
    return { ok: true };
  }

  if (
    createResult.status === 400 &&
    isMemberExistsError(createResult.body)
  ) {
    const updateResult = await mailchimpRequest(config, memberPath, {
      method: "PATCH",
      body: JSON.stringify({ merge_fields }),
    });

    if (!updateResult.ok) {
      return { ok: false, reason: "mailchimp" };
    }

    const tagResult = await mailchimpRequest(config, `${memberPath}/tags`, {
      method: "POST",
      body: JSON.stringify({
        tags: [{ name: tag, status: "active" }],
      }),
    });

    if (!tagResult.ok) {
      return { ok: false, reason: "mailchimp" };
    }

    return { ok: true };
  }

  return { ok: false, reason: "mailchimp" };
}
