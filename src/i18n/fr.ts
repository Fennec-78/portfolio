// Tous les textes d'interface du site, en français.
// Pour ajouter l'anglais : copier ce fichier en en.ts, traduire, puis choisir
// la langue dans src/i18n/index.ts.

export const fr = {
  lang: 'fr',
  locale: 'fr_FR',
  skipLink: 'Aller au contenu',
  nav: {
    label: 'Navigation principale',
    home: 'Accueil',
    projects: 'Projets',
    about: 'À propos',
    cv: 'CV (PDF)',
  },
  home: {
    title: 'Ilyes Zaïdi, développeur jeu vidéo',
    description:
      "Portfolio d'Ilyes Zaïdi, développeur jeu vidéo : gameplay, QA et automatisation, UX/UI, level design. Projets Unity et Unreal, rôle détaillé sur chaque jeu.",
    seeProjects: 'Voir les projets',
    featured: 'Projets phares',
    allProjects: 'Voir tous les projets',
    pausePreviews: 'Mettre les aperçus en pause',
    playPreviews: 'Relancer les aperçus',
  },
  projects: {
    title: 'Projets',
    description:
      "Tous les projets jeu vidéo d'Ilyes Zaïdi, filtrables par discipline (gameplay, réseau, IA, UX/UI, QA…) et par type.",
    intro: 'Filtrez par discipline pour voir les projets qui correspondent à votre poste.',
    filterDiscipline: 'Discipline',
    filterType: 'Type',
    reset: 'Tout afficher',
    count: (n: number) => (n === 0 ? 'Aucun projet ne correspond à ces filtres.' : n === 1 ? '1 projet affiché' : `${n} projets affichés`),
  },
  project: {
    back: 'Tous les projets',
    status: 'Statut',
    sheet: 'Fiche technique',
    fields: {
      role: 'Mon rôle',
      team: 'Équipe',
      duration: 'Durée',
      engine: 'Moteur',
      languages: 'Langages',
      tools: 'Outils',
      platforms: 'Plateformes',
    },
    about: 'Le projet',
    contributions: 'Mes contributions',
    systems: 'Systèmes et techniques',
    problem: 'Problème',
    solution: 'Solution',
    components: 'Scripts et composants',
    learnings: "Ce que j'en retiens",
    gallery: 'Galerie',
    links: 'Liens',
    linkItch: 'Jouer sur itch.io',
    linkVideo: 'Voir la vidéo',
    linkRepo: 'Code source sur GitHub',
    otherProjects: 'Autres projets',
    previous: 'Projet précédent',
    next: 'Projet suivant',
    role: 'Rôle',
    engineAndLang: 'Moteur et langage',
    disciplines: 'Disciplines',
    playVideo: (title: string) => `Lire la vidéo : ${title}`,
    todoThumbnail: 'TODO : vidéo de gameplay en boucle (WebM et MP4, 16:9, 6 à 10 secondes)',
    todoMedia: 'TODO : vidéo ou GIF qui montre ce système en action',
    todoHero: 'TODO : vidéo principale du projet (fichier vidéo ou YouTube)',
  },
  about: {
    title: 'À propos',
    description:
      "Parcours d'Ilyes Zaïdi : formation en développement de jeux vidéo à l'UQAC, BUT Informatique, stages en automatisation et en développement full-stack.",
    education: 'Formation',
    skills: 'Compétences',
    otherXp: 'Autres expériences',
    otherXpIntro:
      'Deux stages hors jeu vidéo, utiles pour un poste en QA ou en outils : automatisation, tests et vérification de données.',
    languages: 'Langues',
  },
  contact: {
    title: 'Contact',
    text: 'Pour un poste ou une mission, écrivez-moi directement :',
    email: 'Email',
    linkedin: 'LinkedIn',
    github: 'GitHub',
    cv: 'CV (PDF)',
  },
  notFound: {
    title: 'Page introuvable',
    text: "Cette page n'existe pas ou a été déplacée.",
    back: "Revenir à l'accueil",
  },
  footer: {
    built: 'Site statique construit avec Astro.',
  },
} as const;

export type UI = typeof fr;
