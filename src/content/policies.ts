export type PolicyDocument = {
  slug: string;
  title: string;
  intro: string[];
  subsections: { title: string; paragraphs: string[] }[];
};

export const policyLastUpdated = "May 2026";

export const policies: Record<string, PolicyDocument> = {
  "privacy": {
    slug: "privacy",
    title: "Privacy Policy",
    intro: [
      "Effective: May 2026  |  Controller: PROUD Co.Lab (registration in progress, France)  |  Contact: privacy@proudcolab.com",
      "Plain language summary: We collect only what we need to run our platform and coaching programmes. We never sell your data. You have full rights over your information at any time.",
    ],
    subsections: [
      {
        title: "1.1 Who We Are",
        paragraphs: [
          "PROUD Co.Lab (\"PROUD\", \"we\", \"us\") is a workplace culture transformation platform and leadership coaching provider, registered in France (SIRET registration in progress). We operate proudcolab.com and all associated services.",
          "As data controller under the GDPR (Regulation (EU) 2016/679), we are responsible for how your personal data is collected, used, and protected.",
          "Data Protection Contact: privacy@proudcolab.com",
        ],
      },
      {
        title: "1.2 What Data We Collect",
        paragraphs: [
          "Category",
          "Data Points",
          "Why We Collect It",
          "Notes",
          "Identity",
          "Full name, date of birth",
          "Account creation, age verification",
          "DOB not used in matching",
          "Contact",
          "Email address, organisation name, job title",
          "Platform access, communications, invoicing",
          "Professional",
          "CV / profile data, skills, experience",
          "Talent matching (Phase 3+), coaching personalisation",
          "Payment",
          "Billing name, address (via Stripe)",
          "Processing subscription payments",
          "Card details held by Stripe only",
          "Usage",
          "Login activity, session data, feature usage",
          "Platform improvement, security",
          "Communications",
          "Email preferences, newsletter opt-in",
          "Marketing via Mailchimp (with consent)",
          "Technical",
          "IP address, browser type, device info, cookies",
          "Security, analytics (Google Analytics)",
          "Date of birth is collected solely for age verification purposes. It is never used in the job matching algorithm or shared with employers. It is not visible on talent profiles.",
          "Special category data: Our platform is DEI-focused. We may process data relating to ethnicity, disability, sexual orientation or religion only with your explicit consent and only in aggregated, anonymised form for DEI analytics. Gender is not collected. You are never required to provide sensitive information.",
        ],
      },
      {
        title: "1.3 Legal Basis for Processing",
        paragraphs: [
          "Contract performance (Art. 6(1)(b)): To deliver coaching programmes and platform services.",
          "Legitimate interests (Art. 6(1)(f)): Platform security, fraud prevention, service improvement.",
          "Consent (Art. 6(1)(a)): Marketing emails, optional DEI data, non-essential cookies. Withdraw at any time.",
          "Legal obligation (Art. 6(1)(c)): Tax records, invoicing, compliance with French and EU law.",
        ],
      },
      {
        title: "1.4 How We Use Your Data",
        paragraphs: [
          "Creating and managing your account and coaching programme access",
          "Delivering live coaching sessions via Zoom",
          "Processing payments via Stripe",
          "Sending programme communications and updates",
          "Sending marketing emails if opted in (Mailchimp) — unsubscribe at any time",
          "Analysing platform usage to improve services (Google Analytics)",
          "Generating anonymised DEI analytics reports for your organisation (with consent)",
          "Complying with legal and regulatory obligations",
        ],
      },
      {
        title: "1.5 Third-Party Data Processors",
        paragraphs: [
          "Processor",
          "Purpose",
          "Data Shared",
          "Location",
          "Zoom",
          "Live coaching sessions",
          "Name, email, session data",
          "USA (SCCs applied)",
          "Stripe",
          "Payment processing",
          "Billing info, payment data",
          "EU / USA (SCCs applied)",
          "Mailchimp (Intuit)",
          "Email marketing",
          "Name, email, preferences",
          "USA (SCCs applied)",
          "Google Analytics",
          "Website analytics",
          "Anonymised usage, cookies",
          "USA (SCCs applied)",
          "AWS (Amazon)",
          "Cloud hosting & storage",
          "All platform data",
          "EU — Frankfurt region",
          "All third-party processors are bound by Data Processing Agreements (DPAs). Where data is transferred outside the EU/EEA, we use Standard Contractual Clauses (SCCs) approved by the European Commission.",
        ],
      },
      {
        title: "1.6 Data Retention",
        paragraphs: [
          "Account data: Account lifetime + 3 years after closure",
          "Date of birth: Account lifetime + 1 year",
          "Payment records: 10 years (French Code de Commerce)",
          "Coaching session records: 2 years after programme completion",
          "Marketing data: Until unsubscribe or consent withdrawn",
          "Analytics data: 26 months (Google Analytics)",
          "CV / profile data: Until deletion requested or account closure",
        ],
      },
      {
        title: "1.7 Your GDPR Rights",
        paragraphs: [
          "You have the following rights under GDPR. To exercise any right, email privacy@proudcolab.com. We will respond within 30 days.",
          "Right",
          "What It Means",
          "Access",
          "Request a copy of all personal data we hold about you.",
          "Rectification",
          "Correct inaccurate or incomplete data at any time.",
          "Erasure",
          "Request deletion of your data (right to be forgotten).",
          "Restriction",
          "Limit how we process your data in certain circumstances.",
          "Portability",
          "Receive your data in a structured, machine-readable format.",
          "Object",
          "Object to processing based on legitimate interests or for marketing.",
          "Automated Decisions",
          "Not to be subject to solely automated decisions with significant effects.",
          "Withdraw Consent",
          "Withdraw consent at any time without affecting prior processing.",
          "You may also lodge a complaint with the CNIL (Commission Nationale de l'Informatique et des Libertes): www.cnil.fr",
        ],
      },
      {
        title: "1.8 Data Security",
        paragraphs: [
          "All data in transit encrypted via TLS 1.2+",
          "All data at rest encrypted via AES-256",
          "EU-only data residency on AWS Frankfurt servers",
          "Multi-factor authentication for all admin access",
          "Regular security audits and penetration testing (Phase 3+)",
          "Data breach notification within 72 hours to CNIL as required by GDPR Art. 33",
        ],
      },
      {
        title: "1.9 Children's Data",
        paragraphs: [
          "Our platform is intended for professionals aged 18 and over. We do not knowingly collect data from minors. If you believe a minor has submitted data, contact privacy@proudcolab.com immediately.",
        ],
      },
      {
        title: "1.10 Changes to This Policy",
        paragraphs: [
          "We will notify you by email of any material changes at least 30 days before they take effect. Continued use of the platform after that date constitutes acceptance.",
        ],
      },
    ],
  },
  "dei": {
    slug: "dei",
    title: "DEI Policy",
    intro: [
      "Effective: May 2026  |  Applies to: Platform users, clients, partners, team members  |  Contact: dei@proudcolab.com",
      "Our commitment: DEI is not a feature at PROUD Co.Lab — it is the foundation of everything we build, deliver and measure. This policy governs how we embed inclusion across our platform, coaching, hiring and partnerships.",
    ],
    subsections: [
      {
        title: "2.1 Our DEI Principles",
        paragraphs: [
          "PROUD Co.Lab was built on the belief that workplace culture is the single most powerful lever for human flourishing and business performance. We are committed to:",
          "Diversity: Actively representing and welcoming people of all backgrounds, identities, abilities, orientations and lived experiences",
          "Equity: Designing systems that account for structural barriers — giving everyone what they need to thrive",
          "Inclusion: Creating environments where every person feels psychologically safe, valued and able to contribute fully",
          "Belonging: Ensuring people don't just feel tolerated but genuinely at home",
        ],
      },
      {
        title: "2.2 Scope",
        paragraphs: [
          "This policy applies to:",
          "All PROUD Co.Lab team members, contractors and advisors",
          "All users of the PROUD platform (talent and employers)",
          "All coaching programme participants",
          "All partner organisations and BPI France network organisations",
          "Our AI systems and matching algorithms",
        ],
      },
      {
        title: "2.3 Platform DEI Commitments",
        paragraphs: [
          "Blind Matching",
          "Our job matching platform anonymises identity markers — name, photo, ethnicity — at the matching stage. Hiring decisions are based solely on skills, experience and culture fit. Date of birth is collected for age verification only and is never used in matching.",
          "Bias-Aware AI",
          "Our AI matching engine is designed with bias detection and mitigation from the ground up. We conduct regular bias audits across protected characteristics, use diverse training data, maintain human oversight in all critical matching decisions, and build transparent AI models. This aligns with EU AI Act requirements for high-risk AI systems in employment contexts.",
          "DEI Analytics",
          "We provide organisations with anonymised, aggregated DEI metrics to help them understand and improve their hiring diversity over time. Individual data is never used in a way that could identify or disadvantage a candidate.",
          "Coaching Content",
          "All coaching programmes are developed and reviewed by Dr. Kalhari Hewage (Leadership & Wellbeing) and Lucy Vittrup (Chief Transformation Officer) to ensure content is trauma-informed, culturally sensitive and inclusive across all identities.",
        ],
      },
      {
        title: "2.4 Protected Characteristics",
        paragraphs: [
          "PROUD Co.Lab does not discriminate on the basis of any protected characteristic, including:",
          "Age, disability, gender identity, sexual orientation",
          "Race and ethnicity, religion and belief, nationality",
          "Pregnancy and maternity, neurodiversity, socioeconomic background",
          "Migration status, language",
        ],
      },
      {
        title: "2.5 Anti-Harassment & Safe Space",
        paragraphs: [
          "All PROUD coaching sessions, platform interactions and community spaces operate under a zero-tolerance policy for harassment, discrimination, microaggressions or exclusionary behaviour.",
          "Report concerns to safespace@proudcolab.com. All reports are investigated within 5 business days with full confidentiality. Substantiated reports result in immediate removal from the programme and platform.",
        ],
      },
      {
        title: "2.6 Accessibility",
        paragraphs: [
          "Platform developed to WCAG 2.1 AA accessibility standards",
          "Coaching content available with subtitles and transcripts",
          "Accommodations for participants with disabilities: access@proudcolab.com",
          "Languages: French, English, Sinhala (Phase 1) — expanding with each phase",
        ],
      },
      {
        title: "2.7 DEI in Our Own Team",
        paragraphs: [
          "All hiring decisions are skills-based and follow blind shortlisting processes",
          "We actively recruit from underrepresented groups",
          "Pay equity reviews conducted annually",
          "All team members complete DEI onboarding training",
          "We measure and publish our own DEI metrics annually",
        ],
      },
      {
        title: "2.8 Proud Verified Certification",
        paragraphs: [
          "Organisations completing our DEI transformation programme and meeting our verified standards receive the Proud Verified certification. This is renewable annually and requires demonstrable progress across DEI metrics, not simply participation.",
        ],
      },
      {
        title: "2.9 Reporting & Accountability",
        paragraphs: [
          "PROUD Co.Lab publishes an annual DEI impact report covering platform diversity metrics, coaching outcomes and our own team composition. Our Chief Transformation Officer (Lucy Vittrup) is accountable for DEI programme delivery.",
        ],
      },
    ],
  },
  "cookies": {
    slug: "cookies",
    title: "Cookie Policy",
    intro: [
      "Effective: May 2026  |  Applies to: proudcolab.com and all subdomains",
      "Your choice matters: We only set non-essential cookies with your explicit consent. You can change your preferences at any time using the Cookie Settings link in our website footer.",
    ],
    subsections: [
      {
        title: "3.1 What Are Cookies",
        paragraphs: [
          "Cookies are small text files stored on your device when you visit our website. They help us provide functionality, remember your preferences, and understand how our site is used.",
        ],
      },
      {
        title: "3.2 Cookies We Use",
        paragraphs: [
          "Cookie",
          "Type",
          "Purpose",
          "Duration",
          "Consent?",
          "Session cookie",
          "Essential",
          "Keeps you logged in during your session",
          "Session",
          "No",
          "CSRF token",
          "Essential",
          "Security — prevents cross-site request forgery",
          "Session",
          "No",
          "Cookie consent",
          "Essential",
          "Remembers your cookie preferences",
          "12 months",
          "No",
          "_ga (Google Analytics)",
          "Analytics",
          "Tracks anonymised usage statistics",
          "26 months",
          "Yes",
          "_gid (Google Analytics)",
          "Analytics",
          "Distinguishes between users",
          "24 hours",
          "Yes",
          "Mailchimp tracking",
          "Marketing",
          "Tracks email campaign engagement",
          "12 months",
          "Yes",
        ],
      },
      {
        title: "3.3 Managing Your Preferences",
        paragraphs: [
          "Cookie banner: Accept or decline non-essential cookies on first visit",
          "Cookie settings: Change preferences via the \"Cookie Settings\" link in our footer",
          "Browser settings: Block or delete cookies via your browser's settings",
          "Google Analytics opt-out: Install the Google Analytics Opt-out Browser Add-on",
        ],
      },
      {
        title: "3.4 Google Analytics & IP Anonymisation",
        paragraphs: [
          "We use Google Analytics with IP anonymisation enabled. Your full IP address is never stored or processed by Google. We have disabled data sharing with Google's advertising products.",
        ],
      },
      {
        title: "3.5 Do Not Track",
        paragraphs: [
          "We respect browser Do Not Track signals. When DNT is enabled, we will not set analytics or marketing cookies regardless of your cookie banner selection.",
        ],
      },
    ],
  },
  "terms": {
    slug: "terms",
    title: "Terms of Use",
    intro: [
      "Effective: May 2026  |  Governing law: France  |  Contact: legal@proudcolab.com",
      "Summary: By using PROUD Co.Lab you agree to use the platform respectfully, lawfully and in accordance with our DEI principles. These terms are governed by French law.",
    ],
    subsections: [
      {
        title: "4.1 Acceptance of Terms",
        paragraphs: [
          "By accessing or using proudcolab.com and its services (\"Platform\"), you agree to be bound by these Terms of Use. If you do not agree, do not use the Platform. These terms apply to all users — individuals, organisations and their representatives.",
        ],
      },
      {
        title: "4.2 Eligibility",
        paragraphs: [
          "You must be at least 18 years of age to use this Platform",
          "If registering on behalf of an organisation, you confirm you have authority to bind that organisation",
          "You must provide accurate, current and complete registration information",
        ],
      },
      {
        title: "4.3 Platform Access & Accounts",
        paragraphs: [
          "You are responsible for maintaining the confidentiality of your login credentials",
          "Notify us immediately of any unauthorised account access at security@proudcolab.com",
          "We reserve the right to suspend or terminate accounts that violate these terms",
          "Account sharing is not permitted",
        ],
      },
      {
        title: "4.4 Acceptable Use",
        paragraphs: [
          "You agree not to:",
          "Use the Platform for any unlawful purpose or in violation of applicable law",
          "Harass, discriminate against or harm any other user",
          "Upload false, misleading or fraudulent information",
          "Attempt to access, scrape or copy data from the Platform without authorisation",
          "Reverse engineer, decompile or extract source code",
          "Use the Platform to transmit spam, malware or harmful content",
          "Misrepresent your identity, qualifications or organisation",
          "Violate PROUD Co.Lab's DEI Policy",
        ],
      },
      {
        title: "4.5 Coaching Programme Terms",
        paragraphs: [
          "Programmes are delivered over 12 weeks with live weekly sessions via Zoom",
          "Session recordings are owned by PROUD Co.Lab and shared with participants only with explicit consent",
          "Non-attendance does not entitle you to a refund unless covered by our cancellation policy",
          "PROUD Co.Lab reserves the right to remove participants who violate our safe space or DEI policies with no refund",
          "Coaching content is for personal professional development only and may not be resold or redistributed",
        ],
      },
      {
        title: "4.6 Payment Terms",
        paragraphs: [
          "Payments are processed securely via Stripe",
          "Subscriptions renew automatically unless cancelled at least 7 days before renewal date",
          "All prices are shown in EUR and exclude TVA (French VAT) where applicable",
          "Invoices are issued within 24 hours of payment",
        ],
      },
      {
        title: "4.7 Cancellation & Refund Policy",
        paragraphs: [
          "Founding Partner pilot cohorts: Free first cohort — no payment, no refund needed",
          "Paid subscriptions: Cancel within 14 days of first payment for a full refund (EU Consumer Rights Directive)",
          "After 14 days: No refund for the current billing period, but no further charges after cancellation",
          "Exceptional circumstances: Contact legal@proudcolab.com — we review all cases individually",
        ],
      },
      {
        title: "4.8 Intellectual Property",
        paragraphs: [
          "All content on the Platform — including coaching materials, frameworks, methodologies, branding and software — is owned by PROUD Co.Lab or its licensors. You may not reproduce, distribute or create derivative works without our express written consent.",
          "You retain ownership of any personal data, CVs or content you upload to the Platform.",
        ],
      },
      {
        title: "4.9 Limitation of Liability",
        paragraphs: [
          "To the maximum extent permitted by French law, PROUD Co.Lab is not liable for indirect, incidental or consequential damages arising from use of the Platform. Our total liability for any claim shall not exceed the amount paid by you in the 12 months preceding the claim.",
        ],
      },
      {
        title: "4.10 Governing Law & Disputes",
        paragraphs: [
          "These terms are governed by French law. Any disputes shall be submitted to the competent courts of Lille, France. For consumer disputes, you may also use the EU Online Dispute Resolution platform at ec.europa.eu/consumers/odr",
        ],
      },
      {
        title: "4.11 Changes to Terms",
        paragraphs: [
          "We will provide 30 days' notice of material changes via email. Continued use of the Platform after that date constitutes acceptance of the updated terms.",
        ],
      },
    ],
  },
  "data-retention": {
    slug: "data-retention",
    title: "Data Retention Policy",
    intro: [
      "Effective: May 2026  |  Reviewed: Annually  |  Owner: Data Protection Team",
      "Our principle: We retain personal data only for as long as necessary for the purpose for which it was collected, or as required by law. When no longer needed, data is securely deleted or anonymised.",
    ],
    subsections: [
      {
        title: "5.1 Retention Schedule",
        paragraphs: [
          "Data Category",
          "Retention Period",
          "Legal Basis",
          "Deletion Method",
          "Account & profile data",
          "Account lifetime + 3 years",
          "Contract, legitimate interest",
          "Secure deletion",
          "Date of birth",
          "Account lifetime + 1 year",
          "Contract",
          "Secure deletion",
          "CV / talent profile",
          "Until deleted by user or account closure",
          "Consent",
          "Secure deletion",
          "Payment records",
          "10 years",
          "French Code de Commerce",
          "Archived, access restricted",
          "Invoices",
          "10 years",
          "French tax law",
          "Archived, access restricted",
          "Coaching session notes",
          "2 years post-programme",
          "Legitimate interest",
          "Secure deletion",
          "Email marketing data",
          "Until unsubscribe / consent withdrawn",
          "Consent",
          "Deletion from Mailchimp",
          "Google Analytics data",
          "26 months",
          "Consent",
          "Auto-deleted by Google",
          "Security logs",
          "12 months",
          "Legitimate interest",
          "Automatic purge",
          "Support correspondence",
          "3 years",
          "Legitimate interest",
          "Secure deletion",
          "DEI analytics (anonymised)",
          "5 years (anonymised only)",
          "Legitimate interest",
          "N/A — anonymised",
          "Zoom session recordings",
          "90 days then deleted",
          "Contract / consent",
          "Deleted from Zoom cloud",
        ],
      },
      {
        title: "5.2 Data Deletion Process",
        paragraphs: [
          "Users may request deletion of their data at any time via privacy@proudcolab.com",
          "Deletion requests are processed within 30 days",
          "We will confirm completion of deletion in writing",
          "Some data may be retained longer where legally required (e.g. financial records) — we will inform you",
          "Anonymised or aggregated data may be retained indefinitely as it no longer constitutes personal data",
        ],
      },
      {
        title: "5.3 Data Minimisation",
        paragraphs: [
          "In accordance with GDPR Article 5(1)(c), we collect and retain only the minimum data necessary for the specified purpose. Our data collection is reviewed at each product phase to ensure it remains proportionate.",
        ],
      },
      {
        title: "5.4 Third-Party Processor Retention",
        paragraphs: [
          "We require all third-party processors (Zoom, Stripe, Mailchimp, Google, AWS) to maintain retention policies consistent with GDPR requirements. Their specific retention policies are available in their respective privacy policies and our Data Processing Agreements.",
        ],
      },
      {
        title: "5.5 Policy Review",
        paragraphs: [
          "This policy is reviewed annually and updated to reflect changes in our data processing activities, legal requirements, and best practice guidance from the CNIL.",
          "PROUD Co.Lab  |  Euratechnologies, Lille, France  |  FrenchTech Talent Passport 2023",
          "privacy@proudcolab.com  |  proudcolab.com  |  All policies last updated May 2026",
        ],
      },
    ],
  },
};

export const footerPolicyLinks = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/legal/dei", label: "DEI Policy" },
  { href: "/legal/cookies", label: "Cookie Policy" },
  { href: "/legal/terms", label: "Terms of Use" },
  { href: "/legal/data-retention", label: "Data Retention Policy" },
] as const;
