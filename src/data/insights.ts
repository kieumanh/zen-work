import { getCollection, type CollectionEntry } from 'astro:content';

import type { Language } from '../i18n/language';

export type InsightEntry = CollectionEntry<'insights'> | CollectionEntry<'insightsEn'>;

export async function getInsights(lang: Language) {
  const articles = lang === 'en' ? await getCollection('insightsEn') : await getCollection('insights');
  return articles.sort((first, second) =>
    second.data.date.localeCompare(first.data.date) || first.data.order - second.data.order
  );
}

export function readingMinutes(entry: InsightEntry) {
  const text = (entry.body ?? '').replace(/<[^>]+>/g, ' ').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
  const words = text.match(/\p{L}[\p{L}\p{M}\p{N}’-]*/gu)?.length ?? 0;
  return Math.max(1, Math.ceil(words / 195));
}
