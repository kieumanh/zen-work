import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { photos } from './data/media';
import { portfolioProjects } from './data/projects';
import { readingPathIds } from './data/reading-paths';

const insights = defineCollection({
  loader: glob({ base: './src/content/insights', pattern: '*.md' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.string(),
    journey: z.enum(readingPathIds),
    project: z.string().refine(slug => portfolioProjects.some(project => project.slug === slug)).optional(),
    takeaway: z.string(),
    date: z.iso.date(),
    order: z.number().int().positive(),
    photo: z.string().refine((key): key is keyof typeof photos => Object.hasOwn(photos, key))
      .refine(key => 'source' in photos[key], 'Ảnh bài viết cần có nguồn Pixabay'),
    pattern: z.enum(['flow', 'orbit', 'grid', 'layers']),
    figure: z.object({
      title: z.string(),
      format: z.enum(['sequence', 'criteria']),
      items: z.array(z.object({ heading: z.string(), text: z.string() })).min(2).max(4),
    }),
    related: z.array(z.string()),
  }),
});

export const collections = { insights };
