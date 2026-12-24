import { expect, test } from "vitest";
import { loadCompanies } from "../src/lib/search/index.ts";
import { toWords } from "../src/lib/search/normalize.ts";
import { companies, csv } from "./helpers.ts";

const distinct = (xs: unknown[]) => new Set(xs).size;

test("the dataset matches the audit", () => {
  expect(companies).toHaveLength(600);
  expect(distinct(companies.map((c) => c.number))).toBe(600);
  expect(distinct(companies.map((c) => c.name))).toBe(424);
  expect(distinct(companies.map((c) => c.state))).toBe(10);
  const count = (s: string) => companies.filter((c) => c.status === s).length;
  expect([count("Active"), count("Amalgamated"), count("Strike Off"), count("Under Liquidation")])
    .toEqual([339, 91, 85, 85]);
});

test("former names that are also current names: 29 as written, 49 once Pvt Ltd is expanded", () => {
  const former = companies.flatMap((c) => c.formerName ?? []);
  expect([former.length, distinct(former)]).toEqual([90, 86]);

  const asWritten = new Set(companies.map((c) => c.name));
  const rows = former.filter((n) => asWritten.has(n));
  expect([rows.length, distinct(rows)]).toEqual([30, 29]);

  const key = (n: string) => toWords(n).join(" ");
  const expanded = new Set(companies.map((c) => key(c.name)));
  const expandedRows = former.map(key).filter((n) => expanded.has(n));
  expect([expandedRows.length, distinct(expandedRows)]).toEqual([53, 49]);
});

test("name, state and status leave 8 look-alike pairs; adding the year separates them all", () => {
  const groups = (key: (c: (typeof companies)[number]) => string) => {
    const m = new Map<string, number>();
    for (const c of companies) m.set(key(c), (m.get(key(c)) ?? 0) + 1);
    return [...m.values()].filter((n) => n > 1);
  };
  expect(groups((c) => `${c.name}|${c.state}|${c.status}`)).toEqual(Array(8).fill(2));
  expect(groups((c) => `${c.name}|${c.state}|${c.status}|${c.incorporated.slice(0, 4)}`)).toEqual([]);
});

test("bad rows stop the load instead of vanishing", () => {
  const [header, row] = csv.split("\n") as [string, string];
  expect(() => loadCompanies(`${header}\n${row}\n${row}`)).toThrow(/line 3: duplicate/);
  expect(() => loadCompanies(`${header}\n${row.replace("Strike Off", "Closed")}`)).toThrow(/unknown status/);
  expect(() => loadCompanies("a,b\n1,2")).toThrow(/header/);
});
