import { getCollection, type CollectionEntry } from 'astro:content';

export async function getInsights() {
  return (await getCollection('insights')).sort((first, second) =>
    second.data.date.localeCompare(first.data.date) || first.data.order - second.data.order
  );
}

export function readingMinutes(entry: CollectionEntry<'insights'>) {
  const text = (entry.body ?? '').replace(/<[^>]+>/g, ' ').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
  const words = text.match(/\p{L}[\p{L}\p{M}\p{N}’-]*/gu)?.length ?? 0;
  return Math.max(1, Math.ceil(words / 195));
}
