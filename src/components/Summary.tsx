import type { ReactNode } from "react";
import { companyCount, describeClues, shorten, titleCase } from "@/lib/format";
import { isApproximate, type Clue, type SearchOutcome } from "@/lib/search/index.ts";

/**
 * Says how the search was understood, so nobody has to guess why these
 * companies are here. Adapts to what was typed.
 */
export function Summary({ outcome, typed }: { outcome: SearchOutcome; typed: string }) {
  const { query, results, clues } = outcome;
  const first = results[0];
  if (!first) return companyCount(0);
  const count = <span className="font-semibold">{companyCount(results.length)}</span>;
  const asked = query.kind === "name" ? query.words.join(" ") : typed.trim();
  const quoted = <>“{shorten(clues.length ? asked : typed.trim(), 40)}”</>;
  const where = clues.length ? ` ${describeClues(clues)}` : "";

  let line: ReactNode;
  if (query.kind === "empty") line = <>{count}{where}</>;
  else if (!isApproximate(first.rule)) line = <>{count} <span className="text-soft">for {quoted}{where}</span></>;
  else if (query.kind === "number")
    line = <><span className="font-semibold">No company has that exact number.</span>{" "}
      <span className="text-soft">{results.length === 1 ? "This one is" : `These ${results.length} are`} very close. Compare each character.</span></>;
  else {
    // Name the correction only when every result agrees on it.
    const readings = new Set(results.map((r) => r.matchedWords.join(" ")));
    line = <><span className="font-semibold">Nothing is spelt {quoted}.</span>{" "}
      <span className="text-soft">
        {readings.size === 1 ? `Showing ${companyCount(results.length)} for “${titleCase(first.matchedWords)}”` : `${companyCount(results.length)} with a similar spelling`}{where}.
      </span></>;
  }
  return line;
}

/** What the person should know before picking one. Full width, below the count. */
export function Notes({ outcome }: { outcome: SearchOutcome }) {
  if (!outcome.results.length) return null;
  return <><ClueNote clues={outcome.clues} /><NameHistory {...outcome.nameHistory} /></>;
}

/** A city is our reading, not something the list records, so say so. */
function ClueNote({ clues }: { clues: Clue[] }) {
  const city = clues.find((c) => c.kind === "state" && c.viaCity);
  if (!city) return null;
  return <p className="mb-4 text-sm text-soft">This list records states, not cities, so “{titleCase(city.typed.split(" "))}” was read as {city.value}.</p>;
}

/** An old document may name a company that is now called something else. */
function NameHistory({ now, before, exact }: SearchOutcome["nameHistory"]) {
  if (!before) return null;
  const called = exact ? "called this" : "called this, or nearly this,";
  const used = before === 1 ? "1 used to be" : `${before} used to be`;
  return (
    <p className="mb-5 max-w-2xl border-l-2 border-brand pl-3 text-[0.9375rem]">
      {now
        ? <><span className="font-medium">{now === 1 ? "1 company is" : `${now} companies are`} {called} now, and {used}.</span> An older document could mean any of them.</>
        : <><span className="font-medium">No company is {called} now, but {used}.</span></>}{" "}
      A name change doesn’t change the company number, so match the number on your document. Without one, state and year only narrow it down.
    </p>
  );
}
