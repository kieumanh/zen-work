export function normalizeSearch(value: string): string {
  return value.normalize('NFD').replace(/\p{M}/gu, '').toLocaleLowerCase('vi-VN').replace(/đ/g, 'd')
    .replace(/[^a-z0-9]+/g, ' ').trim();
}

export type SearchEntry = { title: string; summary: string; href: string; kind: string; keywords?: string };

export function findMatches(entries: readonly SearchEntry[], query: string) {
  const text = normalizeSearch(query);
  if (!text) return [];
  const words = [...new Set(text.split(' '))];
  return entries.map(entry => {
    const title = normalizeSearch(entry.title);
    const haystack = normalizeSearch(entry.title + ' ' + entry.summary + ' ' + (entry.keywords ?? ''));
    const score = words.every(word => haystack.includes(word))
      ? (title.includes(text) ? 8 : 0) + words.reduce((total, word) => total + (title.includes(word) ? 2 : 0), 1)
      : 0;
    return { entry, score };
  }).filter(hit => hit.score > 0).sort((a, b) => b.score - a.score).map(hit => hit.entry);
}
