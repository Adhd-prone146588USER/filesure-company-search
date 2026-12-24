"use client";
import { useId, useState } from "react";
import { year } from "@/lib/format";
import { isFormer, sharedFacts, tellApartBy, type Fact, type Result } from "@/lib/search/index.ts";
import { CompanyNumber, NameText, Spoken, StatusText } from "./facts";

type Props = { results: Result[]; search: string; typedNumber?: string; onOpen: (number: string) => void; hrefFor: (number: string) => string; onShowName: (name: string) => void };

/** Puts neighbours with the same name and the same match reason together. */
export function groupByName(results: Result[]): Result[][] {
  const groups: Result[][] = [];
  for (const r of results) {
    const last = groups.at(-1);
    if (last && last[0]!.company.name === r.company.name && last[0]!.rule === r.rule) last.push(r);
    else groups.push([r]);
  }
  return groups;
}

const PAGE = 40;

/**
 * The register. A shared name is written once, with one row per company beside
 * it. The fact that separates them is stated and stands out; facts they all
 * share step back. Companies are never merged.
 */
export function Results({ results, search, typedNumber, onOpen, hrefFor, onShowName }: Props) {
  // A new search starts from the top again. The list itself is kept, because
  // rebuilding it would drop keyboard focus from the row the person is on.
  const [more, setMore] = useState({ search, limit: PAGE });
  const limit = more.search === search ? more.limit : PAGE;
  const groups = groupByName(results);
  return (
    <>
      <div aria-hidden className="register-columns hidden border-b border-edge pb-2 text-sm text-soft xl:grid">
        <span>Company</span><span>State</span><span>Incorporated</span><span>Status</span><span>Company number</span>
      </div>
      <ul role="list" data-results>
        {groups.slice(0, limit).map((group) => (
          <Group key={group[0]!.company.number} group={group} typedNumber={typedNumber} onOpen={onOpen} hrefFor={hrefFor} onShowName={onShowName} />
        ))}
      </ul>
      {groups.length > limit && (
        <button onClick={() => setMore({ search, limit: limit + PAGE })} className="mt-6 h-11 w-full rounded-lg border border-edge font-medium hover:bg-tint sm:w-auto sm:px-5">
          Show more companies
        </button>
      )}
    </>
  );
}

/** States what differs. It stops short of saying which company is the right one. */
function howToTellApart(facts: Fact[]): string {
  if (!facts.length) return "Same state and year, so only the company number separates them.";
  if (facts.length === 2) return "Compare state and year together.";
  return facts[0] === "state" ? "Each is in a different state." : "Each was incorporated in a different year.";
}

function Group({ group, typedNumber, onOpen, hrefFor, onShowName }: { group: Result[] } & Omit<Props, "results" | "search">) {
  const { company, reason, rule, sharedName, matchedWords } = group[0]!;
  const nameId = useId();
  const shown = group.length;
  const twins = group.map((r) => r.company);
  const deciding = shown > 1 ? tellApartBy(twins) : [];
  const shared = shown > 1 ? sharedFacts(twins) : [];
  const tone = (f: Fact) => (deciding.includes(f) ? "font-semibold" : shared.includes(f) ? "text-soft" : "");
  return (
    <li className="register-columns relative border-b border-line py-4 xl:py-3">
      <div className="mb-2 min-w-0 xl:mb-0 xl:py-1.5">
        <h2 id={nameId} className="text-pretty font-semibold leading-snug [overflow-wrap:anywhere]"><NameText name={company.name} matched={isFormer(rule) ? [] : matchedWords} /></h2>
        {rule !== "browse" && <p className="mt-0.5 text-sm text-soft">{reason.split(":")[0]}</p>}
        {sharedName > 1 && (
          <p className="mt-0.5 text-pretty text-sm">
            {shown === sharedName ? (
              <span className="font-medium text-action">{sharedName} companies have this name.</span>
            ) : (
              // Finding one of several lookalikes is when a mistake is likeliest.
              <button onClick={() => onShowName(company.name)} className="py-1 text-left font-medium text-action underline underline-offset-4">
                Compare all {sharedName} companies with this name
              </button>
            )}{" "}
            {/* Some may be filtered out, so advise only when all of them are here. */}
            {shown > 1 && shown === sharedName && howToTellApart(deciding)}
          </p>
        )}
      </div>
      <ul role="list" aria-labelledby={nameId} className="register-facts content-start max-xl:-mx-3">
        {group.map(({ company: c, matchedWords: hits }) => (
          <li key={c.number} className="xl:col-span-full xl:grid xl:grid-cols-subgrid">
            <a
              href={hrefFor(c.number)}
              data-result
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey) return; // let "open in new tab" work
                e.preventDefault();
                onOpen(c.number);
              }}
              className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-1 rounded-lg px-3 py-2.5 hover:bg-tint focus-visible:bg-tint xl:col-span-full xl:-mx-3 xl:grid-cols-subgrid xl:py-1.5"
            >
              <span><Spoken>{c.name}, state </Spoken><span className={tone("state")}>{c.state}</span><span className="xl:hidden"><span className="text-soft">, </span><Spoken>incorporated </Spoken><span className={tone("year") || "text-soft"}>{year(c.incorporated)}</span></span></span>
              <span className={`hidden tabular-nums xl:block ${tone("year")}`}><Spoken>, incorporated </Spoken>{year(c.incorporated)}</span>
              <span><Spoken>, status </Spoken><StatusText status={c.status} /></span>
              <span className="col-span-2 xl:col-span-1"><Spoken>, company number </Spoken><CompanyNumber number={c.number} typed={typedNumber} /></span>
              {c.formerName && (
                <span className="col-span-full text-sm text-soft"><Spoken>, </Spoken>Formerly <span className="text-ink"><NameText name={c.formerName} matched={isFormer(rule) ? hits : []} /></span></span>
              )}
            </a>
          </li>
        ))}
      </ul>
    </li>
  );
}
