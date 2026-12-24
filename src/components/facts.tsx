import type { ReactNode } from "react";
import type { Status } from "@/lib/search/index.ts";

const COLOURS: Record<Status, string> = {
  Active: "text-active",
  Amalgamated: "text-amalgamated",
  "Strike Off": "text-strike-off",
  "Under Liquidation": "text-liquidation",
};

/** Always words as well as colour; a hollow dot means no longer active. */
export function StatusText({ status }: { status: Status }) {
  return (
    <span className={`inline-flex items-center gap-2 whitespace-nowrap font-medium ${COLOURS[status]}`}>
      <span aria-hidden className={`size-2 rounded-full border-2 border-current ${status === "Active" ? "bg-current" : ""}`} />
      {status}
    </span>
  );
}

/** Names a value for screen readers, where sighted people have a column heading. */
export const Spoken = ({ children }: { children: ReactNode }) => <span className="sr-only">{children}</span>;

/** Which characters of `number` differ from what was typed, if they line up. */
function differing(number: string, typed?: string): Set<number> {
  if (typed?.length !== number.length || typed === number) return new Set();
  return new Set([...number].flatMap((c, i) => (c === typed[i] ? [] : [i])));
}

/**
 * U52469 TN 2007 PTC 116303: the state, year and serial are what people compare.
 * When a number was mistyped, the characters that differ are marked.
 */
export function CompanyNumber({ number, typed }: { number: string; typed?: string }) {
  const wrong = differing(number, typed);
  const part = (from: number, to: number) =>
    wrong.size === 0
      ? number.slice(from, to)
      : [...number.slice(from, to)].map((c, i) => (wrong.has(from + i) ? <mark key={i} className="hit">{c}</mark> : c));
  return (
    <span className="whitespace-nowrap tabular-nums text-soft">
      {part(0, 6)}<span className="font-medium text-ink">{part(6, 12)}</span>
      {part(12, 15)}<span className="font-medium text-ink">{part(15, 21)}</span>
      {wrong.size > 0 && <Spoken>, differs from what you typed at {wrong.size === 1 ? "character" : "characters"} {[...wrong].map((i) => i + 1).join(" and ")}</Spoken>}
    </span>
  );
}

/** Marks the words of a name that the search matched. */
export function NameText({ name, matched }: { name: string; matched: string[] }) {
  if (!matched.length) return name;
  return name.split(/([A-Za-z0-9]+)/).map((piece, i) =>
    matched.includes(piece.toLowerCase()) ? <mark key={i} className="hit">{piece}</mark> : piece);
}
