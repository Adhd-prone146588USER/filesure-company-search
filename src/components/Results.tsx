"use client";
import { useState } from "react";
import { year } from "@/lib/format";
import type { Result } from "@/lib/search/index.ts";
import { CompanyNumber, StatusText } from "./facts";

type Props = { results: Result[]; onOpen: (number: string) => void; hrefFor: (number: string) => string };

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
 * it, so the eye goes straight to what differs. Companies are never merged.
 */
export function Results({ results, onOpen, hrefFor }: Props) {
  const [limit, setLimit] = useState(PAGE);
  const groups = groupByName(results);
  return (
    <>
      <div aria-hidden className="register-columns hidden border-b border-edge pb-2 text-sm text-soft lg:grid">
        <span>Company</span><span>State</span><span>Incorporated</span><span>Status</span><span>Company number</span>
      </div>
      <ul data-results>
        {groups.slice(0, limit).map((group) => (
          <Group key={group[0]!.company.number} group={group} onOpen={onOpen} hrefFor={hrefFor} />
        ))}
      </ul>
      {groups.length > limit && (
        <button onClick={() => setLimit(limit + PAGE)} className="mt-6 h-11 w-full rounded-lg border border-edge font-medium hover:bg-tint sm:w-auto sm:px-5">
          Show more companies
        </button>
      )}
    </>
  );
}

function Group({ group, onOpen, hrefFor }: { group: Result[] } & Omit<Props, "results">) {
  const { company, reason, rule, sharedName } = group[0]!;
  const shown = group.length;
  return (
    <li className="register-columns relative border-b border-line py-4 lg:py-3">
      <div className="mb-2 min-w-0 lg:mb-0 lg:py-1.5">
        <h2 className="text-pretty font-semibold leading-snug [overflow-wrap:anywhere]">{company.name}</h2>
        {rule !== "browse" && <p className="mt-0.5 text-sm text-soft">{reason.split(":")[0]}</p>}
        {sharedName > 1 && (
          <p className="mt-0.5 text-sm font-medium text-action">
            {shown === sharedName ? `${sharedName} companies have this name` : `${shown} of ${sharedName} companies with this name`}
          </p>
        )}
      </div>
      <ul className="register-facts content-start max-lg:-mx-3">
        {group.map(({ company: c }) => (
          <li key={c.number} className="lg:col-span-full lg:grid lg:grid-cols-subgrid">
            <a
              href={hrefFor(c.number)}
              data-result
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey) return; // let "open in new tab" work
                e.preventDefault();
                onOpen(c.number);
              }}
              className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-1 rounded-lg px-3 py-2.5 hover:bg-tint focus-visible:bg-tint lg:col-span-full lg:-mx-3 lg:grid-cols-subgrid lg:py-1.5"
            >
              <span><span className="sr-only">{c.name}, </span>{c.state}<span className="text-soft lg:hidden">, {year(c.incorporated)}</span></span>
              <span className="hidden tabular-nums lg:block">{year(c.incorporated)}</span>
              <StatusText status={c.status} />
              <span className="col-span-2 lg:col-span-1"><CompanyNumber number={c.number} /></span>
              {c.formerName && (
                <span className="col-span-full text-sm text-soft">Formerly <span className="text-ink">{c.formerName}</span></span>
              )}
            </a>
          </li>
        ))}
      </ul>
    </li>
  );
}
