import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Collections de contenu du site.
 * Pour modifier le site, on édite les fichiers de src/content/ : le code n'a pas à changer.
 * Chaque fichier est validé par le schéma ci-dessous au moment du build.
 */

export const SCENES = ['Scène Orage', 'Scène Lune', 'Scène Aube'] as const;

const artistes = defineCollection({
  // Un fichier Markdown par artiste : le nom du fichier devient l'URL (/artiste/<nom-du-fichier>).
  loader: glob({ pattern: '*.md', base: './src/content/artistes' }),
  schema: ({ image }) =>
    z.object({
      nom: z.string(),
      genre: z.string(),
      scene: z.enum(SCENES),
      date: z.coerce.date(),
      heure: z.string(),
      image: image(),
      altImage: z.string().optional(),
      accroche: z.string(),
      // Position dans la sélection de la page d'accueil (1 = en premier). Absent = pas sur l'accueil.
      enAvant: z.number().int().positive().optional(),
      // Lien d'écoute (Spotify, Bandcamp…). Absent = bouton « bientôt disponible ».
      ecoute: z.url().optional(),
      brouillon: z.boolean().default(false),
    }),
});

const pass = defineCollection({
  loader: file('src/content/pass.json'),
  schema: z.object({
    nom: z.string(),
    prix: z.number().nonnegative(),
    resume: z.string(),
    avantages: z.array(z.string()),
    vedette: z.boolean().default(false),
    ordre: z.number().int(),
  }),
});

const faq = defineCollection({
  loader: file('src/content/faq.json'),
  schema: z.object({
    question: z.string(),
    reponse: z.string(),
    ordre: z.number().int(),
  }),
});

export const collections = { artistes, pass, faq };
