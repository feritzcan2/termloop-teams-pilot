// The ellipsis counts towards max, so the result is never longer than max.
export function truncate(text, max) {
  if (text.length <= max) return text;
  if (max < 1) return '';
  return `${text.slice(0, max - 1)}…`;
}
