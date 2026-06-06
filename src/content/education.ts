export const educationNavLinks = [
  { href: "/education", label: "Proud Growth Center" },
  { href: "/education/hi-amplifier/talent", label: "Proud Rise" },
  { href: "/education/hi-amplifier/societies", label: "Leadership Coaching" },
] as const;

export const educationImages = {
  hero: "https://placehold.co/640x520/png",
  frameworkPuzzle: "https://placehold.co/480x400/png",
  pathIndividual: "https://placehold.co/400x280/png",
  pathOrganisation: "https://placehold.co/400x280/png",
  dimensionIcons: [
    "https://placehold.co/48x48/png",
    "https://placehold.co/48x48/png",
    "https://placehold.co/48x48/png",
    "https://placehold.co/48x48/png",
  ],
  founderAvatar: "https://placehold.co/80x80/png",
  founderIllustration: "https://placehold.co/320x280/png",
  talentHero: "https://placehold.co/640x520/png",
  societiesHero: "https://placehold.co/640x520/png",
} as const;

export const hubContent = {
  hero: {
    eyebrow: "Proud Growth Center",
    headline:
      "You already have everything you need to become who you're meant to be within you!",
    body: [
      "For four years, our founder Kayleb Hash Bandara worked alongside the holistic coaches and therapists who are his support system, to build a system that helps people from all walks of life align with their higher purpose and extend that understanding outward to every relationship, every person they lead, work with, and become.",
      "The result is the Human Intelligence Amplifier: a framework that transforms how you see yourself, how you lead, build relationships and how your organisation becomes the kind of place where every person can reach their highest potential.",
    ],
  },
  framework: {
    label: "The Human Intelligence Amplifier",
    headline: "One framework. Four dimensions. Infinite application.",
    intro:
      "Human Intelligence is not IQ. It's not a personality test. It's the deepest form of knowing, the capacity to understand yourself so fully that you can understand anyone. Without prejudice. Without threat.",
    dimensions: [
      {
        title: "Self Intelligence",
        description:
          "Understanding who you really are: your values, patterns, fears, and gifts. The foundation everything else is built on.",
      },
      {
        title: "Purpose Intelligence",
        description:
          "Connecting who you are to how you live and lead. When you find alignment, courage follows.",
      },
      {
        title: "Human to Human Intelligence",
        description:
          "The emotional intelligence to see, respect, and sustain the people who are different from you. Where diversity becomes innovation and your team's edge grows.",
      },
      {
        title: "Prosperity Intelligence",
        description:
          "Translating self-knowledge into real outcomes such as financial stability, personal mastery, increased trust on your teams, and an organisation where people do their best work.",
      },
    ],
  },
  paths: {
    label: "Who is this for?",
    headline:
      "Whether you're finding your way or building one for others, Proud meets you where you are.",
    body: "The Proud Growth Center serves two distinct communities. Same framework. Same philosophy. Different context.",
    cards: [
      {
        eyebrow: "For Talent",
        headline:
          "You know something needs to change. We help you figure out what and how to take the next steps.",
        body: "Proud Rise is for anyone navigating a crossroads. A career that feels hollow. A purpose that feels close but unclear. An identity you're still learning to own. A 6 week coaching programme to discover who you are, align with your calling, and build the financial freedom to live it. For Talent ready to stop surviving their career and start owning it.",
        cta: "I am ready!",
        href: "/education/hi-amplifier/talent",
        imageKey: "pathIndividual" as const,
      },
      {
        eyebrow: "For Societies",
        headline:
          "Your team has everything it takes. Build the culture that proves it.",
        body: 'Proud Leadership Coaching is for organisations — we call them Societies — ready to move from diversity intentions to inclusive reality. We develop leaders with Human Intelligence to build cultures where every person is seen for who they are and what they can do. Inclusion doesn\'t start with policy. It starts with a leader who knows themselves.',
        cta: "Transform my Society",
        imageKey: "pathOrganisation" as const,
        href: "/education/hi-amplifier/societies",
      },
    ],
  },
  announcement: {
    text: "The first Proud Leadership Coaching cohort opens in July 2025. Cohort dates will be announced in two weeks. Spaces are limited.",
    cta: "Join the waitlist",
  },
  founderQuote: {
    quote:
      "The moment I discovered my purpose was the moment I developed the courage to step out of my comfort zone and take the necessary steps to live the life I was called to live. I committed my life to giving what I received to as many people as possible. This is when Proud was born.",
    attribution: "Kayleb Hash Bandara",
    role: "Founder, Proud Co.Lab - Artist - Poet",
  },
  testimonials: {
    label: "What Talent say",
    placeholder:
      "Testimonials coming soon — add after pilot cohort is complete.",
  },
  finalCta: {
    headline: "Not sure which path is yours?",
    body: "Start with a conversation.",
    cta: "Talk to us",
  },
} as const;

