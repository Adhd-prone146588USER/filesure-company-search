import { classify, type Query } from "./classify.ts";
import { explain, isApproximate } from "./explain.ts";
import {
  RANKING, fixSpacing, matchName, matchNumber, nameKey, rememberingMatcher, wordsFound,
  type Match, type NameKey, type Rule, type WordMatcher,
} from "./match.ts";
import { coreWords } from "./normalize.ts";
import type { Company, Filters } from "./types.ts";

type Entry = { company: Company; name: NameKey; former: NameKey | null };
export type SearchIndex = { entries: Entry[]; vocabulary: Set<string>; nameCounts: Map<string, number> };

export type Result = {
  company: Company;
  rule: Rule;
  cost: number;
  reason: string;
  /** How many companies in the whole list have this exact current name. */
  sharedName: number;
};
export type SearchOutcome = {
  query: Query;
  results: Result[];
  /** Matches that exist but are removed by the filters. */
  hiddenByFilters: number;
  /** Offered only when nothing matches: companies matching some of the words. */
  closest: { company: Company; found: string[] }[];
};

export function buildIndex(companies: Company[]): SearchIndex {
  const entries = companies.map((company) => ({
    company,
    name: nameKey(company.name),
    former: company.formerName ? nameKey(company.formerName) : null,
  }));
  const nameCounts = new Map<string, number>();
  const vocabulary = new Set<string>();
  for (const { company, name, former } of entries) {
    nameCounts.set(company.name, (nameCounts.get(company.name) ?? 0) + 1);
    for (const w of [...name.words, ...(former?.words ?? [])]) vocabulary.add(w);
  }
  return { entries, vocabulary, nameCounts };
}

const rank = (rule: Rule) => (rule === "browse" ? 0 : RANKING.indexOf(rule));

/** Best rule first, then closest; identical names sit together, active and newest first. */
function compare(a: Result, b: Result): number {
  return (
    rank(a.rule) - rank(b.rule) ||
    a.cost - b.cost ||
    a.company.name.localeCompare(b.company.name) ||
    Number(b.company.status === "Active") - Number(a.company.status === "Active") ||
    b.company.incorporated.localeCompare(a.company.incorporated)
  );
}

/** Applies the query to one company and keeps its best-ranked match. */
function matchEntry(entry: Entry, query: Query, spaced: string[], matcher: WordMatcher): Match | null {
  if (query.kind === "number") return matchNumber(query.text, entry.company.number);
  if (query.kind !== "name") return null;
  const matches: Match[] = [];
  const current = matchName(query.words, spaced, entry.name, matcher);
  if (current) matches.push({ rule: `name-${current.how}`, cost: current.cost });
  const former = entry.former && matchName(query.words, spaced, entry.former, matcher);
  if (former) matches.push({ rule: `former-${former.how}`, cost: former.cost });
  return matches.sort((a, b) => rank(a.rule) - rank(b.rule))[0] ?? null;
}

const passes = (c: Company, f: Filters) =>
  (!f.states?.length || f.states.includes(c.state)) &&
  (!f.statuses?.length || f.statuses.includes(c.status));

export function search(index: SearchIndex, input: string, filters: Filters = {}): SearchOutcome {
  const query = classify(input);
  const filtering = Boolean(filters.states?.length || filters.statuses?.length);
  const spaced = query.kind === "name" ? fixSpacing(query.words, index.vocabulary) : [];

  const matcher = rememberingMatcher();

  let found: Result[] = [];
  for (const entry of index.entries) {
    const match: Match | null =
      query.kind === "empty"
        ? filtering ? { rule: "browse", cost: 0 } : null
        : matchEntry(entry, query, spaced, matcher);
    if (match)
      found.push({
        ...match,
        company: entry.company,
        reason: explain(match.rule, entry.company),
        sharedName: index.nameCounts.get(entry.company.name) ?? 1,
      });
  }
  // Guess at spelling only when nothing matches as typed.
  if (found.some((r) => !isApproximate(r.rule))) found = found.filter((r) => !isApproximate(r.rule));

  const results = found.filter((r) => passes(r.company, filters)).sort(compare);
  const hiddenByFilters = query.kind === "empty" ? 0 : found.length - results.length;
  const closest = query.kind === "name" && !found.length ? findClosest(index, spaced, filters, matcher) : [];
  return { query, results, hiddenByFilters, closest };
}

/** Up to five companies that match at least half of the identifying words. */
function findClosest(index: SearchIndex, words: string[], filters: Filters, matcher: WordMatcher) {
  const needed = Math.max(1, coreWords(words).length / 2);
  return index.entries
    .filter((e) => passes(e.company, filters))
    .map((e) => ({ company: e.company, found: wordsFound(words, e.name, matcher) }))
    .filter((c) => c.found.length >= needed)
    .sort((a, b) => b.found.length - a.found.length || a.company.name.localeCompare(b.company.name))
    .slice(0, 5);
}

export { loadCompanies } from "./load.ts";
export type { Company, Filters, Status } from "./types.ts";
