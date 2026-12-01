/**
 * A random index in [0, count) that differs from `current`
 * (unless there is only one item to choose from).
 */
export function pickRandomIndex(
  count: number,
  current: number,
  random: () => number = Math.random,
): number {
  if (count <= 0) throw new RangeError('Noor: cannot pick from an empty list');
  if (count === 1) return 0;
  const hasCurrent = Number.isInteger(current) && current >= 0 && current < count;
  if (!hasCurrent) return Math.floor(random() * count);
  // Choose among the other count - 1 items, then step over the current one.
  const index = Math.floor(random() * (count - 1));
  return index >= current ? index + 1 : index;
}

/** The same index for everyone all day, moving on by one each local calendar day. */
export function dailyIndex(count: number, date: Date): number {
  if (count <= 0) throw new RangeError('Noor: cannot pick from an empty list');
  const dayNumber = Math.floor(
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86_400_000,
  );
  return ((dayNumber % count) + count) % count;
}
