export const siteNavLinks = [
  { href: "/", label: "Proud" },
  { href: "/about", label: "À propos" },
  { href: "/education", label: "Proud Growth Center" },
  {
    label: "Job Dating",
    badge: "bientôt disponible" as const,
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
  label: "Prêt·e à vous élever !",
} as const;

export const heroContent = {
  headline: {
    opening: "Sentez-vous chez vous, au travail.",
    remainder:
      "Apportez votre authenticité au travail et élevez-vous vers votre plus haut potentiel",
    emphasis: "élevez-vous",
  },
  subheading:
    "Quand les employés ne sont pas épanouis, cela coûte 438 milliards de dollars à l'économie mondiale. La solution n'est pas une politique. C'est le sentiment d'appartenance.",
  subheadingSource: "Gallup, State of the Global Workplace, 2025",
  body: "Proud Co.Lab est une plateforme conçue pour transformer la culture d'entreprise. Pour que chaque personne puisse s'exprimer pleinement, parler librement, quelle que soit la personne qu'elle aime, son identité, ses origines, son apparence ou le fonctionnement de son corps et de son esprit — et donner le meilleur d'elle-même. Chaque jour.",
  primaryCta: { href: "#waitlist", label: "Prêt·e à vous élever" },
  secondaryCta: { href: "#path-slider", label: "Trouvez votre voie →" },
} as const;

export const pathSliderContent = {
  id: "path-slider",
  headline: "Des parcours pour les talents et les organisations",
  tabs: [
    {
      id: "talent",
      label: "Pour les talents",
      slides: [
        {
          painLabel: "Le poids que vous portez",
          pain: "Vous passez vos journées à vous adapter, à filtrer, à vous fondre dans le moule. Avec le temps, cela coûte de l'énergie, de la confiance et de la joie.",
          solutionLabel: "Ce que Rise Up Proud propose",
          solution:
            "Une expérience de six semaines conçue pour vous reconnecter à qui vous êtes et construire une carrière qui en découle.",
          cta: {
            href: "/education/hi-amplifier/talent",
            label: "Je suis prêt·e à m'élever !",
          },
        },
        {
          painLabel: "La peur qui se cache derrière",
          pain: "Si j'exprime qui je suis vraiment au travail, je perds tout ! Le revenu, le titre, la sécurité. Et j'ai peur de faire le pas suivant.",
          solutionLabel: "Ce que Rise Up Proud propose",
          solution:
            "Ce qui vous rend différent·e est souvent ce qui vous rend précieux·se. Apprenez à transformer l'authenticité en confiance, contribution et opportunités.",
          cta: {
            href: "/education/hi-amplifier/talent",
            label: "Je suis prêt·e à m'élever !",
          },
        },
        {
          painLabel: "La vie qui vous attend",
          pain: "Je sais depuis des années qu'une autre version de moi existe. Mais je ne sais pas comment la rencontrer.",
          solutionLabel: "Ce que Rise Up Proud propose",
          solution:
            "Arrêtez de rester au bord du précipice. Construisez un plan concret sur 90 jours pour commencer à la vivre.",
          cta: {
            href: "/education/hi-amplifier/talent",
            label: "Je suis prêt·e à m'élever !",
          },
        },
      ],
    },
    {
      id: "organisations",
      label: "Pour les organisations",
      slides: [
        {
          painLabel: "Ce qui reste sur la table",
          pain: "Quand les gens dépensent leur énergie à s'intégrer, il leur en reste moins pour la créativité, l'innovation et la contribution.",
          solutionLabel: "Ce que Proud Leadership Coaching cultive",
          solution:
            "Nous développons des leaders capables de créer des environnements où les gens donnent le meilleur d'eux-mêmes parce qu'ils peuvent être eux-mêmes.",
          cta: {
            href: "/education/hi-amplifier/organisations",
            label: "Transformer mon organisation",
          },
        },
        {
          painLabel: "La pièce manquante",
          pain: "Les politiques comptent. La formation compte. Mais la culture change par les gens.",
          solutionLabel: "Ce que Proud Leadership Coaching cultive",
          solution:
            "Human Intelligence : la capacité de diriger avec conscience, curiosité, confiance et connexion.",
          cta: {
            href: "/education/hi-amplifier/organisations",
            label: "Transformer mon organisation",
          },
        },
        {
          painLabel: "L'opportunité",
          pain: "",
          solutionLabel: "Ce que Proud Leadership Coaching cultive",
          solution:
            "Des cultures où les talents grandissent, où les gens restent, et où la performance suit naturellement.",
          cta: {
            href: "/education/hi-amplifier/organisations",
            label: "Transformer mon organisation",
          },
        },
      ],
    },
  ],
} as const;

export const credibilityStats = [
  { value: "4+", label: "Années de développement" },
  {
    value: "39 %",
    label:
      "Les équipes dirigeantes les plus diversifiées surperforment probablement de 39 % !",
  },
  { value: "Juillet 2025", label: "Ouverture de la première cohorte" },
  { value: "Sessions LIVE", label: "et communauté" },
] as const;

export const whyProudContent = {
  id: "why-proud",
  headline: "Trois produits. Un écosystème.",
  subheadline: "Pourquoi Proud ?",
  tagline:
    "Conçu pour les humains. Conçu pour les organisations. Conçu pour le monde qu'ils créent ensemble.",
  products: [
    {
      number: "01",
      title: "Built for Inclusion",
      image: "/img/build-for-inclusion.png",
      imageAlt:
        "Illustration de personnes diverses connectées dans un lieu de travail inclusif",
      description:
        "Chaque personne mérite de s'exprimer pleinement, quelle que soit la personne qu'elle aime, son identité, ses origines ou son apparence. Nous connectons les talents avec des organisations qui ne tolèrent pas seulement les différences — elles sont construites dessus.",
    },
    {
      number: "02",
      title: "Rise Up Proud",
      image: "/img/smart-discovery.png",
      imageAlt: "Illustration représentant la découverte personnelle et la croissance",
      description:
        "Pour celles et ceux prêts à arrêter de se réduire et à s'élever vers la vie et la version d'eux-mêmes qu'ils savent possible. Une expérience de coaching de six semaines axée sur le déploiement du plein potentiel avec sens, confiance, appartenance et travail porteur de sens.",
      href: "/education/hi-amplifier/talent",
      linkLabel: "En savoir plus sur Rise Up Proud",
    },
    {
      number: "03",
      title: "Proud Leadership Coaching",
      image: "/img/proud-leadership-coaching.png",
      imageAlt: "Illustration du coaching en leadership inclusif",
      description:
        "Pour les leaders qui veulent construire des équipes où les gens s'épanouissent, contribuent pleinement et grandissent ensemble. Un programme de douze semaines ancré dans l'Human Intelligence, la conscience émotionnelle et un leadership concret.",
      href: "/education/hi-amplifier/organisations",
      linkLabel: "En savoir plus sur Proud Leadership Coaching",
    },
    {
      id: "job-dating",
      number: "04",
      title: "Job Dating",
      image: "/img/privacy-first-matching.png",
      imageAlt: "Illustration du matching professionnel anonyme basé sur les compétences",
      description:
        "Une nouvelle façon de connecter talents et organisations. Les compétences avant les stéréotypes. Le potentiel humain avant les suppositions. La confidentialité intégrée dès le premier jour.",
      badge: "Bientôt disponible",
    },
  ],
} as const;

export const aboutProudContent = {
  id: "about-proud",
  headline: "À propos de Proud",
  body: [
    "Proud Co Lab est une plateforme de ressources humaines fondée sur la conviction que les lieux de travail s'épanouissent quand les gens sont vus pour qui ils sont et ce qu'ils peuvent faire.",
    "Nous combinons le matching assisté par l'IA, le recrutement respectueux de la vie privée et Proud Leadership Coaching pour aider les organisations à construire des cultures où la diversité est célébrée et où les talents sont valorisés pour leurs compétences, pas pour les stéréotypes.",
    "Fondée avec la mission de transformer la culture d'entreprise, nous connectons des employeurs inclusifs avec des talents exceptionnels, toutes identités, cultures, capacités, âges et parcours confondus.",
  ],
  cta: { href: "/about", label: "Rencontrer l'équipe" },
  image: {
    src: "/img/about-the-team.png",
    alt: "Membres de l'équipe Proud Co.Lab",
    width: 512,
    height: 416,
  },
} as const;

export const waitlistContent = {
  id: "waitlist",
  eyebrow: "Première cohorte · Juillet 2025",
  headline: "Votre premier pas vers la liberté commence ici.",
  body: [
    "Que vous soyez prêt·e à vous exprimer pleinement au travail ou à construire la culture où vos équipes le peuvent, c'est ici que tout commence.",
    "Rejoignez la liste d'attente. Soyez les premiers informés de l'ouverture des portes.",
  ],
  form: {
    emailLabel: "Adresse e-mail",
    emailPlaceholder: "Votre adresse e-mail",
    submitLabel: "Faire le premier pas →",
    note: "Vous recevrez un message personnel de Kayleb dès votre inscription. Pas de spam. Pas de pression. Juste le début.",
  },
  success: {
    headline: "Vous êtes sur la liste.",
    body: "Surveillez votre boîte mail ! Les dates de cohorte arrivent dans 2 semaines.",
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
    "Là où les compétences battent les stéréotypes. Là où les gens appartiennent. Là où la croissance est réelle.",
  location: "Paris",
  email: "hello@proudcolab.com",
} as const;
