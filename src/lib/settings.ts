export type VerseMode = 'random' | 'daily';

export interface Settings {
  /** Index into BACKGROUNDS. */
  background: number;
  pattern: boolean;
  showArabic: boolean;
  showTranslation: boolean;
  hour24: boolean;
  mode: VerseMode;
  /** Multiplier applied to the verse text size. */
  textSize: number;
}

export const DEFAULT_SETTINGS: Settings = {
  background: 0,
  pattern: true,
  showArabic: true,
  showTranslation: true,
  hour24: false,
  mode: 'random',
  textSize: 1,
};

export const TEXT_SIZE = { min: 0.8, max: 1.4, step: 0.1 } as const;

/**
 * Merge a change into the settings. The verse card must always show
 * something, so hiding the last visible part turns the other one back on.
 */
export function applySettingsPatch(
  current: Settings,
  patch: Partial<Settings>,
): Settings {
  const next = { ...current, ...patch };
  if (!next.showArabic && !next.showTranslation) {
    if (patch.showArabic === false) next.showTranslation = true;
    else next.showArabic = true;
  }
  return next;
}
