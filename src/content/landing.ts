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

export const siteNavConferenceCta = {
  href: "/rise-up-proud",
  label: "Sign up for the conference",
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
  headline: "Paths for Talent and organisations",
  tabs: [
    {
      id: "talent",
      label: "For Talent",
      slides: [
        {
          painLabel: "The weight you carry",
          pain: "You spend your days adapting, filtering, and fitting in. Over time, it costs energy, confidence, and joy.",
          solutionLabel: "What Rise Up Proud offers",
          solution:
            "A six-week experience designed to help you reconnect with who you are and build a career that grows from there.",
          cta: {
            href: "/education/hi-amplifier/talent",
            label: "I'm ready to rise up!",
          },
        },
        {
          painLabel: "The fear beneath",
          pain: 'If I express who I really am at work, I lose everything! The income, the title, the security. And I\'m scared to take the next step.',
          solutionLabel: "What Rise Up Proud offers",
          solution:
            "What makes you different is often what makes you valuable. Learn how to turn authenticity into confidence, contribution, and opportunity.",
          cta: {
            href: "/education/hi-amplifier/talent",
            label: "I'm ready to rise up!",
          },
        },
        {
          painLabel: "The life waiting for you",
          pain: "I have known for years that a different version of me exists. But I don't know how to meet this version",
          solutionLabel: "What Rise Up Proud offers",
          solution:
            "Stop standing at the edge of it. Build a practical 90 day plan to start living it.",
          cta: {
            href: "/education/hi-amplifier/talent",
            label: "I'm ready to rise up!",
          },
        },
      ],
    },
    {
      id: "organisations",
      label: "For organisations",
      slides: [
        {
          painLabel: "What's being left on the table",
          pain: "When people spend energy fitting in, they have less energy for creativity, innovation, and contribution.",
          solutionLabel: "What Proud Leadership Coaching cultivates",
          solution:
            "We develop leaders who know how to create environments where people can do their best work because they can be themselves.",
          cta: {
            href: "/education/hi-amplifier/organisations",
            label: "Transform my organisation",
          },
        },
        {
          painLabel: "The missing piece",
          pain: "Policies matter. Training matters. But culture changes through people.",
          solutionLabel: "What Proud Leadership Coaching cultivates",
          solution:
            "Human Intelligence: the ability to lead with awareness, curiosity, trust, and connection.",
          cta: {
            href: "/education/hi-amplifier/organisations",
            label: "Transform my organisation",
          },
        },
        {
          painLabel: "The opportunity",
          pain: "",
          solutionLabel: "What Proud Leadership Coaching cultivates",
          solution:
            "Cultures where talent grows, people stay, and performance follows naturally.",
          cta: {
            href: "/education/hi-amplifier/organisations",
            label: "Transform my organisation",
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
    "Built for humans. Built for organisations. Built for the world they create together.",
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
      title: "Rise Up Proud",
      image: "/img/smart-discovery.png",
      imageAlt: "Illustration representing personal discovery and growth",
      description:
        "For people ready to stop shrinking and start rising up into the life and versions of themselves they know is possible. A six-week coaching experience focused on unfolding the fullest potential with purpose, confidence, belonging, and meaningful work.",
      href: "/education/hi-amplifier/talent",
      linkLabel: "Learn more about Rise Up Proud",
    },
    {
      number: "03",
      title: "Proud Leadership Coaching",
      image: "/img/proud-leadership-coaching.png",
      imageAlt: "Illustration of inclusive leadership coaching",
      description:
        "For leaders who want to build teams where people thrive, contribute fully, and grow together. A twelve-week programme rooted in Human Intelligence, emotional awareness, and practical leadership.",
      href: "/education/hi-amplifier/organisations",
      linkLabel: "Learn more about Proud Leadership Coaching",
    },
    {
      id: "job-dating",
      number: "04",
      title: "Job Dating",
      image: "/img/privacy-first-matching.png",
      imageAlt: "Illustration of anonymous skills-based job matching",
      description:
        "A new way to connect talent and organisations. Skills over stereotypes. Human potential over assumptions. Privacy built in from day one.",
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
      href: "/education/hi-amplifier/organisations",
      label: "Leadership Coaching",
    },
    { label: "Job Dating", disabled: true as const },
  ],
  tagline:
    "Where skills beat stereotypes. Where people belong. Where growth is real.",
  location: "Paris",
  email: "hello@proudcolab.com",
} as const;
