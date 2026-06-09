export const formsContent = {
  consent:
    "By submitting, you agree we may email you about Proud Co Lab and Proud growth center",
  submitting: "Submitting…",
  submitError:
    "We couldn't add you to the waitlist. Please try again in a moment.",
  waitlistTabs: {
    talent: "For Talent",
    organisation: "For organisations",
    ariaLabel: "Waitlist audience",
  },
  waitlist: {
    talentHeading: "Join the waitlist",
    organisationHeading: "Reserve your organisation's place",
    firstName: "First name",
    email: "Email",
    organisationName: "Organisation name",
    roleTitle: "Role / title",
    organisationSize: "Organisation size",
    whatBringsYou: "What brings you here?",
    whereBased: "Where are you based?",
    challengeOptional: "What's your biggest challenge right now?",
    optional: "(optional)",
    selectSize: "Select size",
    selectOne: "Select one",
    selectCountry: "Select country",
    organisationSizeSuffix: " Talent",
    validation: {
      reason: "Please select what brings you here.",
      country: "Please select your country.",
      organisationSize: "Please select your organisation size.",
    },
    success: {
      headline: "You're on the list.",
      body: "Watch your inbox! Cohort dates landing in 2 weeks.",
    },
    submit: {
      talent: "Join the waitlist",
      organisation: "Reserve our place",
    },
  },
  countries: [
    { value: "AU", label: "Australia" },
    { value: "NZ", label: "New Zealand" },
    { value: "US", label: "United States" },
    { value: "GB", label: "United Kingdom" },
    { value: "FR", label: "France" },
    { value: "OTHER", label: "Other" },
  ],
} as const;
