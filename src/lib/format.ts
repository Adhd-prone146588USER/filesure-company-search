import type { Clue } from "./search/index.ts";

const trim = (n: number) => String(Math.round(n * 100) / 100);

/** 24000000 -> "₹2.4 crore", 200000 -> "₹2 lakh" */
export function shortRupees(rupees: number): string {
  if (rupees >= 1e7) return `₹${trim(rupees / 1e7)} crore`;
  if (rupees >= 1e5) return `₹${trim(rupees / 1e5)} lakh`;
  return fullRupees(rupees);
}
export const fullRupees = (rupees: number) => `₹${rupees.toLocaleString("en-IN")}`;

const MONTHS = ["January", "February", "March", "April", "May", "June", "July",
  "August", "September", "October", "November", "December"];
/** "2007-07-28" -> "28 July 2007", without letting time zones move the day. */
export function longDate(iso: string): string {
  const [year, month, day] = iso.split("-").map(Number) as [number, number, number];
  return `${day} ${MONTHS[month - 1]} ${year}`;
}
export const year = (iso: string) => iso.slice(0, 4);
export const companyCount = (n: number) => `${n.toLocaleString("en-IN")} ${n === 1 ? "company" : "companies"}`;
export const shorten = (text: string, max = 48) => (text.length > max ? `${text.slice(0, max).trimEnd()}…` : text);

/** "in Tamil Nadu, incorporated in 2007, with status Active" */
export function describeClues(clues: Clue[]): string {
  const all = (kind: Clue["kind"]) => [...new Set(clues.filter((c) => c.kind === kind).map((c) => c.value))].join(" or ");
  return [
    all("state") && `in ${all("state")}`,
    all("year") && `incorporated in ${all("year")}`,
    all("status") && `with status ${all("status")}`,
  ].filter(Boolean).join(", ");
}
export const titleCase = (words: string[]) => words.map((w) => w[0]!.toUpperCase() + w.slice(1)).join(" ");
