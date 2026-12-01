import { formatDate, formatTime } from '@/src/lib/clock';
import { formatHijri } from '@/src/lib/hijri';

interface Props {
  now: Date;
  hour24: boolean;
}

export function Clock({ now, hour24 }: Props) {
  const hijri = formatHijri(now);
  return (
    <div>
      <div className="time">{formatTime(now, hour24)}</div>
      <div className="date">{formatDate(now)}</div>
      {/* Keeps its line even without a Hijri date, so nothing below shifts. */}
      <div className="hijri">{hijri ?? '\u00a0'}</div>
    </div>
  );
}
