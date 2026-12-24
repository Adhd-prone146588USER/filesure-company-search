import { classify, type Query } from "./classify.ts";
import { fitsClues, readClues, type Clue } from "./clues.ts";
import { explain, isApproximate, isFormer } from "./explain.ts";
import {
  RANKING, fixSpacing, matchedWords, matchName, matchNumber, nameKey, rememberingMatcher, wordsFound,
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
  /** For partial and misspelt matches: which words of the name matched. */
  matchedWords: string[];
};
export type SearchOutcome = {
  query: Query;
  results: Result[];
  /** Matches that exist but are removed by the filters. */
  hiddenByFilters: number;
  /** How many matches each filter option would give, for the numbers beside it. */
  facets: { states: Record<string, number>; statuses: Record<string, number> };
  /** Words read as a state, year or status instead of as part of the name. */
  clues: Clue[];
  /** Companies with the right name that don't fit the clues. */
  hiddenByClues: number;
  /** How many companies have the searched name now, and how many used to. */
  nameHistory: { now: number; before: number; exact: boolean };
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

function countBy(found: Result[], key: (c: Company) => string, filters: Filters) {
  const counts: Record<string, number> = {};
  for (const { company } of found)
    if (passes(company, filters)) counts[key(company)] = (counts[key(company)] ?? 0) + 1;
  return counts;
}

/** Every company currently registered under this name, treating "Pvt Ltd" as "Private Limited". */
export function companiesNamed(index: SearchIndex, name: string): Company[] {
  const { full } = nameKey(name);
  return index.entries.filter((e) => e.name.full === full).map((e) => e.company)
    .sort((a, b) => b.incorporated.localeCompare(a.incorporated));
}

/** Runs one reading of the query over every company. */
function findAll(index: SearchIndex, query: Query, spaced: string[], matcher: WordMatcher): Result[] {
  const found: Result[] = [];
  for (const entry of index.entries) {
    const match: Match | null =
      query.kind === "empty" ? { rule: "browse", cost: 0 } : matchEntry(entry, query, spaced, matcher);
    if (!match) continue;
    const partial = match.rule.endsWith("-part") || match.rule.endsWith("-typo");
    const field = isFormer(match.rule) ? entry.former! : entry.name;
    found.push({
      ...match,
      company: entry.company,
      reason: explain(match.rule, entry.company),
      sharedName: index.nameCounts.get(entry.company.name) ?? 1,
      matchedWords: partial && query.kind === "name" ? matchedWords(spaced, field, matcher) : [],
    });
  }
  // Guess at spelling only when nothing matches as typed.
  return found.some((r) => !isApproximate(r.rule)) ? found.filter((r) => !isApproximate(r.rule)) : found;
}

/** Companies that used to have this name and are now called something else. */
export function formerlyNamed(index: SearchIndex, name: string): Company[] {
  const { full } = nameKey(name);
  return index.entries.filter((e) => e.former?.full === full).map((e) => e.company);
}

export function search(index: SearchIndex, input: string, filters: Filters = {}): SearchOutcome {
  let query = classify(input);
  const matcher = rememberingMatcher();
  const respace = (q: Query) => (q.kind === "name" ? fixSpacing(q.words, index.vocabulary) : []);
  let spaced = respace(query);
  let found = findAll(index, query, spaced, matcher);
  let clues: Clue[] = [];
  let hiddenByClues = 0;

  // If the words don't all fit a name, see whether some describe the company.
  if (query.kind === "name" && !found.some((r) => !isApproximate(r.rule))) {
    const read = readClues(query.words);
    if (read.clues.length) {
      const nameOnly: Query = read.name.length ? { kind: "name", words: read.name } : { kind: "empty" };
      const spacedName = respace(nameOnly);
      const named = findAll(index, nameOnly, spacedName, matcher);
      if (named.length) {
        clues = read.clues;
        query = nameOnly;
        spaced = spacedName;
        found = named.filter((r) => fitsClues(r.company, clues));
        hiddenByClues = nameOnly.kind === "empty" ? 0 : named.length - found.length;
      }
    }
  }

  // An option's number ignores its own group, so "Kerala 7" means "you'd see 7".
  const facets = {
    states: countBy(found, (c) => c.state, { statuses: filters.statuses }),
    statuses: countBy(found, (c) => c.status, { states: filters.states }),
  };
  const filtering = Boolean(filters.states?.length || filters.statuses?.length || clues.length);
  if (query.kind === "empty" && !filtering) found = [];
  const results = found.filter((r) => passes(r.company, filters)).sort(compare);
  const hiddenByFilters = query.kind === "empty" ? 0 : found.length - results.length;
  const nothing = query.kind === "name" && !found.length && !clues.length;
  const holds = (...rules: Rule[]) => found.filter((r) => rules.includes(r.rule)).length;
  const exact = holds("name-exact", "former-exact") > 0;
  return {
    query, results, hiddenByFilters, facets, clues, hiddenByClues,
    nameHistory: exact
      ? { now: holds("name-exact"), before: holds("former-exact"), exact }
      : { now: holds("name-same"), before: holds("former-same"), exact },
    closest: nothing ? findClosest(index, spaced, filters, matcher) : [],
  };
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
export { STATUSES, type Company, type Filters, type Status } from "./types.ts";
export { isApproximate, isFormer } from "./explain.ts";
export type { Clue } from "./clues.ts";
export { sharedFacts, tellApartBy, type Fact } from "./identity.ts";
