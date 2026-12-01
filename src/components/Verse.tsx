import type { Verse as VerseData } from '@/src/data';
import { formatReference } from '@/src/lib/verseText';

interface Props {
  verse: VerseData;
  translation: string;
  showArabic: boolean;
  showTranslation: boolean;
  fading: boolean;
}

export function Verse({
  verse,
  translation,
  showArabic,
  showTranslation,
  fading,
}: Props) {
  return (
    <figure
      className={fading ? 'verse out' : 'verse'}
      aria-live="polite"
      aria-atomic="true"
    >
      <p className="ar" lang="ar" dir="rtl" hidden={!showArabic}>
        {verse.ar}
      </p>
      <blockquote className="en" lang="en" hidden={!showTranslation}>
        “{translation}”
      </blockquote>
      <figcaption className="ref">{formatReference(verse)}</figcaption>
    </figure>
  );
}