export const talentContent = {
  hero: {
    eyebrow: "Proud Rise",
    headline: "Stop surviving your career. Start owning it.",
    subheadline: "A 6 week Human Intelligence coaching programme for Talent at the crossroads.",
    image: educationImages.talentHero,
    body: [
      "You're not stuck because something is wrong with you. You're stuck because no one has given you the space, the structure, and the honest mirror to see yourself clearly.",
      "Proud Rise doesn't just help you find direction. It helps you build the financial stability and personal freedom to actually move in it — with a concrete 90 day plan to close the gap.",
    ],
  },
  whoFor: {
    label: "You might be here because…",
    reasons: [
      "You go to work every day and feel nothing. The title is good. The salary is fine. And it means almost nothing to you.",
      "You have an idea, a business, a pivot, a completely different life that you've been carrying for years. You're not sure if you have what it takes to actually do it.",
      "You've achieved everything you were supposed to. And you can't explain why you feel more lost than ever.",
      "You're navigating systems that weren't built for people like you. And you're exhausted from editing yourself to fit in.",
      "You don't know who you are outside of what you do. And that terrifies you.",
      "You're working hard but you still don't feel financially free. You can't see a way to get paid to do what you love and that feels like proof that you should stay where you are.",
    ],
    closing: "If you read one of those and felt something, you're in the right place.",
  },
  process: {
    label: "How it works",
    headline: "From the inside out.",
    steps: [
      {
        step: "Step 1 — See",
        label: "Self-Intelligence",
        description:
          "We begin where transformation actually begins, with honest self-recognition. Not a personality test. Not a diagnosis. A real conversation about who you are, what drives you, what holds you back, and what you've been too afraid to say out loud.",
      },
      {
        step: "Step 2 — Align",
        label: "Purpose Intelligence",
        description:
          "Once you can see clearly, you can orient. We work together to connect the truth of who you are to how you want to live and work. Purpose alignment isn't a grand revelation, it's a series of honest choices that start pointing in the same direction.",
      },
      {
        step: "Step 3 — Expand",
        label: "Human to Human Intelligence",
        description:
          "When you know yourself, you stop being threatened by what challenges you. This is where your capacity to understand, connect with, and lead other people deepens, not as a skill to perform, but as a natural extension of who you're becoming.",
      },
      {
        step: "Step 4 — Prosper",
        label: "Prosperity Intelligence",
        description:
          "The work becomes real. Decisions get clearer. Moves get made. Prosperity is both deeply personal and completely practical. It means financial stability built on work that actually suits who you are, the freedom to make choices from a place of strength rather than fear, and a life that belongs to you. This is what alignment makes possible. Not one day. Starting now.",
      },
    ],
  },
  announcement: {
    headline: "The first Proud Leadership Coaching cohort opens July 2025.",
    body: "Cohort dates will be announced in two weeks. This is a small group. Spaces are intentionally limited. If this is calling you, don't wait.",
    primaryCta: "Join the waitlist — I'm ready",
    secondaryCta: "Tell me more about what's included",
  },
  manifesto: {
    quote:
      "You aren't alone. And there's hope for a future that you know exists.",
    attribution: "Proud Co.Lab",
    cta: "I'm ready. Let's go.",
  },
} as const;

