/**
 * Edit distance: how many single-letter fixes turn `a` into `b`. A fix is an
 * insertion, a deletion, a replacement, or a swap of two neighbouring letters.
 * Returns Infinity as soon as the answer must exceed `max`, which keeps it fast.
 */
export function editDistance(a: string, b: string, max: number): number {
  if (Math.abs(a.length - b.length) > max) return Infinity;
  let twoAgo: number[] = [];
  let previous = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    for (let j = 1; j <= b.length; j++) {
      const same = a[i - 1] === b[j - 1];
      let best = Math.min(previous[j]! + 1, row[j - 1]! + 1, previous[j - 1]! + (same ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1])
        best = Math.min(best, twoAgo[j - 2]! + 1);
      row.push(best);
    }
    if (Math.min(...row) > max) return Infinity;
    twoAgo = previous;
    previous = row;
  }
  const result = previous[b.length]!;
  return result <= max ? result : Infinity;
}

/**
 * Short words get less slack, because one wrong letter changes them more.
 * Three letters still get one, or "ago" would never find "Agro".
 */
export const allowedTypos = (word: string) => (word.length < 3 ? 0 : word.length < 6 ? 1 : 2);
