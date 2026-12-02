import en from './translations/en.json';
import versesJson from './verses.json';

export interface Verse {
  /** Reference key such as "94:5-6". */
  id: string;
  surahName: string;
  ar: string;
  /** True when the card shows a contiguous excerpt of a longer ayah range. */
  excerpt: boolean;
}

export type Language = 'en';

export const verses: readonly Verse[] = versesJson;

const translations: Record<Language, Record<string, string>> = { en };

export const AVAILABLE_LANGUAGES: readonly { id: Language; label: string }[] = [
  { id: 'en', label: 'English (Saheeh International)' },
];

export function verseAt(index: number): Verse {
  const verse = verses[index];
  if (!verse) throw new RangeError(`Noor: no verse at index ${index}`);
  return verse;
}

export function translationOf(verse: Verse, language: Language): string {
  const text = translations[language][verse.id];
  if (text === undefined) {
    throw new Error(`Noor: no ${language} translation for ${verse.id}`);
  }
  return text;
}
