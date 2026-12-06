import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { getPhotos } from './data/media';
import { getProjects } from './data/projects';
import { readingPathIds } from './data/reading-paths';

const photos = getPhotos('vi');
const { portfolioProjects } = getProjects('vi');

const article = z.object({
    title: z.string(),
    description: z.string(),
    category: z.string(),
    journey: z.enum(readingPathIds),
    project: z.string().refine(slug => portfolioProjects.some(project => project.slug === slug)).optional(),
    takeaway: z.string(),
    date: z.iso.date(),
    updated: z.iso.date().optional(),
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
});

const insights = defineCollection({
  loader: glob({ base: './src/content/insights', pattern: '*.md' }),
  schema: article,
});
const insightsEn = defineCollection({
  loader: glob({ base: './src/content/insights/en', pattern: '*.md' }),
  schema: article,
});

export const collections = { insights, insightsEn };
