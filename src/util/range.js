/** Lists the integers from `start` up to but not including `end`. */
export function range(start, end) {
  const numbers = [];
  for (let n = start; n < end; n += 1) {
    numbers.push(n);
  }
  return numbers;
}
