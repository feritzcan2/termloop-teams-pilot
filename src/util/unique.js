/** Returns a new array of the items without repeats, in first-seen order. */
export function unique(list) {
  return [...new Set(list)];
}
