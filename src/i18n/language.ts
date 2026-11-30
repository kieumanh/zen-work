export const languages = ['vi', 'en'] as const;
export type Language = typeof languages[number];
export type Translate = (vi: string, en: string) => string;

export function getLanguage(value?: string): Language {
  return value === 'en' ? 'en' : 'vi';
}

export function translate(lang: Language): Translate {
  return lang === 'en' ? (_, en) => en : vi => vi;
}

export function languageOfPath(pathname: string): Language {
  return getLanguage(pathname.split('/')[1]);
}
