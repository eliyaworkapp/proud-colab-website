export const siteNavLinks = [
  { href: "/", label: "Proud" },
  { href: "/about", label: "About Us" },
  { href: "/education", label: "Proud Growth Center" },
  {
    label: "Job Dating",
    badge: "coming soon" as const,
    disabled: true as const,
  },
] as const;

export const siteSocialLinks = [
  {
    href: "https://www.instagram.com/proud_co.lab?igsh=MTl3YXV4OHJwYXUyaA%3D%3D&utm_source=qr",
    label: "Instagram",
    icon: "instagram" as const,
  },
  {
    href: "https://www.linkedin.com/company/proud-co-lab/",
    label: "LinkedIn",
    icon: "linkedin" as const,
  },
] as const;

export const siteNavCta = {
  href: "#waitlist",
  label: "Ready to rise up!",
} as const;

export const heroContent = {
  headline:
    "Feel at home, at work. Bring your authentic self to work and rise up to your highest potential",
  subheading:
    "When employees are unhappy, it costs the global economy $438 billion. The fix isn't a policy. It's belonging.",
  subheadingSource: "Gallup, State of the Global Workplace, 2025",
  body: "Proud Co.Lab is a platform built to transform workplace culture. So every individual inside can show up fully, speak freely, regardless of who they love, how they identify, where they come from, what they look like, or how their mind and body work and bring their best work. Every day.",
  primaryCta: { href: "#waitlist", label: "Ready to rise up" },
  secondaryCta: { href: "#path-slider", label: "Find your path →" },
} as const;

export const pathSliderContent = {
  id: "path-slider",
  headline: "Paths for Talent and Societies",
  tabs: [
    {
      id: "talent",
      label: "For Talent",
      slides: [
        {
          painLabel: "The feeling you know",
          pain: "You carry the pain of going to work every day and performing a version of yourself that isn't you.",
          solutionLabel: "What Proud Rise gives you",
          solution:
            "6 weeks to discover who you really are and build a career that belongs to you.",
          cta: { href: "/education/hi-amplifier/talent", label: "I am ready!" },
        },
        {
          painLabel: "The fear underneath",
          pain: 'If I express who I really am at work, I lose everything! The income, the title, the security. And I\'m scared to take the next step.',
          solutionLabel: "What Proud Rise gives you",
          solution:
            "Your identity is not a liability. It's your greatest competitive advantage and your path to financial freedom.",
          cta: { href: "/education/hi-amplifier/talent", label: "I am ready!" },
        },
        {
          painLabel: "The calling you keep ignoring",
          pain: "I have known for years that a different version of me exists. But I don't know how to meet this version",
          solutionLabel: "What Proud Rise gives you",
          solution:
            "Stop circling it. Start living it. A 6 week programme with a concrete 90 day plan to close the gap.",
          cta: { href: "/education/hi-amplifier/talent", label: "I am ready!" },
        },
      ],
    },
    {
      id: "societies",
      label: "For Societies",
      slides: [
        {
          painLabel: "What your organisation is losing",
          pain: "My employees are living a lie at work in fear of losing their jobs. How do I change this?",
          solutionLabel: "What Proud Leadership Coaching does",
          solution:
            "We develop leaders with human intelligence to build cultures where every person actually thrives.",
          cta: {
            href: "/education/hi-amplifier/societies",
            label: "Transform my companies",
          },
        },
        {
          painLabel: "The gap you keep hitting",
          pain: "You have the DEI intentions. You've run the training. Nothing actually changed.",
          solutionLabel: "What Proud Leadership Coaching does",
          solution:
            "Inclusion doesn't start with policy. It starts with a leader who knows themselves.",
          cta: {
            href: "/education/hi-amplifier/societies",
            label: "Transform my companies",
          },
        },
        {
          painLabel: "The business case",
          pain: "My competitors are outperforming me. The gap isn't technology, budget, or strategy. It's the perspectives in my organisation that do not feel valued.",
          solutionLabel: "What Proud Leadership Coaching does",
          solution:
            "The most diverse leadership teams outperform by 39%. Not because of policy, because every voice in the room is actually heard. Proud Co.Lab builds the culture that closes that gap.",
          source: "McKinsey, Diversity Matters Even More, 2023",
          cta: {
            href: "/education/hi-amplifier/societies",
            label: "Transform my companies",
          },
        },
      ],
    },
  ],
} as const;

