/** Mailchimp-assigned merge tags for the Proud Co Lab audience. */
export const MAILCHIMP_MERGE = {
  MESSAGE: "MERGE3",
  REASON: "MERGE4",
  COUNTRY: "MERGE5",
  ORGANISATION: "MERGE6",
  ROLE: "MERGE7",
  ORGANISATION_SIZE: "MERGE8",
  CHALLENGE: "MERGE9",
  /** Interest track (Leadership / Talent) — create as MERGE11 in Mailchimp */
  INTEREST_TRACK: "MERGE11",
  /** How did you hear about PROUD — create as MERGE12 in Mailchimp */
  HEAR_ABOUT: "MERGE12",
  /** LinkedIn profile URL — create as MERGE13 in Mailchimp */
  LINKEDIN: "MERGE13",
  /** Photo/recording consent Yes/No — create as MERGE14 in Mailchimp */
  PHOTO_CONSENT: "MERGE14",
} as const;

export const MAILCHIMP_SUBMISSION_TAGS = {
  contact: "contact-inquiry",
  talent: "talent-waitlist",
  organisation: "organisation-waitlist",
  waitlist: "landing-waitlist",
  "rise-up-proud": "rise-up-proud-signup",
} as const;

/** Applied only when the visitor opts into newsletter / marketing emails. */
export const MAILCHIMP_NEWSLETTER_TAG = "newsletter-opt-in";

export type MailchimpFormType = keyof typeof MAILCHIMP_SUBMISSION_TAGS;
