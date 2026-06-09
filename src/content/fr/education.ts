export {
  educationNavLinks,
  talentContent,
  organisationsContent,
} from "../en/education";

export const educationImages = {
  hero: "/img/banner-2.png",
  frameworkPuzzle: "https://placehold.co/480x400/png",
  pathIndividual: "/img/talent.png",
  pathOrganisation: "/img/societies.png",
  dimensionIcons: [
    "https://placehold.co/48x48/png",
    "https://placehold.co/48x48/png",
    "https://placehold.co/48x48/png",
    "https://placehold.co/48x48/png",
  ],
  founderAvatar: "https://placehold.co/80x80/png",
  founderIllustration: "https://placehold.co/320x280/png",
  talentHero: "https://placehold.co/640x520/png",
  organisationsHero: "https://placehold.co/640x520/png",
} as const;

export const hubContent = {
  hero: {
    eyebrow: "Proud Co.Lab · Growth Center",
    headline: "C'est ici que la croissance devient réelle.",
    subheadline: {
      talent: {
        before: "Pour la personne prête à ",
        emphasis: "S'ÉLEVER",
        after: ".",
      },
      organisation: {
        before: "Pour l'organisation prête à ",
        emphasis: "GRANDIR",
        after: ".",
      },
    },
    body: [
      "Le Proud Growth Center est l'endroit où les personnes et les organisations viennent faire le travail qui crée un changement réel.",
      "Pas une formation de plus.\nPas une case de plus à cocher.",
      "Un écosystème vivant de coaching, d'outils et de communauté fondé sur une vérité simple :",
    ],
    bodyEmphasis: "Quand les gens grandissent, les organisations grandissent avec eux.",
    cta: { href: "#paths", label: "Trouvez votre voie →" },
  },
  paths: {
    cards: [
      {
        eyebrow: "Pour les talents",
        pathEyebrow: "Votre croissance. Vos règles.",
        headline: "Vous avez déjà ce qu'il vous faut. C'est ici que cela grandit.",
        body: "Proud Rise est un programme de coaching de 6 semaines pour les personnes prêtes à arrêter de survivre et de se cacher. Il est temps de s'en approprier les rênes. Découvrez qui vous êtes. Alignez-vous avec votre vocation. Construisez la liberté financière pour la vivre.",
        cta: "Commencer mon ascension →",
        href: "#waitlist-talent",
        imageKey: "pathIndividual" as const,
        imageBg: "talent" as const,
      },
      {
        eyebrow: "Pour les organisations",
        pathEyebrow: "Vos GENS. Votre AVENIR.",
        headline:
          "Les cultures saines et florissantes ne naissent pas par hasard.",
        body: "Proud Leadership Coaching est un programme de 12 semaines pour les organisations prêtes à combler l'écart entre la culture qu'elles affichent et celle qu'elles transforment réellement. Formez les leaders. Écoutez chaque voix. Atteignez votre plus haut potentiel.\n\nProud Leadership Coaching aide les leaders à créer les conditions où les gens peuvent s'épanouir, contribuer et grandir. Parce que la culture, ce n'est pas ce que vous dites.\nC'est ce que les gens vivent chaque jour.",
        cta: "Transformer mon organisation →",
        imageKey: "pathOrganisation" as const,
        imageBg: "organisations" as const,
        href: "#waitlist-organisation",
      },
    ],
  },
  pillarsSection: {
    label: "Ce qu'il y a à l'intérieur",
    headline:
      "Coaching, outils et communauté. Conçus pour fonctionner ensemble.",
  },
  pillars: [
    {
      title: "Coaching",
      body: "Coaching individuel et en cohorte pour les personnes et les organisations.\n\nAnimé par Lucy Vittrup Christensen, MA, psychothérapeute et coach en leadership, auteure à succès avec plus de 25 ans d'accompagnement de fondateurs, dirigeants, leaders et personnalités publiques à travers des périodes de croissance, de changement et d'effondrement à haut fonctionnement.\n\nConstruit à partir de l'expérience vécue.\nAffiné pendant quatre ans de développement.\nAncré dans ce qui fonctionne vraiment.",
      icon: "coaching" as const,
    },
    {
      title: "Outils et cadres",
      body: "Des ressources pratiques que vous utilisez le jour même où vous les recevez. Le Proud Purpose Workbook. Le cadre Human Intelligence. Les outils d'alignement qui transforment la prise de conscience en action.\n\nDes outils conçus pour faire passer l'insight à l'action.\n\nLe Proud Purpose Workbook.\nLe Proud Human Intelligence™ Framework.\nDes cadres de décision, d'alignement et de croissance utilisables immédiatement.\n\nMoins de théorie.\nPlus de traction.",
      icon: "tools" as const,
    },
    {
      title: "Communauté",
      body: "Un réseau de pairs de talents et de leaders qui font le même travail au même moment. Le Proud Buddy System. Des sessions en direct. De vraies conversations. Parce que la transformation passe par la connexion, pas par la consommation de contenu.\n\nLa croissance va plus vite ensemble.\n\nRejoignez un réseau de personnes et de leaders qui font le travail à vos côtés.\n\nPartenariats buddy.\nConversations en direct.\nApprentissage partagé.\n\nParce que la vraie croissance naît dans la connexion, pas dans l'isolement.",
      icon: "community" as const,
    },
  ],
  proofStats: [
    {
      value: "438 milliards $",
      detail: "perdus par le désengagement en 2024.",
      source: "Gallup, State of the Global Workplace, 2025",
    },
    {
      value: "39 %",
      detail:
        "plus susceptibles de surperformer — les équipes dirigeantes les plus diversifiées.",
      source: "McKinsey, Diversity Matters Even More, 2023",
    },
    {
      value: "230 %",
      detail:
        "de retour moyen sur chaque dollar investi dans le sentiment d'appartenance.",
      source: "Workplace Options, 2024",
    },
  ],
  waitlist: {
    eyebrow: "Première cohorte · Juillet 2025",
    headline: "Votre premier pas vers la CROISSANCE commence ici !",
    body: [
      "Que vous soyez prêt·e à grandir vers votre potentiel ou à construire une culture où d'autres peuvent faire de même, c'est ici que tout commence.",
      "Rejoignez la liste d'attente et soyez les premiers informés de l'ouverture des candidatures.",
    ],
    submitLabel: "Commencer mon ascension →",
    formNote:
      "Vous recevrez un message personnel de notre fondateur « Kayleb » dès votre inscription. Pas de spam. Pas de pression. Juste le début.",
  },
} as const;

export const talentWaitlistReasons = [
  "Sens / Carrefour professionnel",
  "Épuisement professionnel",
  "Lancer quelque chose de nouveau",
  "Identité et appartenance",
  "Pas encore sûr·e",
] as const;

export const organisationSizeOptions = ["10–50", "51–200", "201+"] as const;
