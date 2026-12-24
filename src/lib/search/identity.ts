import type { Company } from "./types.ts";

/**
 * Facts that can tell apart companies with the same name.
 *
 * State comes first because people usually have it: it is in the registered
 * address on a company's paperwork. Status is left out on purpose. It changes
 * over time, so it can't confirm which company a document means, and it would
 * decide only 1 of the 132 shared names here.
 */
export type Fact = "state" | "year";
const value: Record<Fact, (c: Company) => string> = {
  state: (c) => c.state,
  year: (c) => c.incorporated.slice(0, 4),
};
const CHOICES: Fact[][] = [["state"], ["year"], ["state", "year"]];

/**
 * The fewest facts that give every company in the group a different answer.
 * An empty list means only the company number can separate them.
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