export const credibilityStats = [
  { value: "4+", label: "Years in development" },
  {
    value: "39%",
    label:
      "The most diverse leadership teams most likely outperforms by 39%!",
  },
  { value: "July 2025", label: "First cohort opens" },
  { value: "LIVE sessions", label: "and community" },
] as const;

export const whyProudContent = {
  id: "why-proud",
  headline: "Three Products. One Ecosystem.",
  subheadline: "Why Proud?",
  tagline:
    "Built for humans. Built for societies. Built for the world they create together.",
  products: [
    {
      number: "01",
      title: "Built for Inclusion",
      image: "/img/build-for-inclusion.png",
      imageAlt: "Illustration of diverse people connected in an inclusive workplace",
      description:
        "Every person deserves to show up fully, regardless of who they love, how they identify, where they come from, or what they look like. We connect Talent with organisations that don't just tolerate differences. They're built on it.",
    },
    {
      number: "02",
      title: "Proud Rise",
      image: "/img/smart-discovery.png",
      imageAlt: "Illustration representing personal discovery and growth",
      description:
        "For the person who knows something needs to change but hasn't had the space, the structure, or the support to act on it. A 6 week coaching programme to discover who you are, align with your calling, and build the financial freedom to live it. For Talent ready to stop surviving their career and start owning it.",
      href: "/education/hi-amplifier/talent",
      linkLabel: "Learn more about Proud Rise",
    },
    {
      number: "03",
      title: "Proud Leadership Coaching",
      image: "/img/proud-leadership-coaching.png",
      imageAlt: "Illustration of inclusive leadership coaching",
      description:
        "Your competitors are outperforming you. The gap isn't technology, budget, or strategy. It's the perspectives in your organisation that don't feel valued yet. A 12 week programme for organisations ready to perform at their highest potential.",
      href: "/education/hi-amplifier/societies",
      linkLabel: "Learn more about Proud Leadership Coaching",
    },
    {
      id: "job-dating",
      number: "04",
      title: "Job Dating",
      image: "/img/privacy-first-matching.png",
      imageAlt: "Illustration of anonymous skills-based job matching",
      description:
        "Anonymous profiles. Skills based matching. Minimum bias in the infrastructure. Talent found for what they can do but not filtered out for who they are. Where skills beat stereotypes. Built into every hire.",
      badge: "Coming soon",
    },
  ],
} as const;

export const aboutProudContent = {
  id: "about-proud",
  headline: "About Proud",
  body: [
    "Proud Co Lab is a human resources platform built on the belief that workplaces thrive when people are seen for who they are and what they can do.",
    "We combine AI-powered matching, privacy-first hiring, and Proud Leadership Coaching to help organisations build cultures where diversity is celebrated and talent is valued for skills over stereotypes.",
    "Founded with a mission to transform workplace culture, we connect inclusive employers with exceptional talent across gender, culture, ability, age, and identity.",
  ],
  cta: { href: "/about", label: "Meet the Team" },
  image: {
    src: "/img/about-the-team.png",
    alt: "Proud Co.Lab team members",
    width: 512,
    height: 416,
  },
} as const;

export const waitlistContent = {
  id: "waitlist",
  eyebrow: "First Cohort · July 2025",
  headline: "Your first step into freedom starts here.",
  body: [
    "Whether you're ready to show up fully at work or ready to build the culture where your people can, this is where it begins.",
    "Join the waitlist. Be the first to know when the doors open.",
  ],
  form: {
    emailLabel: "Email address",
    emailPlaceholder: "Your email address",
    submitLabel: "Take the first step →",
    note: "You'll receive a personal note from Kayleb the moment you sign up. No spam. No pressure. Just the beginning.",
  },
  success: {
    headline: "You're on the list.",
    body: "Watch your inbox! Cohort dates landing in 2 weeks.",
  },
} as const;

export const footerContent = {
  productLinks: [
    { href: "/education/hi-amplifier/talent", label: "Proud Rise" },
    {
      href: "/education/hi-amplifier/societies",
      label: "Leadership Coaching",
    },
    { label: "Job Dating", disabled: true as const },
  ],
  tagline: "Where skills beat stereotypes.",
  location: "Paris",
  email: "hello@proudcolab.com",
} as const;
