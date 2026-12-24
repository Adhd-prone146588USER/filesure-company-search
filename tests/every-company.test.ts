/**
 * Runs the engine against all 600 companies, not just picked examples.
 * The random choices use a fixed seed, so a failure can be reproduced.
 */
import { expect, test } from "vitest";
import { coreWords, toWords } from "../src/lib/search/normalize.ts";
import { companies, find } from "./helpers.ts";

let seed = 20261227;
const random = (n: number) => {
  seed = (seed * 1103515245 + 12345) % 2147483648;
  return Math.floor((seed / 2147483648) * n);
};
const letter = () => "abcdefghijklmnopqrstuvwxyz"[random(26)]!;

function misspell(word: string): string {
  const i = 1 + random(word.length - 2); // people rarely miss the first letter
  switch (random(4)) {
    case 0: return word.slice(0, i) + word.slice(i + 1);
    case 1: return word.slice(0, i) + letter() + word.slice(i);
    case 2: return word.slice(0, i) + letter() + word.slice(i + 1);
    default: return word.slice(0, i) + word[i + 1] + word[i] + word.slice(i + 2);
  }
}
const core = (name: string) => coreWords(toWords(name)).join(" ");
const position = (q: string, number: string) => find(q).results.findIndex((r) => r.company.number === number);

test("every number, current name and former name finds its company", () => {
  for (const c of companies) {
    expect(position(c.number, c.number), c.number).toBe(0);
    expect(find(c.name).results.find((r) => r.company === c)?.rule, c.name).toBe("name-exact");
    if (c.formerName)
      expect(find(c.formerName).results.find((r) => r.company === c)?.rule, c.formerName).toBe("former-exact");
  }
});

test("every company is found with one typo in its first word", () => {
  for (const c of companies) {
    const [brand, ...rest] = core(c.name).split(" ") as [string, ...string[]];
    const q = [misspell(brand), ...rest].join(" ");
    expect(position(q, c.number), `${q} -> ${c.name}`).toBeGreaterThanOrEqual(0);
    const first = find(q).results[0]!.company;
    expect([core(first.name), core(first.formerName ?? "")], q).toContain(core(c.name));
  }
});

test("every company is found with a typo in both words", () => {
  const missed = companies.flatMap((c) => {
    const q = core(c.name).split(" ").map(misspell).join(" ");
    return position(q, c.number) < 0 ? [`${q} -> ${c.name}`] : [];
  });
  expect(missed).toEqual([]);
});

test("every number is found first with one wrong digit in it", () => {
  for (const c of companies) {
    const i = 1 + random(20);
    const wrong = c.number.slice(0, i) + String(random(10)) + c.number.slice(i + 1);
    expect(position(wrong, c.number), `${wrong} -> ${c.number}`).toBe(0);
  }
});

test("a search is fast enough to run on every key press", () => {
  const queries = companies.slice(0, 200).map((c) => misspell(core(c.name)));
  const start = performance.now();
  for (const q of queries) find(q);
  expect((performance.now() - start) / queries.length).toBeLessThan(10);
});
