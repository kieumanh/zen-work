import type { Language } from './language';

const names = {
  home: ['', ''],
  sectors: ['linh-vuc', 'industries'],
  tools: ['cong-cu', 'tools'],
  search: ['tim-kiem', 'search'],
  faq: ['cau-hoi', 'faq'],
  templates: ['tai-lieu-mau', 'templates'],
  solutions: ['giai-phap', 'solutions'],
  clarity: ['tu-danh-gia', 'business-clarity'],
  fit: ['muc-do-phu-hop', 'project-fit'],
  simulator: ['mo-phong-giai-phap', 'solution-simulator'],
  decisions: ['insights/quyet-dinh', 'journal/decisions'],
  about: ['ve-zenwork', 'about'],
  capabilities: ['nang-luc', 'approach'],
  services: ['dich-vu', 'services'],
  method: ['phuong-phap', 'method'],
  projects: ['du-an', 'projects'],
  partnership: ['dong-hanh', 'working-together'],
  scopeExample: ['pham-vi-hop-tac-mau', 'example-scope'],
  insights: ['insights', 'journal'],
  contact: ['lien-he', 'contact'],
  privacy: ['quyen-rieng-tu', 'privacy'],
  versions: ['phien-ban', 'versions'],
  brand: ['nhan-dien-thuong-hieu', 'brand'],
} as const;

type Paths = Record<keyof typeof names, string>;

function makePaths(lang: Language): Paths {
  return Object.fromEntries(Object.entries(names).map(([name, slugs]) => {
    const slug = slugs[lang === 'vi' ? 0 : 1];
    return [name, slug ? '/' + lang + '/' + slug + '/' : '/' + lang + '/'];
  })) as Paths;
}

const pathsByLanguage = { vi: makePaths('vi'), en: makePaths('en') };
export const getPaths = (lang: Language) => pathsByLanguage[lang];
export const ecosystemLink = (lang: Language) => getPaths(lang).about + '#he-sinh-thai';
export const contactForm = (lang: Language) => getPaths(lang).contact + '#contact-form-section';
export function serviceContact(lang: Language, id: string, context?: { example?: 'giao-ca'; offer?: string }) {
  const params = new URLSearchParams({ 'dich-vu': id });
  if (context?.example) params.set('tinh-huong', context.example);
  if (context?.offer) params.set('goi', context.offer);
  return getPaths(lang).contact + '?' + params + '#contact-form-section';
}

const guide = {
  vi: getPaths('vi').projects + 'huong-thien-nature/cam-nang-living-zen/',
  en: getPaths('en').projects + 'huong-thien-nature/living-zen-guide/',
};
export const guidePath = (lang: Language) => guide[lang];

export function localPath(path: string, lang: Language): string {
  const from = path.startsWith('/en/') ? 'en' : path.startsWith('/vi/') ? 'vi' : undefined;
  if (!from) return getPaths(lang).home;
  if (from === lang) return path;

  if (path.startsWith(guide[from])) return guide[lang] + path.slice(guide[from].length);
  const routes = getPaths(from);
  const keys = (Object.keys(routes) as (keyof Paths)[]).sort((first, second) => routes[second].length - routes[first].length);
  for (const key of keys) {
    if (key !== 'home' && path.startsWith(routes[key])) {
      return getPaths(lang)[key] + path.slice(routes[key].length);
    }
  }
  return getPaths(lang).home;
}

export const guideHref = (lang: Language, id: string, sector = false) =>
  getPaths(lang)[sector ? 'sectors' : 'solutions'] + id + '/';
