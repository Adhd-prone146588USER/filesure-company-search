import type { Rule } from "./match.ts";
import type { Company } from "./types.ts";

/** One label per rule, so an explanation can't disagree with the ranking. */
export const LABELS: Record<Rule, string> = {
  "number-exact": "Exact company number",
  "name-exact": "Exact registered name",
  "former-exact": "Exact former name",
  "name-same": "Same main name",
  "former-same": "Same main name as former name",
  "number-part": "Part of company number",
  "name-part": "Part of registered name",
  "former-part": "Part of former name",
  "name-typo": "Similar spelling",
  "former-typo": "Former name, similar spelling",
  "number-typo": "Similar company number",
  browse: "Matches your filters",
};

export const isFormer = (rule: Rule) => rule.startsWith("former-");
export const isApproximate = (rule: Rule) => rule.endsWith("-typo");

export function explain(rule: Rule, company: Company): string {
  return isFormer(rule) ? `${LABELS[rule]}: ${company.formerName}` : LABELS[rule];
}
