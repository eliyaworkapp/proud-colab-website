import {
  MAILCHIMP_MERGE,
  MAILCHIMP_NEWSLETTER_TAG,
  MAILCHIMP_SUBMISSION_TAGS,
  type MailchimpFormType,
} from "@/lib/mailchimp/constants";
import {
  getMailchimpConfig,
  mailchimpRequest,
  subscriberHash,
} from "@/lib/mailchimp/client";
import { splitFullName } from "@/lib/split-full-name";
import { riseUpProudFormContent } from "@/content/rise-up-proud";

const COUNTRY_LABELS: Record<string, string> = {
  AU: "Australia",
  NZ: "New Zealand",
  US: "United States",
  GB: "United Kingdom",
  FR: "France",
  OTHER: "Other",
};

type SubscribePayload =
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
  | {
      formType: "rise-up-proud";
      email: string;
      name: string;
      country: string;
      interestTrack: string;
      organisation?: string;
      role?: string;
      hearAbout?: string;
      linkedin?: string;
      marketingConsent: boolean;
      photoConsent: boolean;
    };

function getInterestTrackLabel(value: string): string {
  const match = riseUpProudFormContent.interestTracks.find(
    (track) => track.value === value
  );
  return match?.label ?? value;
}

function getHearAboutLabel(value: string): string {
  const match = riseUpProudFormContent.hearAboutOptions.find(
    (option) => option.value === value
  );
  return match?.label ?? value;
}

function buildMergeFields(payload: SubscribePayload): Record<string, string> {
  const mergeFields: Record<string, string> = {};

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

  if (payload.formType === "rise-up-proud") {
    const { firstName, lastName } = splitFullName(payload.name);
    mergeFields.FNAME = firstName;
    if (lastName) mergeFields.LNAME = lastName;
    mergeFields[MAILCHIMP_MERGE.COUNTRY] =
      COUNTRY_LABELS[payload.country] ?? payload.country;
    mergeFields[MAILCHIMP_MERGE.INTEREST_TRACK] = getInterestTrackLabel(
      payload.interestTrack
    );
    if (payload.organisation?.trim()) {
      mergeFields[MAILCHIMP_MERGE.ORGANISATION] = payload.organisation.trim();
    }
    if (payload.role?.trim()) {
      mergeFields[MAILCHIMP_MERGE.ROLE] = payload.role.trim();
    }
    if (payload.hearAbout?.trim()) {
      mergeFields[MAILCHIMP_MERGE.HEAR_ABOUT] = getHearAboutLabel(
        payload.hearAbout
      );
    }
    if (payload.linkedin?.trim()) {
      mergeFields[MAILCHIMP_MERGE.LINKEDIN] = payload.linkedin.trim();
    }
    mergeFields[MAILCHIMP_MERGE.PHOTO_CONSENT] = payload.photoConsent
      ? "Yes"
      : "No";
    return mergeFields;
  }

  mergeFields.FNAME = payload.firstName.trim();

  if (payload.formType === "talent") {
    mergeFields[MAILCHIMP_MERGE.REASON] = payload.reason;
    mergeFields[MAILCHIMP_MERGE.COUNTRY] =
      COUNTRY_LABELS[payload.country] ?? payload.country;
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

function getTagsForPayload(payload: SubscribePayload): string[] {
  const tags: string[] = [
    MAILCHIMP_SUBMISSION_TAGS[payload.formType as MailchimpFormType],
  ];

  if (payload.formType === "rise-up-proud" && payload.marketingConsent) {
    tags.push(MAILCHIMP_NEWSLETTER_TAG);
  }

  return tags;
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
  const tags = getTagsForPayload(payload);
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
        tags,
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
        tags: tags.map((name) => ({ name, status: "active" as const })),
      }),
    });

    if (!tagResult.ok) {
      return { ok: false, reason: "mailchimp" };
    }

    return { ok: true };
  }

  return { ok: false, reason: "mailchimp" };
}
