import type { Verse } from '@/src/data';

/** "Surah Ash-Sharh 94:5–6" */
export function formatReference(verse: Verse): string {
  return `Surah ${verse.surahName} ${verse.id.replace('-', '–')}`;
}

export function formatForClipboard(verse: Verse, translation: string): string {
  return `${verse.ar}\n“${translation}”\n${formatReference(verse)}`;
}
