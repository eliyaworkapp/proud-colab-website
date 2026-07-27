export const riseUpProudPageContent = {
  metadata: {
    title: "Rise Up Proud Conference | Proud Co.Lab",
    description:
      "Sign up for the free Rise Up Proud live conference — Leadership and Talent coaching tracks from Proud Co.Lab.",
  },
  eyebrow: "Free live event",
  headline: "Rise Up Proud Conference",
  subheadline:
    "Join us for a free live conference and discover Leadership Coaching for organisations or Talent Coaching for individuals.",
  body: "Reserve your place below. We’ll send confirmation, the Zoom link, and your certificate details to your email.",
} as const;

export const riseUpProudFormContent = {
  fullName: "Full name",
  email: "Email address",
  country: "Country / location",
  interestTrack: "Interest track",
  organisationName: "Company name",
  jobTitle: "Job title",
  hearAbout: "How did you hear about PROUD?",
  linkedin: "LinkedIn profile URL",
  optional: "(optional)",
  selectCountry: "Select country",
  selectTrack: "Select a track",
  selectOne: "Select one",
  submitting: "Submitting…",
  interestTracks: [
    {
      value: "leadership",
      label: "Leadership Coaching (for organisations)",
    },
    {
      value: "talent",
      label: "Talent Coaching (for individuals)",
    },
  ],
  hearAboutOptions: [
    { value: "instagram", label: "Instagram" },
    { value: "linkedin", label: "LinkedIn" },
    { value: "referral", label: "Referral / word of mouth" },
    { value: "bpi-france", label: "BPI France" },
    { value: "website", label: "PROUD website" },
    { value: "email", label: "Email" },
    { value: "other", label: "Other" },
  ],
  countries: [
    { value: "AU", label: "Australia" },
    { value: "NZ", label: "New Zealand" },
    { value: "US", label: "United States" },
    { value: "GB", label: "United Kingdom" },
    { value: "FR", label: "France" },
    { value: "OTHER", label: "Other" },
  ],
  consents: {
    conference:
      "I consent to PROUD Co.Lab contacting me about this conference and related coaching programmes.",
    marketing:
      "I consent to receiving PROUD’s newsletter and marketing emails.",
    photo:
      "I consent to my name and LinkedIn appearing in event photos/recordings if shared publicly.",
  },
  privacyNote: {
    before: "By signing up, you agree to our ",
    link: "Privacy Policy",
    after: ". See how we handle your data.",
  },
  validation: {
    country: "Please select your country.",
    interestTrack: "Please select an interest track.",
    conferenceConsent:
      "Please consent to being contacted about this conference to continue.",
  },
  success: {
    headline: "You're signed up.",
    body: "Check your inbox for confirmation and event details.",
  },
  submit: "Sign up for the conference",
  submitError:
    "We couldn't complete your signup. Please try again in a moment.",
} as const;
