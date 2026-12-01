import { useEffect, useState } from 'react';

const minuteOf = (date: Date) => Math.floor(date.getTime() / 60_000);

/** The current time, re-rendering only when the displayed minute changes. */
export function useClock(): Date {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => {
      const latest = new Date();
      setNow((previous) =>
        minuteOf(latest) === minuteOf(previous) ? previous : latest,
      );
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  return now;
}
