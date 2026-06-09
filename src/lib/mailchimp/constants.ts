/** Mailchimp-assigned merge tags for the Proud Co Lab audience. */
export const MAILCHIMP_MERGE = {
  MESSAGE: "MERGE3",
  REASON: "MERGE4",
  COUNTRY: "MERGE5",
  ORGANISATION: "MERGE6",
  ROLE: "MERGE7",
  ORGANISATION_SIZE: "MERGE8",
  CHALLENGE: "MERGE9",
  LOCALE: "MERGE10",
} as const;

export const MAILCHIMP_SUBMISSION_TAGS = {
  contact: "contact-inquiry",
  talent: "talent-waitlist",
  organisation: "organisation-waitlist",
  waitlist: "landing-waitlist",
} as const;

export type MailchimpFormType = keyof typeof MAILCHIMP_SUBMISSION_TAGS;