export const societiesContent = {
  hero: {
    eyebrow: "Proud Leadership Coaching",
    headline: "Your organisation is a Society. Build it like one.",
    subheadline:
      "Proud Leadership Coaching develops the Human Intelligence your leaders need to build cultures where every person thrives.",
    image: educationImages.societiesHero,
    body: [
      "You've done the diversity training. You've updated the policies. You've run the workshops and filed the reports.",
      "And something still isn't changing.",
      "Because sustainable inclusion doesn't start with policy. It starts with leaders who know themselves well enough to genuinely see — and value — everyone else.",
      "That's what Proud Society Coaching builds.",
    ],
  },
  problem: {
    label: "Why most DEI efforts don't work",
    headline: "The gap isn't intention. It's Human Intelligence.",
    body: "Most diversity training tells leaders what to do. Proud coaching develops who they need to be to do it.",
    comparisons: [
      {
        negative:
          "Compliance-based training creates leaders who know the rules.",
        positive:
          "Human Intelligence coaching creates leaders who don't need them.",
      },
      {
        negative: "One-day workshops create awareness. It fades by Friday.",
        positive:
          "12 weeks of cohort learning creates behavioural change that lasts.",
      },
      {
        negative: "Generic DEI content treats every Society the same.",
        positive:
          "Proud builds from your Society's real challenges — not academic case studies.",
      },
    ],
  },
  stats: {
    label: "The Human Intelligence difference",
    items: [
      {
        value: "39%",
        label: "More likely to outperform",
        detail: "top-quartile gender-diverse leadership teams.",
        source: "McKinsey, 2023",
      },
      {
        value: "84%",
        label: "Employee engagement",
        detail: "when people believe their company values diversity.",
        source: "Culture Amp, 2024",
      },
      {
        value: "63%",
        label: "Less likely to leave",
        detail: "employees who feel genuinely valued and seen.",
        source: "Engagedly, 2024",
      },
    ],
    body: "These aren't diversity statistics. They're performance statistics. Proud Society Coaching is the most direct path to them.",
  },
  programme: {
    label: "Proud Leadership Coaching — 12 weeks",
    headline: "Not a training programme. A transformation journey.",
    phases: [
      {
        title: "Weeks 1–2: Self-Intelligence",
        description:
          "Leaders begin where inclusive leadership actually starts — inside themselves. Recognising emotional patterns. Identifying bias and blind spots. Understanding the difference between the leader they think they are and the leader their team experiences.",
      },
      {
        title: "Weeks 3–4: Purpose Intelligence",
        description:
          "Leaders align their personal purpose with their leadership mandate. When leaders know why they lead — not just how — they create the conditions for genuine psychological safety and lasting culture change.",
      },
      {
        title: "Weeks 5–8: Human-to-Human Intelligence",
        description:
          "The expansion. Leaders develop the emotional and social intelligence to understand, respect, and leverage people who are completely different from them. Skills-based hiring. Difficult conversations. Compassionate accountability. Decision-making that draws on the full diversity of the team.",
      },
      {
        title: "Weeks 9–12: Prosperity Intelligence",
        description:
          "The harvest. Leaders put everything together — building inclusive team culture, navigating conflict, and making the commitment to sustain this work long after the programme ends.",
      },
    ],
  },
  buddy: {
    label: "What makes this different",
    headline: "Your leaders won't learn alone.",
    body: [
      "Every leader in the programme is paired with a buddy — a peer from within or outside their Society — for the full 12 weeks. Three times a week, between live sessions, they meet for 10 minutes to practise new skills in real time.",
      "This is unparalleled in the market. No other leadership development programme builds this kind of peer accountability into the learning experience.",
      "The result: skills that don't just stick — they compound.",
    ],
  },
  included: {
    label: "The Proud Society Coaching Programme",
    items: [
      "12 weekly live 60-minute cohort sessions (virtual)",
      "Small cohorts of 12–15 leaders for authentic connection",
      "The Proud Buddy System — peer accountability built into every week",
      "Private Society community for between-session support",
      "Weekly reflection and integration exercises",
      "Real-time coaching on live Society challenges",
      "Pre and post-programme Human Intelligence assessment",
      "Quarterly Society impact reports (for 1:1 coaching tier)",
    ],
  },
  pricing: {
    label: "Investment",
    cohort: {
      title: "Group Cohort",
      tiers: [
        "5–10 leaders: $12,500",
        "11–15 leaders: $19,500",
        "Individual leader enrollment: $2,997",
      ],
    },
    premium: {
      title: "1:1 Society Coaching (Premium)",
      subtitle:
        "For CHROs, CDOs, and founders navigating complex culture change.",
      tiers: [
        "Emerging Society (10–50 Talent): $4,000/month",
        "Growth Society (51–200 Talent): $6,000/month",
        "Enterprise Society (201+ Talent): $8,000/month",
      ],
      note: "Includes bi-weekly executive coaching sessions, custom culture diagnostics, and quarterly Society impact reporting.",
    },
  },
  announcement: {
    headline:
      "First cohort opens July 2025. Cohort dates announced in two weeks.",
    body: "Spots are limited. Societies who join the first cohort will also shape the curriculum — your real challenges become the framework the rest of the world learns from.",
    primaryCta: "Reserve our Society's place",
    secondaryCta: "Book a discovery call first",
  },
  closing: {
    headline:
      "A Society that invests in Human Intelligence doesn't just become more inclusive. It becomes more powerful.",
    body: "The research is clear. The logic is simple. When every person is seen for who they are and what they can do — not the labels they carry — the whole Society wins. Proud Society Coaching is how you get there. Not in theory. In practice. In your people.",
    cta: "Let's build your Society",
  },
} as const;

export const talentWaitlistReasons = [
  "Purpose / Career crossroads",
  "Burnout",
  "Starting something new",
  "Identity & belonging",
  "Not sure yet",
] as const;

export const societySizeOptions = ["10–50", "51–200", "201+"] as const;
