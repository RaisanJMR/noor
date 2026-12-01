import { useCallback, useEffect, useRef, useState } from 'react';
import { verseAt, verses } from '@/src/data';
import { prefersReducedMotion } from '@/src/lib/motion';
import type { VerseMode } from '@/src/lib/settings';
import { dailyIndex, pickRandomIndex } from '@/src/lib/versePicker';

/** Slightly shorter than the CSS fade so the swap happens while the verse is transparent. */
const FADE_MS = 320;

function initialIndex(mode: VerseMode): number {
  return mode === 'daily'
    ? dailyIndex(verses.length, new Date())
    : pickRandomIndex(verses.length, -1);
}

/**
 * The verse on screen. `mode` only decides the first verse of the tab;
 * `next` always moves to a different, random verse.
 */
export function useVerse(mode: VerseMode) {
  const [index, setIndex] = useState(() => initialIndex(mode));
  const [fading, setFading] = useState(false);
  const indexRef = useRef(index);
  const timer = useRef<number | undefined>(undefined);

  const next = useCallback(() => {
    window.clearTimeout(timer.current);
    const swap = () => {
      indexRef.current = pickRandomIndex(verses.length, indexRef.current);
      setIndex(indexRef.current);
      setFading(false);
    };
    if (prefersReducedMotion()) {
      swap();
      return;
    }
    setFading(true);
    timer.current = window.setTimeout(swap, FADE_MS);
  }, []);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  return { verse: verseAt(index), fading, next };
}
