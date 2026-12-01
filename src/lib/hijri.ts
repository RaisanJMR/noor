let formatter: Intl.DateTimeFormat | null | undefined;

function getFormatter(): Intl.DateTimeFormat | null {
  if (formatter !== undefined) return formatter;
  try {
    const candidate = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
    // Engines without this calendar fall back to Gregorian without throwing,
    // which would show a Gregorian date in the Hijri line.
    const calendar = candidate.resolvedOptions().calendar;
    formatter = calendar.startsWith('islamic') ? candidate : null;
  } catch {
    formatter = null;
  }
  return formatter;
}

/** Hijri (Umm al-Qura) date, or null when the browser cannot produce one. */
export function formatHijri(date: Date): string | null {
  try {
    return getFormatter()?.format(date) ?? null;
  } catch {
    return null;
  }
}
