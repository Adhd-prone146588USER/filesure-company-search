"use client";
import { Check, Copy } from "lucide-react";
import { useState, type ReactNode } from "react";
import { fullRupees, longDate, shortRupees, year } from "@/lib/format";
import { companiesNamed, formerlyNamed, type Company, type SearchIndex } from "@/lib/search/index.ts";
import { CompanyNumber, Spoken, StatusText } from "./facts";

type Props = { company: Company; index: SearchIndex; onOpen: (number: string) => void };

export function Details({ company: c, index, onOpen }: Props) {
  const twins = companiesNamed(index, c.name).filter((x) => x.number !== c.number);
  const nowUsing = c.formerName ? companiesNamed(index, c.formerName) : [];
  const usedToHave = formerlyNamed(index, c.name).filter((x) => x.number !== c.number);
  return (
    <>
      <h2 className="text-pretty text-2xl font-semibold leading-tight tracking-tight [overflow-wrap:anywhere]">{c.name}</h2>
      <p className="mt-2"><StatusText status={c.status} /></p>

      <dl className="mt-6 divide-y divide-line border-y border-line">
        <Fact term="Company number" wide><CompanyNumber number={c.number} /></Fact>
        <Fact term="State">{c.state}</Fact>
        <Fact term="Incorporated">{longDate(c.incorporated)}</Fact>
        <Fact term="Paid-up capital">
          {shortRupees(c.paidUpCapital)} <span className="block text-sm text-soft">{fullRupees(c.paidUpCapital)}</span>
        </Fact>
        <Fact term="Former name">{c.formerName ?? <span className="text-soft">None on record</span>}</Fact>
      </dl>
      <CopyButtons company={c} />

      <Others title={`${twins.length === 1 ? "Another company has" : `${twins.length} other companies have`} this name`} companies={twins} onOpen={onOpen} />
      <Others title={`${usedToHave.length === 1 ? "Another company" : `${usedToHave.length} other companies`} used to have this name`} companies={usedToHave} showNames onOpen={onOpen} />
      <Others title="Using its former name today" companies={nowUsing} onOpen={onOpen} />
      <NumberGuide number={c.number} />
    </>
  );
}

/** `wide` puts the value on its own line on phones; a company number needs the room. */
function Fact({ term, wide, children }: { term: string; wide?: boolean; children: ReactNode }) {
  return (
    <div className={`grid gap-x-3 gap-y-1 py-3 ${wide ? "sm:grid-cols-[8.5rem_1fr]" : "grid-cols-[8.5rem_1fr]"}`}>
      <dt className="text-soft">{term}</dt>
      <dd className="min-w-0 [overflow-wrap:anywhere]">{children}</dd>
    </div>
  );
}

/** The identity in a form that can go straight into an email or a note. */
export const asText = (c: Company) =>
  [
    c.name,
    c.formerName && `Formerly: ${c.formerName}`,
    `Company number: ${c.number}`,
    `State: ${c.state}`,
    `Incorporated: ${longDate(c.incorporated)}`,
    `Status: ${c.status}`,
  ].filter(Boolean).join("\n");

function CopyButtons({ company }: { company: Company }) {
  const [done, setDone] = useState<string | null>(null);
  async function copy(what: string, text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setDone(what);
    } catch {
      setDone("failed");
    }
    setTimeout(() => setDone(null), 2500);
  }
  const button = (what: string, label: string, text: string) => (
    <button onClick={() => copy(what, text)} className="flex h-11 grow items-center justify-center gap-2 rounded-lg border border-edge px-3 text-[0.9375rem] font-medium hover:bg-tint">
      {done === what ? <Check size={16} aria-hidden /> : <Copy size={16} aria-hidden />}{done === what ? "Copied" : label}
    </button>
  );
  return (
    <div className="mt-4">
      <div className="flex gap-2">
        {button("number", "Copy number", company.number)}
        {button("details", "Copy details", asText(company))}
      </div>
      <p role="status" className={done === "failed" ? "mt-2 text-sm" : "sr-only"}>
        {done === "failed" ? "Couldn’t copy. Select the text instead." : done && "Copied"}
      </p>
    </div>
  );
}

function Others({ title, companies, showNames, onOpen }: { title: string; companies: Company[]; showNames?: boolean; onOpen: Props["onOpen"] }) {
  if (!companies.length) return null;
  return (
    <section className="mt-7">
      <h3 className="font-semibold">{title}</h3>
      <ul role="list" className="mt-1">
        {companies.map((c) => (
          <li key={c.number}>
            <button onClick={() => onOpen(c.number)}
              className="-mx-2 flex min-h-11 w-[calc(100%+1rem)] items-center justify-between gap-3 rounded-lg px-2 py-1.5 text-left hover:bg-tint">
              <span>
                {showNames ? <span className="block font-medium">{c.name}</span> : <Spoken>{c.name}, </Spoken>}
                <Spoken>{showNames && ", "}state </Spoken>{c.state}, <Spoken>incorporated </Spoken>{year(c.incorporated)}
              </span>
              <span><Spoken>, status </Spoken><StatusText status={c.status} /></span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** The parts of a company number, which most people have never had explained. */
function NumberGuide({ number }: { number: string }) {
  const parts = [
    [number[0], "Unlisted company"],
    [number.slice(1, 6), "Industry code"],
    [number.slice(6, 8), "State of registration"],
    [number.slice(8, 12), "Year of incorporation"],
    [number.slice(12, 15), number.slice(12, 15) === "PTC" ? "Private company" : "Public company"],
    [number.slice(15), "Registration number"],
  ];
  return (
    <details className="mt-7">
      <summary className="flex min-h-11 cursor-pointer items-center font-medium text-action underline-offset-4 hover:underline">How to read this number</summary>
      <dl className="mt-1 space-y-1.5">
        {parts.map(([part, meaning]) => (
          <div key={meaning} className="grid grid-cols-[5rem_1fr] gap-3">
            <dt className="font-medium tabular-nums">{part}</dt><dd className="text-soft">{meaning}</dd>
          </div>
        ))}
      </dl>
    </details>
  );
}
