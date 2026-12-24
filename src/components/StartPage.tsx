"use client";
/** Each example teaches one thing the search can do, and runs it. */
const EXAMPLES = [
  { try: "zefirus helthcare", shows: "A misspelt name" },
  { try: "Quillon Foods", shows: "A name the company no longer uses" },
  { try: "Indrayani Chemicals", shows: "A name several companies share" },
  { try: "116303", shows: "The last six digits of a company number" },
];
type Props = { recent: string[]; states: [string, number][]; onSearch: (q: string) => void; onState: (s: string) => void };

export function StartPage({ recent, states, onSearch, onState }: Props) {
  return (
    <div className="mt-10 grid gap-10 sm:mt-14 lg:grid-cols-[3fr_2fr] lg:gap-16">
      <section>
        <h2 className="font-semibold">Try an example</h2>
        <ul className="mt-2 divide-y divide-line border-y border-line">
          {EXAMPLES.map((e) => (
            <li key={e.try}>
              <button onClick={() => onSearch(e.try)} className="flex min-h-14 w-full flex-col justify-center gap-x-6 py-2 text-left hover:bg-tint sm:flex-row sm:items-center sm:justify-between sm:px-2">
                <span className="font-medium text-action">{e.try}</span><span className="text-soft">{e.shows}</span>
              </button>
            </li>
          ))}
        </ul>
        {recent.length > 0 && (
          <div className="mt-8">
            <h2 className="font-semibold">Your recent searches</h2>
            <Chips items={recent.map((r) => [r])} onPick={onSearch} />
          </div>
        )}
      </section>
      <section>
        <h2 className="font-semibold">Browse by state</h2>
        <Chips items={states} onPick={onState} />
      </section>
    </div>
  );
}

function Chips({ items, onPick }: { items: [string, number?][]; onPick: (item: string) => void }) {
  return (
    <div className="mt-3 flex flex-wrap gap-2">
      {items.map(([name, count]) => (
        <button key={name} onClick={() => onPick(name)} className="min-h-11 max-w-full truncate rounded-full border border-line px-4 hover:border-action lg:min-h-9 lg:px-3.5 lg:text-[0.9375rem]">
          {name}{count !== undefined && <span className="ml-1.5 text-sm tabular-nums text-soft">{count}</span>}
        </button>
      ))}
    </div>
  );
}
