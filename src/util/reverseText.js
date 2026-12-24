/** Returns `text` reversed by Unicode code point. */
export function reverseText(text) {
  return Array.from(text).reverse().join('');
}
