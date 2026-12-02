import type { Verse } from '@/src/data';

/** "Surah Ash-Sharh 94:5–6" or "... (excerpt)" when truncated. */
export function formatReference(verse: Verse): string {
  const ref = `Surah ${verse.surahName} ${verse.id.replace('-', '–')}`;
  return verse.excerpt ? `${ref} (excerpt)` : ref;
}

export function formatForClipboard(verse: Verse, translation: string): string {
  return `${verse.ar}\n“${translation}”\n${formatReference(verse)}`;
}
