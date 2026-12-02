// Listes fermées utilisées par le schéma des projets et par les filtres.
// Pour ajouter une discipline ou un type : l'ajouter ici, c'est tout.

export const DISCIPLINES = [
  'Gameplay',
  'Réseau',
  'IA',
  'Level design',
  'Game design',
  'UX/UI',
  'QA',
  'Outils',
] as const;

export const PROJECT_TYPES = ['Équipe', 'Personnel', 'Cours'] as const;

export const STATUSES = ['En cours', 'Terminé'] as const;

export type Discipline = (typeof DISCIPLINES)[number];
export type ProjectType = (typeof PROJECT_TYPES)[number];
