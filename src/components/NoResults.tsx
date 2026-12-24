"use client";
import type { ReactNode } from "react";
import { companyCount, shorten } from "@/lib/format";
import type { SearchOutcome } from "@/lib/search/index.ts";

type Props = { outcome: SearchOutcome; input: string; states: string[]; onSearch: (q: string, states?: string[]) => void; onClearFilters: () => void };

/** Says what went wrong, then gives something to do about it. */
export function NoResults({ outcome, input, states, onSearch, onClearFilters }: Props) {
  const { query, hiddenByFilters, closest } = outcome;
  const quoted = <q className="[overflow-wrap:anywhere]">{shorten(input.trim())}</q>;

  if (hiddenByFilters)
    return (
      <Message title="Your filters are hiding the matches">
        <p>{companyCount(hiddenByFilters)} matched {quoted}, but not with these filters.</p>
        <Action onClick={onClearFilters}>Clear filters</Action>
      </Message>
    );
  if (query.kind === "empty")
    return (
      <Message title="No company fits these filters">
        <Action onClick={onClearFilters}>Clear filters</Action>
      </Message>
    );
  if (query.kind === "unusable")
    return <Message title="Type letters or numbers to search"><p>Use English letters for names, such as Devgiri, or digits for a company number.</p></Message>;
  if (query.kind === "too-long")
    return (
      <Message title="That’s too long to be a company name">
        <p>You entered {query.length.toLocaleString("en-IN")} characters. Keep just the company’s name, or paste its 21-character company number.</p>
        <Action onClick={() => onSearch("")}>Clear search</Action>
      </Message>
    );
  if (query.kind === "number")
    return (
      <Message title="No company has that number">
        <p>Nothing matches {quoted}, even allowing for a few wrong characters. Check it against your document, or try only the last six digits.</p>
        <Action onClick={() => onSearch("")}>Clear search</Action>
      </Message>
    );

  const partial = closest[0]?.found.join(" ");
  // "devgiri chemicals tamil nadu": the state belongs in the filter, not the name.
  const place = states.find((s) => input.toLowerCase().includes(s.toLowerCase()));
  if (partial && place)
    return (
      <Message title={<>No company is named {quoted}</>}>
        <p>{place} is a state, so it isn’t part of the name. Use it as a filter instead.</p>
        <Action onClick={() => onSearch(partial, [place])}>Search “{partial}” in {place}</Action>
      </Message>
    );
  return (
    <Message title={<>No company matches {quoted}</>}>
      {partial ? (
        <>
          <p>We found companies for part of it. The rest may be a place or a word that isn’t in the registered name.</p>
          <Action onClick={() => onSearch(partial)}>Search for “{partial}”</Action>
        </>
      ) : (
        <>
          <p>We checked current and former names, and allowed for spelling mistakes. You could try:</p>
          <ul className="list-disc space-y-1 pl-5">
            <li>only the first word of the name</li>
            <li>an older name the company may have used</li>
            <li>the last six digits of its company number</li>
          </ul>
          <Action onClick={() => onSearch("")}>Clear search</Action>
        </>
      )}
    </Message>
  );
}

function Message({ title, children }: { title: ReactNode; children?: ReactNode }) {
  return (
    <div className="max-w-xl py-6">
      <h2 className="text-pretty text-xl font-semibold tracking-tight">{title}</h2>
      <div className="mt-2 space-y-3 text-soft">{children}</div>
    </div>
  );
}
function Action({ onClick, children }: { onClick: () => void; children: ReactNode }) {
  return <button onClick={onClick} className="mt-2 min-h-11 rounded-lg bg-action px-4 py-2 font-medium text-on-action hover:opacity-90">{children}</button>;
}
