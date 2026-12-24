/** Returns `text` reversed by code point, so surrogate pairs stay intact. */
export function reverseText(text) {
  return Array.from(text).reverse().join('');
}
