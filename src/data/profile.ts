// Identité, parcours et contact. Source : CV d'Ilyes (public/cv/CV_Zaidi_Ilyes.pdf).
// Les textes « TODO » s'affichent en encadré sur le site tant qu'ils ne sont pas remplis.

export const profile = {
  name: 'Ilyes Zaïdi',
  headline: 'Développeur jeu vidéo',
  disciplines: 'Gameplay, QA et automatisation, UX/UI, level design',
  positioning:
    "Formé au développement de jeux vidéo à l'UQAC, au Québec. Je cherche un CDI, un CDD ou une mission d'intérim, en France ou à l'international.",
  availability: 'TODO : date de disponibilité et ville (ex. « Disponible dès janvier 2027, basé en Île-de-France »)',

  email: 'ilyes.zaidi.pro@gmail.com',
  linkedin: 'https://www.linkedin.com/in/ilyes-zaidi-499931293',
  github: 'https://github.com/Fennec-78',
  githubHandle: 'Fennec-78',
  cv: 'cv/CV_Zaidi_Ilyes.pdf',

  education: [
    {
      title: 'Baccalauréat en développement de jeux vidéo (mobilité internationale)',
      school: 'UQAC, Saguenay, Canada',
      period: '2025 – 2026',
      points: [
        "**IA de jeu** : machines à états et arbres de comportement pour des agents autonomes.",
        '**Programmation réseau** : architecture client-serveur en C++, synchronisation en temps réel (UDP et TCP).',
        '**Programmation système** : C++, gestion manuelle de la mémoire, optimisation.',
        "**Game design** : Rational Game Design, boucles de jeu, équilibrage des mécaniques.",
        "**UX/UI** : expérience utilisateur et intégration d'interfaces.",
      ],
    },
    {
      title: 'BUT Informatique',
      school: "IUT d'Orsay, Université Paris-Saclay, Gif-sur-Yvette",
      period: '2023 – 2026',
      points: [
        'Algorithmique et programmation en Java, structures de données.',
        'Applications web (Next.js, TypeScript) et bases de données relationnelles (MariaDB).',
        'Administration Linux (Debian), SSH, déploiement sur Raspberry Pi.',
      ],
    },
  ],

  // Compétences regroupées par discipline. Pas de niveau en pourcentage :
  // les projets montrent le niveau réel.
  skills: [
    { group: 'Moteurs', items: ['Unity (C#)', 'Unreal Engine 5 (C++, Blueprints)'] },
    { group: 'Langages', items: ['C++', 'C#', 'Python', 'Java', 'TypeScript'] },
    { group: 'Réseau', items: ['Client-serveur en C++', 'UDP et TCP', 'Netcode for GameObjects'] },
    { group: 'IA de jeu', items: ['machines à états', 'arbres de comportement'] },
    { group: 'Game design', items: ['Rational Game Design', 'boucles de jeu', 'équilibrage'] },
    { group: 'QA et automatisation', items: ['Python et Selenium', "scripts de vérification d'intégrité", 'mécanismes anti-triche'] },
    { group: 'Outils', items: ['Git et GitHub', 'Docker', 'Linux (Debian)'] },
  ],

  // Expériences hors jeu vidéo, présentées sous l'angle QA et outils.
  otherExperience: [
    {
      company: 'Brainee (IQ Project)',
      role: 'Stage développeur full-stack',
      place: 'Paris',
      period: 'Mai – juillet 2026',
      points: [
        "**Anti-triche** : verrouillage du navigateur, détection d'ouverture d'onglet, contrôle de l'intégrité de session sur une plateforme de tests en ligne.",
        '**Sécurité** : authentification OAuth/JWT, chiffrement des données.',
        '**Stack** : React, TypeScript, NestJS, PostgreSQL, Docker.',
      ],
    },
    {
      company: 'Kebchi',
      role: 'Stage développeur informatique',
      place: 'Paris',
      period: 'Mai – juillet 2025',
      points: [
        '**Automatisation** : scripts Python et Selenium de collecte de données.',
        "**Vérification** : scripts de contrôle de l'intégrité des données d'un CRM.",
        '**Données** : nettoyage et structuration avant exploitation.',
      ],
    },
  ],

  languages: [
    { name: 'Français', level: 'natif' },
    { name: 'Anglais', level: 'intermédiaire' },
  ],
} as const;
