import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const pick = z.object({ name: z.string(), why: z.string() });

const cities = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/cities' }),
  schema: z.object({
    name: z.string(),
    country: z.string(),
    tagline: z.string(),
    lastUpdated: z.string(),
    quickFacts: z.object({
      daysNeeded: z.string(),
      dailyBudget: z.string(),
      gettingThere: z.string(),
    }),
    months: z.array(pick).length(3),
    zones: z.array(pick).length(3),
    sights: z.array(pick).length(3),
    alsoWorthIt: z.string().optional(),
  }),
});

export const collections = { cities };
