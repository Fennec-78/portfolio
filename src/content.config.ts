import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { DISCIPLINES, PROJECT_TYPES, STATUSES } from './data/taxonomy';

// Un projet = un fichier src/content/projects/<slug>.md
// Ses images vont dans src/content/projects/<slug>/ (optimisées au build),
// ses vidéos dans public/media/<slug>/ (servies telles quelles).

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: ({ image }) => {
    const alt = z.string().min(3, 'Chaque média doit avoir un texte alternatif descriptif.');

    // Un média : vidéo hébergée sur le site, vidéo YouTube, ou image.
    const media = z.discriminatedUnion('kind', [
      z.object({
        kind: z.literal('video'),
        webm: z.string().optional(), // ex. /media/snake/partie.webm
        mp4: z.string().optional(),
        poster: image().optional(),
        alt,
        caption: z.string(),
      }),
      z.object({
        kind: z.literal('youtube'),
        id: z.string(), // identifiant de la vidéo, ex. dQw4w9WgXcQ
        alt,
        caption: z.string(),
      }),
      z.object({
        kind: z.literal('image'),
        src: image(),
        alt,
        caption: z.string(),
      }),
    ]);

    return z.object({
      title: z.string(),
      slug: z.string().regex(/^[a-z0-9-]+$/, 'Le slug ne contient que a-z, 0-9 et des tirets.'),
      pitch: z.string(),
      // Un ou plusieurs types : « type: Cours » ou « type: [Équipe, Cours] »
      type: z
        .union([z.enum(PROJECT_TYPES), z.array(z.enum(PROJECT_TYPES)).min(1)])
        .transform((v) => (Array.isArray(v) ? v : [v])),
      status: z.enum(STATUSES).default('Terminé'),
      featured: z.boolean().default(false),
      order: z.number(),

      // Fiche technique
      role: z.string(),
      team: z.string(),
      duration: z.string(),
      engine: z.string(),
      languages: z.array(z.string()).default([]),
      tools: z.array(z.string()).default([]),
      platforms: z.array(z.string()).default([]),
      disciplines: z.array(z.enum(DISCIPLINES)).min(1),

      // Vignette : vidéo muette en boucle + image fixe. Les deux sont optionnelles,
      // un emplacement TODO s'affiche tant qu'il n'y a rien.
      thumbnail: z
        .object({
          webm: z.string().optional(),
          mp4: z.string().optional(),
          poster: image().optional(),
          alt,
        })
        .optional(),

      // Vidéo principale de la page projet
      hero: media.optional(),

      contributions: z.array(z.string()).min(1),

      systems: z
        .array(
          z.object({
            name: z.string(),
            problem: z.string(),
            solution: z.array(z.string()).min(1),
            components: z.array(z.string()).default([]),
            media: media.optional(),
            // SVG inline, chemin relatif à src/content/projects (ex. ./snake/flux.svg)
            diagram: z.object({ file: z.string().endsWith('.svg'), alt }).optional(),
          }),
        )
        .default([]),

      learnings: z.array(z.string()).default([]),
      gallery: z.array(media).default([]),

      links: z
        .object({
          itch: z.url().optional(),
          video: z.url().optional(),
          repo: z.url().optional(),
        })
        .default({}),
    });
  },
});

export const collections = { projects };
