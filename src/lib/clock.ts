export function formatTime(date: Date, hour24: boolean): string {
  return date.toLocaleTimeString([], {
    hour: hour24 ? '2-digit' : 'numeric',
    minute: '2-digit',
    hour12: !hour24,
  });
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString([], {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });
}
