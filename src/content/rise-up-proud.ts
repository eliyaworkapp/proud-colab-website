import { countryOptions } from "@/content/countries";

export const riseUpProudPageContent = {
  metadata: {
    title: "Rise Up Proud | Proud Co.Lab",
    description:
      "A free workshop for your next chapter — join Kayleb and Lucy Vittrup to reconnect with your purpose.",
  },
  title: "Rise up Proud",
  tagline: "A Free Workshop for Your Next Chapter",
  paragraphs: [
    "If you’ve ever felt like you’re thriving on the surface but quietly struggling underneath, you’re not alone.",
    "I’ve been there. Years of building, creating, pushing forward and then I hit a wall. Everything looked good externally. Internally? I was burning out, disconnected, losing touch with who I actually was. It was painful.",
    "Then I chose myself and tried & tested many different tools. My holistic coach Lucy Vittrup helped me find my purpose, that’s when everything changed.",
    "Rise Up Proud is a free workshop to help you rediscover your spark. Join me + Lucy Vittrup (25+ years coaching experience) for an honest conversation about reconnecting with your purpose and charting a path toward work and life that actually serves you.",
  ],
  signature: "Kayleb 🌻",
  cta: "Save your spot",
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
  countries: countryOptions,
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
  submit: "Save your spot",
  submitError:
    "We couldn't complete your signup. Please try again in a moment.",
} as const;
