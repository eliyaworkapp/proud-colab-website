export type PolicyDocument = {
  slug: string;
  title: string;
  intro: string[];
  subsections: { title: string; paragraphs: string[] }[];
};

export const policyLastUpdated = "Mai 2026";

export const policies: Record<string, PolicyDocument> = {
  "privacy": {
    slug: "privacy",
    title: "Politique de confidentialité",
    intro: [
      "En vigueur : Mai 2026  |  Responsable du traitement : PROUD Co.Lab (immatriculation en cours, France)  |  Contact : privacy@proudcolab.com",
      "Résumé en langage clair : Nous collectons uniquement les données nécessaires au fonctionnement de notre plateforme et de nos programmes de coaching. Nous ne vendons jamais vos données. Vous disposez de droits complets sur vos informations à tout moment.",
    ],
    subsections: [
      {
        title: "1.1 Qui sommes-nous",
        paragraphs: [
          "PROUD Co.Lab (« PROUD », « nous ») est une plateforme de transformation de la culture d'entreprise et un prestataire de coaching en leadership, immatriculé en France (immatriculation SIRET en cours). Nous exploitons proudcolab.com et l'ensemble des services associés.",
          "En tant que responsable du traitement au sens du RGPD (Règlement (UE) 2016/679), nous sommes responsables de la manière dont vos données personnelles sont collectées, utilisées et protégées.",
          "Contact protection des données : privacy@proudcolab.com",
        ],
      },
      {
        title: "1.2 Quelles données nous collectons",
        paragraphs: [
          "Catégorie",
          "Données collectées",
          "Motif de collecte",
          "Remarques",
          "Identité",
          "Nom complet, date de naissance",
          "Création de compte, vérification de l'âge",
          "La date de naissance n'est pas utilisée pour le matching",
          "Contact",
          "Adresse e-mail, nom de l'organisation, intitulé de poste",
          "Accès à la plateforme, communications, facturation",
          "Professionnel",
          "CV / données de profil, compétences, expérience",
          "Matching de talents (Phase 3+), personnalisation du coaching",
          "Paiement",
          "Nom de facturation, adresse (via Stripe)",
          "Traitement des paiements d'abonnement",
          "Les coordonnées bancaires sont conservées uniquement par Stripe",
          "Utilisation",
          "Activité de connexion, données de session, utilisation des fonctionnalités",
          "Amélioration de la plateforme, sécurité",
          "Communications",
          "Préférences e-mail, inscription à la newsletter",
          "Marketing via Mailchimp (avec consentement)",
          "Technique",
          "Adresse IP, type de navigateur, informations sur l'appareil, cookies",
          "Sécurité, analyses (Google Analytics)",
          "La date de naissance est collectée uniquement à des fins de vérification de l'âge. Elle n'est jamais utilisée dans l'algorithme de matching ni partagée avec les employeurs. Elle n'est pas visible sur les profils des talents.",
          "Données sensibles : Notre plateforme est axée sur la DEI. Nous pouvons traiter des données relatives à l'origine ethnique, au handicap, à l'orientation sexuelle ou à la religion uniquement avec votre consentement explicite et uniquement sous forme agrégée et anonymisée pour les analyses DEI. Le genre n'est pas collecté. Vous n'êtes jamais tenu·e de fournir des informations sensibles.",
        ],
      },
      {
        title: "1.3 Base légale du traitement",
        paragraphs: [
          "Exécution du contrat (art. 6(1)(b)) : Pour fournir les programmes de coaching et les services de la plateforme.",
          "Intérêts légitimes (art. 6(1)(f)) : Sécurité de la plateforme, prévention de la fraude, amélioration des services.",
          "Consentement (art. 6(1)(a)) : E-mails marketing, données DEI facultatives, cookies non essentiels. Retirable à tout moment.",
          "Obligation légale (art. 6(1)(c)) : Documents comptables, facturation, conformité au droit français et européen.",
        ],
      },
      {
        title: "1.4 Comment nous utilisons vos données",
        paragraphs: [
          "Création et gestion de votre compte et de l'accès aux programmes de coaching",
          "Organisation des sessions de coaching en direct via Zoom",
          "Traitement des paiements via Stripe",
          "Envoi des communications et mises à jour relatives aux programmes",
          "Envoi d'e-mails marketing si vous y avez consenti (Mailchimp) — désabonnement possible à tout moment",
          "Analyse de l'utilisation de la plateforme pour améliorer les services (Google Analytics)",
          "Production de rapports d'analyses DEI anonymisés pour votre organisation (avec consentement)",
          "Respect des obligations légales et réglementaires",
        ],
      },
      {
        title: "1.5 Sous-traitants tiers",
        paragraphs: [
          "Sous-traitant",
          "Finalité",
          "Données partagées",
          "Localisation",
          "Zoom",
          "Sessions de coaching en direct",
          "Nom, e-mail, données de session",
          "États-Unis (CCT appliquées)",
          "Stripe",
          "Traitement des paiements",
          "Informations de facturation, données de paiement",
          "UE / États-Unis (CCT appliquées)",
          "Mailchimp (Intuit)",
          "Marketing par e-mail",
          "Nom, e-mail, préférences",
          "États-Unis (CCT appliquées)",
          "Google Analytics",
          "Analyses du site web",
          "Utilisation anonymisée, cookies",
          "États-Unis (CCT appliquées)",
          "AWS (Amazon)",
          "Hébergement cloud et stockage",
          "L'ensemble des données de la plateforme",
          "UE — région Francfort",
          "Tous les sous-traitants tiers sont liés par des accords de traitement des données (DPA). Lorsque des données sont transférées en dehors de l'UE/EEE, nous utilisons les clauses contractuelles types (CCT) approuvées par la Commission européenne.",
        ],
      },
      {
        title: "1.6 Conservation des données",
        paragraphs: [
          "Données de compte : Durée du compte + 3 ans après sa clôture",
          "Date de naissance : Durée du compte + 1 an",
          "Documents de paiement : 10 ans (Code de commerce français)",
          "Enregistrements des sessions de coaching : 2 ans après la fin du programme",
          "Données marketing : Jusqu'au désabonnement ou au retrait du consentement",
          "Données analytiques : 26 mois (Google Analytics)",
          "CV / données de profil : Jusqu'à la demande de suppression ou à la clôture du compte",
        ],
      },
      {
        title: "1.7 Vos droits au titre du RGPD",
        paragraphs: [
          "Vous disposez des droits suivants au titre du RGPD. Pour exercer l'un de ces droits, écrivez à privacy@proudcolab.com. Nous répondrons dans un délai de 30 jours.",
          "Droit",
          "Signification",
          "Accès",
          "Demander une copie de l'ensemble des données personnelles que nous détenons à votre sujet.",
          "Rectification",
          "Corriger des données inexactes ou incomplètes à tout moment.",
          "Effacement",
          "Demander la suppression de vos données (droit à l'oubli).",
          "Limitation",
          "Limiter la manière dont nous traitons vos données dans certaines circonstances.",
          "Portabilité",
          "Recevoir vos données dans un format structuré et lisible par machine.",
          "Opposition",
          "Vous opposer au traitement fondé sur l'intérêt légitime ou à des fins de marketing.",
          "Décisions automatisées",
          "Ne pas faire l'objet d'une décision fondée exclusivement sur un traitement automatisé produisant des effets significatifs.",
          "Retrait du consentement",
          "Retirer votre consentement à tout moment sans affecter la licéité du traitement antérieur.",
          "Vous pouvez également introduire une réclamation auprès de la CNIL (Commission Nationale de l'Informatique et des Libertés) : www.cnil.fr",
        ],
      },
      {
        title: "1.8 Sécurité des données",
        paragraphs: [
          "Toutes les données en transit sont chiffrées via TLS 1.2+",
          "Toutes les données au repos sont chiffrées via AES-256",
          "Résidence des données exclusivement dans l'UE sur les serveurs AWS de Francfort",
          "Authentification multifacteur pour tous les accès administrateurs",
          "Audits de sécurité et tests d'intrusion réguliers (Phase 3+)",
          "Notification des violations de données à la CNIL dans les 72 heures, conformément à l'art. 33 du RGPD",
        ],
      },
      {
        title: "1.9 Données des mineurs",
        paragraphs: [
          "Notre plateforme est destinée aux professionnels âgés de 18 ans et plus. Nous ne collectons pas sciemment de données auprès de mineurs. Si vous pensez qu'un mineur a transmis des données, contactez immédiatement privacy@proudcolab.com.",
        ],
      },
      {
        title: "1.10 Modifications de cette politique",
        paragraphs: [
          "Nous vous informerons par e-mail de toute modification substantielle au moins 30 jours avant son entrée en vigueur. La poursuite de l'utilisation de la plateforme après cette date vaut acceptation.",
        ],
      },
    ],
  },
  "dei": {
    slug: "dei",
    title: "Politique DEI",
    intro: [
      "En vigueur : Mai 2026  |  S'applique à : Utilisateurs de la plateforme, clients, partenaires, membres de l'équipe  |  Contact : dei@proudcolab.com",
      "Notre engagement : La DEI n'est pas une fonctionnalité chez PROUD Co.Lab — c'est le fondement de tout ce que nous concevons, livrons et mesurons. Cette politique régit la manière dont nous intégrons l'inclusion dans notre plateforme, notre coaching, nos recrutements et nos partenariats.",
    ],
    subsections: [
      {
        title: "2.1 Nos principes DEI",
        paragraphs: [
          "PROUD Co.Lab a été fondé sur la conviction que la culture d'entreprise est le levier le plus puissant pour l'épanouissement humain et la performance économique. Nous nous engageons à :",
          "Diversité : Représenter et accueillir activement des personnes de tous horizons, identités, capacités, orientations et expériences vécues",
          "Équité : Concevoir des systèmes qui tiennent compte des barrières structurelles — offrir à chacun·e ce dont il ou elle a besoin pour s'épanouir",
          "Inclusion : Créer des environnements où chaque personne se sent en sécurité psychologique, valorisée et capable de contribuer pleinement",
          "Appartenance : Veiller à ce que les personnes ne se sentent pas seulement tolérées, mais véritablement chez elles",
        ],
      },
      {
        title: "2.2 Champ d'application",
        paragraphs: [
          "Cette politique s'applique à :",
          "L'ensemble des membres de l'équipe, prestataires et conseillers de PROUD Co.Lab",
          "Tous les utilisateurs de la plateforme PROUD (talents et employeurs)",
          "Tous les participants aux programmes de coaching",
          "Toutes les organisations partenaires et organisations du réseau BPI France",
          "Nos systèmes d'IA et algorithmes de matching",
        ],
      },
      {
        title: "2.3 Engagements DEI de la plateforme",
        paragraphs: [
          "Matching anonyme",
          "Notre plateforme de matching anonymise les marqueurs d'identité — nom, photo, origine ethnique — à l'étape du matching. Les décisions d'embauche reposent uniquement sur les compétences, l'expérience et l'adéquation culturelle. La date de naissance est collectée uniquement pour la vérification de l'âge et n'est jamais utilisée dans le matching.",
          "IA consciente des biais",
          "Notre moteur de matching IA est conçu dès l'origine avec détection et atténuation des biais. Nous réalisons des audits réguliers des biais sur les caractéristiques protégées, utilisons des données d'entraînement diversifiées, maintenons une supervision humaine dans toutes les décisions de matching critiques et développons des modèles d'IA transparents. Cela est conforme aux exigences de l'AI Act européen pour les systèmes d'IA à haut risque dans les contextes d'emploi.",
          "Analyses DEI",
          "Nous fournissons aux organisations des indicateurs DEI anonymisés et agrégés pour les aider à comprendre et améliorer leur diversité en matière de recrutement au fil du temps. Les données individuelles ne sont jamais utilisées de manière à identifier ou désavantager un·e candidat·e.",
          "Contenu de coaching",
          "Tous les programmes de coaching sont développés et revus par Dr. Kalhari Hewage (Leadership & Wellbeing) et Lucy Vittrup (Chief Transformation Officer) afin de garantir un contenu informé par les traumatismes, culturellement sensible et inclusif pour toutes les identités.",
        ],
      },
      {
        title: "2.4 Caractéristiques protégées",
        paragraphs: [
          "PROUD Co.Lab ne pratique aucune discrimination fondée sur une caractéristique protégée, notamment :",
          "Âge, handicap, identité de genre, orientation sexuelle",
          "Race et origine ethnique, religion et convictions, nationalité",
          "Grossesse et maternité, neurodiversité, origine socio-économique",
          "Statut migratoire, langue",
        ],
      },
      {
        title: "2.5 Lutte contre le harcèlement et espace sûr",
        paragraphs: [
          "Toutes les sessions de coaching PROUD, interactions sur la plateforme et espaces communautaires fonctionnent selon une politique de tolérance zéro à l'égard du harcèlement, de la discrimination, des microagressions ou des comportements d'exclusion.",
          "Signalez toute préoccupation à safespace@proudcolab.com. Tous les signalements font l'objet d'une enquête dans un délai de 5 jours ouvrés, en toute confidentialité. Les signalements fondés entraînent une exclusion immédiate du programme et de la plateforme.",
        ],
      },
      {
        title: "2.6 Accessibilité",
        paragraphs: [
          "Plateforme développée conformément aux normes d'accessibilité WCAG 2.1 AA",
          "Contenu de coaching disponible avec sous-titres et transcriptions",
          "Aménagements pour les participant·e·s en situation de handicap : access@proudcolab.com",
          "Langues : français, anglais, cinghalais (Phase 1) — extension à chaque phase",
        ],
      },
      {
        title: "2.7 DEI au sein de notre équipe",
        paragraphs: [
          "Toutes les décisions de recrutement reposent sur les compétences et suivent des processus de présélection anonymes",
          "Nous recrutons activement auprès de groupes sous-représentés",
          "Révisions annuelles de l'équité salariale",
          "Tous les membres de l'équipe suivent une formation d'intégration DEI",
          "Nous mesurons et publions nos propres indicateurs DEI chaque année",
        ],
      },
      {
        title: "2.8 Certification Proud Verified",
        paragraphs: [
          "Les organisations ayant terminé notre programme de transformation DEI et répondant à nos normes vérifiées reçoivent la certification Proud Verified. Elle est renouvelable annuellement et exige des progrès démontrables sur les indicateurs DEI, et non une simple participation.",
        ],
      },
      {
        title: "2.9 Reporting et responsabilité",
        paragraphs: [
          "PROUD Co.Lab publie un rapport annuel d'impact DEI couvrant les indicateurs de diversité de la plateforme, les résultats du coaching et la composition de notre propre équipe. Notre Chief Transformation Officer (Lucy Vittrup) est responsable de la mise en œuvre du programme DEI.",
        ],
      },
    ],
  },
  "cookies": {
    slug: "cookies",
    title: "Politique des cookies",
    intro: [
      "En vigueur : Mai 2026  |  S'applique à : proudcolab.com et tous les sous-domaines",
      "Votre choix compte : Nous n'installons des cookies non essentiels qu'avec votre consentement explicite. Vous pouvez modifier vos préférences à tout moment via le lien Paramètres des cookies dans le pied de page de notre site.",
    ],
    subsections: [
      {
        title: "3.1 Qu'est-ce qu'un cookie",
        paragraphs: [
          "Les cookies sont de petits fichiers texte stockés sur votre appareil lorsque vous visitez notre site web. Ils nous aident à fournir des fonctionnalités, à mémoriser vos préférences et à comprendre comment notre site est utilisé.",
        ],
      },
      {
        title: "3.2 Cookies que nous utilisons",
        paragraphs: [
          "Cookie",
          "Type",
          "Finalité",
          "Durée",
          "Consentement ?",
          "Cookie de session",
          "Essentiel",
          "Maintient votre connexion pendant votre session",
          "Session",
          "Non",
          "Jeton CSRF",
          "Essentiel",
          "Sécurité — prévient la falsification de requête intersites",
          "Session",
          "Non",
          "Consentement aux cookies",
          "Essentiel",
          "Mémorise vos préférences en matière de cookies",
          "12 mois",
          "Non",
          "_ga (Google Analytics)",
          "Analytique",
          "Suit les statistiques d'utilisation anonymisées",
          "26 mois",
          "Oui",
          "_gid (Google Analytics)",
          "Analytique",
          "Distingue les utilisateurs",
          "24 heures",
          "Oui",
          "Suivi Mailchimp",
          "Marketing",
          "Suit l'engagement des campagnes e-mail",
          "12 mois",
          "Oui",
        ],
      },
      {
        title: "3.3 Gestion de vos préférences",
        paragraphs: [
          "Bannière cookies : Accepter ou refuser les cookies non essentiels lors de la première visite",
          "Paramètres des cookies : Modifier vos préférences via le lien « Paramètres des cookies » dans notre pied de page",
          "Paramètres du navigateur : Bloquer ou supprimer les cookies via les paramètres de votre navigateur",
          "Désactivation de Google Analytics : Installer le module complémentaire de navigateur Google Analytics Opt-out",
        ],
      },
      {
        title: "3.4 Google Analytics et anonymisation de l'IP",
        paragraphs: [
          "Nous utilisons Google Analytics avec l'anonymisation de l'IP activée. Votre adresse IP complète n'est jamais stockée ni traitée par Google. Nous avons désactivé le partage de données avec les produits publicitaires de Google.",
        ],
      },
      {
        title: "3.5 Do Not Track",
        paragraphs: [
          "Nous respectons les signaux Do Not Track des navigateurs. Lorsque DNT est activé, nous n'installerons pas de cookies analytiques ou marketing, quelle que soit votre sélection sur la bannière cookies.",
        ],
      },
    ],
  },
  "terms": {
    slug: "terms",
    title: "Conditions d'utilisation",
    intro: [
      "En vigueur : Mai 2026  |  Droit applicable : France  |  Contact : legal@proudcolab.com",
      "Résumé : En utilisant PROUD Co.Lab, vous acceptez d'utiliser la plateforme de manière respectueuse, légale et conforme à nos principes DEI. Ces conditions sont régies par le droit français.",
    ],
    subsections: [
      {
        title: "4.1 Acceptation des conditions",
        paragraphs: [
          "En accédant à proudcolab.com et à ses services (« Plateforme ») ou en les utilisant, vous acceptez d'être lié·e par les présentes Conditions d'utilisation. Si vous n'acceptez pas ces conditions, n'utilisez pas la Plateforme. Ces conditions s'appliquent à tous les utilisateurs — particuliers, organisations et leurs représentants.",
        ],
      },
      {
        title: "4.2 Éligibilité",
        paragraphs: [
          "Vous devez avoir au moins 18 ans pour utiliser cette Plateforme",
          "Si vous vous inscrivez au nom d'une organisation, vous confirmez disposer du pouvoir d'engager celle-ci",
          "Vous devez fournir des informations d'inscription exactes, à jour et complètes",
        ],
      },
      {
        title: "4.3 Accès à la plateforme et comptes",
        paragraphs: [
          "Vous êtes responsable de la confidentialité de vos identifiants de connexion",
          "Informez-nous immédiatement de tout accès non autorisé à votre compte à security@proudcolab.com",
          "Nous nous réservons le droit de suspendre ou de résilier les comptes qui enfreignent ces conditions",
          "Le partage de compte n'est pas autorisé",
        ],
      },
      {
        title: "4.4 Utilisation acceptable",
        paragraphs: [
          "Vous vous engagez à ne pas :",
          "Utiliser la Plateforme à des fins illégales ou en violation du droit applicable",
          "Harceler, discriminer ou nuire à tout autre utilisateur",
          "Téléverser des informations fausses, trompeuses ou frauduleuses",
          "Tenter d'accéder, d'extraire ou de copier des données de la Plateforme sans autorisation",
          "Procéder à de l'ingénierie inverse, décompiler ou extraire le code source",
          "Utiliser la Plateforme pour transmettre du spam, des logiciels malveillants ou du contenu nuisible",
          "Usurper votre identité, vos qualifications ou votre organisation",
          "Enfreindre la Politique DEI de PROUD Co.Lab",
        ],
      },
      {
        title: "4.5 Conditions des programmes de coaching",
        paragraphs: [
          "Les programmes se déroulent sur 12 semaines avec des sessions hebdomadaires en direct via Zoom",
          "Les enregistrements de session appartiennent à PROUD Co.Lab et ne sont partagés avec les participant·e·s qu'avec leur consentement explicite",
          "L'absence à une session ne donne pas droit à un remboursement, sauf dans les cas couverts par notre politique d'annulation",
          "PROUD Co.Lab se réserve le droit d'exclure les participant·e·s qui enfreignent nos politiques d'espace sûr ou DEI, sans remboursement",
          "Le contenu de coaching est destiné au développement professionnel personnel uniquement et ne peut être revendu ni redistribué",
        ],
      },
      {
        title: "4.6 Conditions de paiement",
        paragraphs: [
          "Les paiements sont traités de manière sécurisée via Stripe",
          "Les abonnements se renouvellent automatiquement sauf annulation au moins 7 jours avant la date de renouvellement",
          "Tous les prix sont affichés en EUR et hors TVA (TVA française) le cas échéant",
          "Les factures sont émises dans les 24 heures suivant le paiement",
        ],
      },
      {
        title: "4.7 Politique d'annulation et de remboursement",
        paragraphs: [
          "Cohortes pilotes Founding Partner : Première cohorte gratuite — aucun paiement, aucun remboursement nécessaire",
          "Abonnements payants : Annulation dans les 14 jours suivant le premier paiement pour un remboursement intégral (directive européenne sur les droits des consommateurs)",
          "Après 14 jours : Aucun remboursement pour la période de facturation en cours, mais aucun prélèvement ultérieur après annulation",
          "Circonstances exceptionnelles : Contactez legal@proudcolab.com — nous examinons chaque cas individuellement",
        ],
      },
      {
        title: "4.8 Propriété intellectuelle",
        paragraphs: [
          "L'ensemble du contenu de la Plateforme — y compris les supports de coaching, cadres, méthodologies, identité de marque et logiciels — est la propriété de PROUD Co.Lab ou de ses concédants de licence. Vous ne pouvez pas reproduire, distribuer ou créer des œuvres dérivées sans notre consentement écrit exprès.",
          "Vous conservez la propriété de toutes les données personnelles, CV ou contenus que vous téléversez sur la Plateforme.",
        ],
      },
      {
        title: "4.9 Limitation de responsabilité",
        paragraphs: [
          "Dans la mesure maximale autorisée par le droit français, PROUD Co.Lab n'est pas responsable des dommages indirects, accessoires ou consécutifs résultant de l'utilisation de la Plateforme. Notre responsabilité totale pour toute réclamation ne pourra excéder le montant que vous avez payé au cours des 12 mois précédant la réclamation.",
        ],
      },
      {
        title: "4.10 Droit applicable et litiges",
        paragraphs: [
          "Les présentes conditions sont régies par le droit français. Tout litige sera soumis aux tribunaux compétents de Lille, France. Pour les litiges de consommation, vous pouvez également utiliser la plateforme européenne de règlement en ligne des litiges à l'adresse ec.europa.eu/consumers/odr",
        ],
      },
      {
        title: "4.11 Modifications des conditions",
        paragraphs: [
          "Nous vous informerons par e-mail de toute modification substantielle avec un préavis de 30 jours. La poursuite de l'utilisation de la Plateforme après cette date vaut acceptation des conditions mises à jour.",
        ],
      },
    ],
  },
  "data-retention": {
    slug: "data-retention",
    title: "Politique de conservation des données",
    intro: [
      "En vigueur : Mai 2026  |  Révision : Annuelle  |  Responsable : Équipe protection des données",
      "Notre principe : Nous conservons les données personnelles uniquement aussi longtemps que nécessaire aux finalités pour lesquelles elles ont été collectées, ou tel que requis par la loi. Lorsqu'elles ne sont plus nécessaires, les données sont supprimées de manière sécurisée ou anonymisées.",
    ],
    subsections: [
      {
        title: "5.1 Calendrier de conservation",
        paragraphs: [
          "Catégorie de données",
          "Durée de conservation",
          "Base légale",
          "Méthode de suppression",
          "Données de compte et de profil",
          "Durée du compte + 3 ans",
          "Contrat, intérêt légitime",
          "Suppression sécurisée",
          "Date de naissance",
          "Durée du compte + 1 an",
          "Contrat",
          "Suppression sécurisée",
          "CV / profil talent",
          "Jusqu'à suppression par l'utilisateur ou clôture du compte",
          "Consentement",
          "Suppression sécurisée",
          "Documents de paiement",
          "10 ans",
          "Code de commerce français",
          "Archivage, accès restreint",
          "Factures",
          "10 ans",
          "Droit fiscal français",
          "Archivage, accès restreint",
          "Notes de sessions de coaching",
          "2 ans après le programme",
          "Intérêt légitime",
          "Suppression sécurisée",
          "Données marketing e-mail",
          "Jusqu'au désabonnement / retrait du consentement",
          "Consentement",
          "Suppression depuis Mailchimp",
          "Données Google Analytics",
          "26 mois",
          "Consentement",
          "Suppression automatique par Google",
          "Journaux de sécurité",
          "12 mois",
          "Intérêt légitime",
          "Purge automatique",
          "Correspondance support",
          "3 ans",
          "Intérêt légitime",
          "Suppression sécurisée",
          "Analyses DEI (anonymisées)",
          "5 ans (anonymisées uniquement)",
          "Intérêt légitime",
          "N/A — anonymisées",
          "Enregistrements de sessions Zoom",
          "90 jours puis suppression",
          "Contrat / consentement",
          "Suppression depuis le cloud Zoom",
        ],
      },
      {
        title: "5.2 Processus de suppression des données",
        paragraphs: [
          "Les utilisateurs peuvent demander la suppression de leurs données à tout moment via privacy@proudcolab.com",
          "Les demandes de suppression sont traitées dans un délai de 30 jours",
          "Nous confirmerons par écrit l'achèvement de la suppression",
          "Certaines données peuvent être conservées plus longtemps lorsque la loi l'exige (p. ex. documents financiers) — nous vous en informerons",
          "Les données anonymisées ou agrégées peuvent être conservées indéfiniment car elles ne constituent plus des données personnelles",
        ],
      },
      {
        title: "5.3 Minimisation des données",
        paragraphs: [
          "Conformément à l'article 5(1)(c) du RGPD, nous collectons et conservons uniquement les données minimales nécessaires à la finalité spécifiée. Notre collecte de données est révisée à chaque phase produit afin de garantir qu'elle reste proportionnée.",
        ],
      },
      {
        title: "5.4 Conservation par les sous-traitants tiers",
        paragraphs: [
          "Nous exigeons de tous nos sous-traitants tiers (Zoom, Stripe, Mailchimp, Google, AWS) qu'ils maintiennent des politiques de conservation conformes aux exigences du RGPD. Leurs politiques de conservation spécifiques sont disponibles dans leurs politiques de confidentialité respectives et dans nos accords de traitement des données.",
        ],
      },
      {
        title: "5.5 Révision de la politique",
        paragraphs: [
          "Cette politique est révisée annuellement et mise à jour pour refléter l'évolution de nos activités de traitement, les exigences légales et les recommandations de bonnes pratiques de la CNIL.",
          "PROUD Co.Lab  |  Euratechnologies, Lille, France  |  FrenchTech Talent Passport 2023",
          "privacy@proudcolab.com  |  proudcolab.com  |  Dernière mise à jour de toutes les politiques : Mai 2026",
        ],
      },
    ],
  },
};

export const footerPolicyLinks = [
  { href: "/privacy", label: "Politique de confidentialité" },
  { href: "/legal/dei", label: "Politique DEI" },
  { href: "/legal/cookies", label: "Politique des cookies" },
  { href: "/legal/terms", label: "Conditions d'utilisation" },
  { href: "/legal/data-retention", label: "Politique de conservation des données" },
] as const;
