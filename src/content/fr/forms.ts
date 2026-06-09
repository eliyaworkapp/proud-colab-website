export const formsContent = {
  consent:
    "En envoyant ce formulaire, vous acceptez de recevoir des e-mails de Proud Co Lab et du Proud Growth Center.",
  submitting: "Envoi en cours…",
  submitError:
    "Nous n'avons pas pu vous ajouter à la liste d'attente. Veuillez réessayer dans un instant.",
  waitlistTabs: {
    talent: "Pour les talents",
    organisation: "Pour les organisations",
    ariaLabel: "Public de la liste d'attente",
  },
  waitlist: {
    talentHeading: "Rejoindre la liste d'attente",
    organisationHeading: "Réserver une place pour votre organisation",
    firstName: "Prénom",
    email: "E-mail",
    organisationName: "Nom de l'organisation",
    roleTitle: "Rôle / fonction",
    organisationSize: "Taille de l'organisation",
    whatBringsYou: "Qu'est-ce qui vous amène ici ?",
    whereBased: "Où êtes-vous basé·e ?",
    challengeOptional: "Quel est votre plus grand défi en ce moment ?",
    optional: "(facultatif)",
    selectSize: "Sélectionner une taille",
    selectOne: "Sélectionner une option",
    selectCountry: "Sélectionner un pays",
    organisationSizeSuffix: " talents",
    validation: {
      reason: "Veuillez sélectionner ce qui vous amène ici.",
      country: "Veuillez sélectionner votre pays.",
      organisationSize: "Veuillez sélectionner la taille de votre organisation.",
    },
    success: {
      headline: "Vous êtes sur la liste.",
      body: "Surveillez votre boîte mail ! Les dates de cohorte arrivent dans 2 semaines.",
    },
    submit: {
      talent: "Rejoindre la liste d'attente",
      organisation: "Réserver notre place",
    },
  },
  countries: [
    { value: "AU", label: "Australie" },
    { value: "NZ", label: "Nouvelle-Zélande" },
    { value: "US", label: "États-Unis" },
    { value: "GB", label: "Royaume-Uni" },
    { value: "FR", label: "France" },
    { value: "OTHER", label: "Autre" },
  ],
} as const;
