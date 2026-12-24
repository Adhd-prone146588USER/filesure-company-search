"use client";
import { X } from "lucide-react";
import { STATUSES, type SearchOutcome, type Status } from "@/lib/search/index.ts";
import type { SearchState } from "./useSearchState";

type Props = {
  states: string[]; // every state in the data
  state: SearchState;
  facets: SearchOutcome["facets"];
  onChange: (change: Partial<SearchState>) => void;
};
const toggle = <T,>(list: T[], item: T) => (list.includes(item) ? list.filter((x) => x !== item) : [...list, item]);

export function FilterFields({ states, state, facets, onChange }: Props) {
  return (
    <div className="space-y-6">
      <Options legend="Status" options={[...STATUSES]} chosen={state.statuses} counts={facets.statuses}
        onToggle={(s) => onChange({ statuses: toggle(state.statuses, s as Status) })} />
      <Options legend="State" options={states} chosen={state.states} counts={facets.states}
        onToggle={(s) => onChange({ states: toggle(state.states, s) })} />
    </div>
  );
}

function Options(p: { legend: string; options: string[]; chosen: string[]; counts: Record<string, number>; onToggle: (o: string) => void }) {
  return (
    <fieldset>
      <legend className="mb-1 font-semibold">{p.legend}</legend>
      {p.options.map((option) => {
        const count = p.counts[option] ?? 0;
        const checked = p.chosen.includes(option);
        return (
          <label key={option} className={`-mx-2 flex min-h-11 cursor-pointer items-center gap-3 rounded-lg px-2 hover:bg-tint lg:min-h-8 lg:text-[0.9375rem] ${count || checked ? "" : "text-soft"}`}>
            <input type="checkbox" checked={checked} onChange={() => p.onToggle(option)} className="size-4 accent-action" />
            <span className="grow">{option}</span>
            <span className="text-sm tabular-nums text-soft">{count}</span>
          </label>
        );
      })}
    </fieldset>
  );
}

export function ActiveFilters({ state, onChange }: Pick<Props, "state" | "onChange">) {
  const chips = [
    ...state.statuses.map((s) => ({ name: s as string, remove: { statuses: state.statuses.filter((x) => x !== s) } })),
    ...state.states.map((s) => ({ name: s, remove: { states: state.states.filter((x) => x !== s) } })),
  ];
  if (!chips.length) return null;
  return (
    <div className="mb-4 flex flex-wrap items-center gap-2" role="group" aria-label="Active filters">
      {chips.map(({ name, remove }) => (
        <button key={name} onClick={() => onChange(remove)} aria-label={`Remove filter ${name}`}
          className="flex h-10 items-center gap-1.5 rounded-full border border-action px-3.5 text-sm font-medium text-action hover:bg-tint lg:h-8 lg:px-3">
          {name}<X size={14} aria-hidden />
        </button>
      ))}
      <button onClick={() => onChange({ states: [], statuses: [] })} className="h-10 px-2 text-sm font-medium underline underline-offset-4 lg:h-8">
        Clear filters
      </button>
    </div>
  );
}
