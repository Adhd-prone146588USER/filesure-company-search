import type { Company } from "./types.ts";

export type Fact = "state" | "year" | "status";
const value: Record<Fact, (c: Company) => string> = {
  state: (c) => c.state,
  year: (c) => c.incorporated.slice(0, 4),
  status: (c) => c.status,
};

/** Fewest facts first; among equals, the ones a person is likeliest to know. */
const CHOICES: Fact[][] = [
  ["state"], ["year"], ["status"],
  ["state", "year"], ["state", "status"], ["year", "status"],
  ["state", "year", "status"],
];

/**
 * The smallest set of facts that gives every company in the group a different
 * answer. An empty list means only the company number can separate them.
 */
export function tellApartBy(companies: Company[]): Fact[] {
  return CHOICES.find((facts) => {
    const answers = companies.map((c) => facts.map((f) => value[f](c)).join("|"));
    return new Set(answers).size === companies.length;
  }) ?? [];
}

/** Facts that are the same for the whole group, so not worth comparing. */
export const sharedFacts = (companies: Company[]): Fact[] =>
  (Object.keys(value) as Fact[]).filter((f) => new Set(companies.map(value[f])).size === 1);
