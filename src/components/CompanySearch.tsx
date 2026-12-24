"use client";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { useDeferredValue, useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { companyCount, shorten } from "@/lib/format";
import { buildIndex, isApproximate, loadCompanies, search } from "@/lib/search/index.ts";
import { Details } from "./Details";
import { ActiveFilters, FilterFields } from "./Filters";
import { NoResults } from "./NoResults";
import { Panel } from "./Panel";
import { Results } from "./Results";
import { StartPage } from "./StartPage";
import { read, write } from "./storage";
import { ThemeButton } from "./ThemeButton";
import { toUrl, useSearchState, type SearchState } from "./useSearchState";

export function CompanySearch({ csv }: { csv: string }) {
  const companies = useMemo(() => loadCompanies(csv), [csv]);
  const index = useMemo(() => buildIndex(companies), [companies]);
  const states = useMemo(() => [...new Set(companies.map((c) => c.state))].sort(), [companies]);

  const { state, update, closeCompany } = useSearchState();
  const typed = useDeferredValue(state.q); // typing stays smooth if results take a moment
  const outcome = useMemo(
    () => search(index, typed, { states: state.states, statuses: state.statuses }),
    [index, typed, state.states, state.statuses],
  );
  const { results, facets, query } = outcome;

  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [recent, setRecent] = useState<string[]>([]);
  useEffect(() => {
    try { setRecent(JSON.parse(read("recent") ?? "[]")); } catch { /* ignore damaged data */ }
  }, []);

  // With nothing to narrow down, a column of zeros would only distract.
  const canFilter = results.length > 0 || state.states.length + state.statuses.length > 0;
  const filterCount = state.states.length + state.statuses.length;
  const started = Boolean(state.q.trim() || filterCount);
  const company = companies.find((c) => c.number === state.company);
  const approximate = results[0] && isApproximate(results[0].rule);

  function remember() {
    const q = state.q.trim();
    if (!q || q.length > 60 || !results.length) return;
    const next = [q, ...recent.filter((r) => r.toLowerCase() !== q.toLowerCase())].slice(0, 5);
    setRecent(next);
    write("recent", JSON.stringify(next));
  }
  function open(number: string) {
    remember();
    update({ company: number });
  }
  function searchFor(q: string, inStates = state.states) {
    update({ q, states: inStates });
    input.current?.focus({ preventScroll: true });
    scrollTo({ top: 0 });
  }

  // "/" jumps to the search box from anywhere, unless the person is typing.
  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => {
      const busy = (e.target as HTMLElement).closest?.("input:not([type=checkbox]), dialog");
      if (e.key !== "/" || busy || e.metaKey || e.ctrlKey) return;
      e.preventDefault();
      input.current?.select();
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, []);

  // Up and down move between the search box and the results.
  function moveFocus(e: KeyboardEvent) {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    const rows = [...(list.current?.querySelectorAll<HTMLElement>("[data-result]") ?? [])];
    const at = rows.indexOf(document.activeElement as HTMLElement);
    if (at < 0 && document.activeElement !== input.current) return;
    const next = e.key === "ArrowDown" ? rows[at + 1] : at === 0 ? input.current : rows[at - 1];
    if (!next) return;
    e.preventDefault();
    next.focus();
  }

  const filterFields = <FilterFields states={states} state={state} facets={facets} onChange={update} />;
  const hrefFor = (number: string) => (typeof location === "undefined" ? "" : toUrl({ ...state, company: number } as SearchState));

  return (
    <div onKeyDown={moveFocus}>
      <header className="mx-auto flex max-w-6xl items-center justify-between px-4 pt-3 sm:px-6">
        <a href="./" onClick={(e) => { e.preventDefault(); update({ q: "", states: [], statuses: [], company: null }); }}
          className="flex min-h-11 items-baseline gap-2 pt-2.5">
          <span className="text-lg font-bold tracking-tight text-action">FileSure</span>
          <span className="text-soft">Company search</span>
        </a>
        <ThemeButton />
      </header>

      <main className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <div className={started ? "sr-only" : "pt-12 sm:pt-20"}>
          <h1 className="max-w-2xl text-balance text-[2rem] font-semibold leading-[1.1] tracking-[-0.03em] sm:text-5xl">
            Find the right company, even if you’re not sure of the name
          </h1>
          <p className="mb-7 mt-4 max-w-xl text-lg text-soft">
            Search {companies.length} companies by name, former name or company number. Spelling mistakes are fine.
          </p>
        </div>

        <div className={started ? "sticky top-0 z-10 -mx-4 bg-page px-4 py-3 sm:-mx-6 sm:px-6" : ""}>
          <form role="search" onSubmit={(e) => { e.preventDefault(); remember(); input.current?.blur(); }} className="relative">
            <Search size={20} aria-hidden className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-soft" />
            <input
              ref={input}
              value={state.q}
              onChange={(e) => update({ q: e.target.value }, "type")}
              onKeyDown={(e) => { if (e.key === "Escape" && state.q) { e.preventDefault(); update({ q: "" }, "type"); } }}
              aria-label="Company name, former name or company number"
              placeholder="Name, former name or company number"
              autoComplete="off" autoCorrect="off" spellCheck={false} enterKeyHint="search"
              className={`w-full text-ellipsis rounded-xl border border-edge bg-raised pl-12 pr-12 text-base outline-offset-0 placeholder:text-soft focus:border-action focus:outline-2 focus:outline-action sm:text-lg ${started ? "h-13" : "h-16"}`}
            />
            {state.q && (
              <button type="button" aria-label="Clear search" onClick={() => { update({ q: "" }); input.current?.focus(); }}
                className="absolute right-1.5 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-lg text-soft hover:bg-tint hover:text-ink">
                <X size={18} aria-hidden />
              </button>
            )}
          </form>
        </div>

        {!started ? (
          <StartPage recent={recent} states={states.map((s) => [s, facets.states[s] ?? 0])}
            onSearch={searchFor} onState={(s) => update({ states: [s] })} />
        ) : (
          <div className="mt-4 lg:grid lg:grid-cols-[12.5rem_minmax(0,1fr)] lg:gap-10">
            {canFilter && (
              <aside aria-label="Filters" className="hidden lg:block">
                <div className="sticky top-24">{filterFields}</div>
              </aside>
            )}
            <section ref={list} aria-label="Results" className={canFilter ? "" : "lg:col-span-2"}>
              <div className={canFilter ? "mb-4 flex min-h-11 items-center justify-between gap-4 lg:min-h-0" : "sr-only"}>
                <p role="status" className="text-pretty [overflow-wrap:anywhere]">
                  {approximate ? (
                    <><span className="font-semibold">Nothing is spelt exactly like that.</span>{" "}
                      <span className="text-soft">{results.length === 1 ? "1 company is" : `${results.length} companies are`} close.</span></>
                  ) : (
                    <><span className="font-semibold">{companyCount(results.length)}</span>
                      {query.kind !== "empty" && results.length > 0 && <span className="text-soft"> for “{shorten(typed.trim(), 40)}”</span>}</>
                  )}
                </p>
                {canFilter && <button onClick={() => setFiltersOpen(true)} className="flex h-11 shrink-0 items-center gap-2 rounded-lg border border-edge px-4 font-medium lg:hidden">
                  <SlidersHorizontal size={17} aria-hidden />Filters{filterCount > 0 && ` (${filterCount})`}
                </button>}
              </div>
              <ActiveFilters state={state} onChange={update} />
              {results.length > 0 ? (
                <Results key={typed} results={results} onOpen={open} hrefFor={hrefFor} />
              ) : (
                <NoResults outcome={outcome} input={typed} states={states} onSearch={searchFor} onClearFilters={() => update({ states: [], statuses: [] })} />
              )}
            </section>
          </div>
        )}
      </main>

      <footer className="mx-auto max-w-6xl border-t border-line px-4 py-6 text-sm text-soft sm:px-6">
        A take-home project for FileSure. All {companies.length} companies are made up.
      </footer>

      <Panel open={filtersOpen} title="Filters" onClose={() => setFiltersOpen(false)}
        footer={<button onClick={() => setFiltersOpen(false)} className="h-12 w-full rounded-lg bg-action font-medium text-on-action">Show {companyCount(results.length)}</button>}>
        {filterFields}
      </Panel>
      <Panel open={Boolean(state.company)} title="Company details" onClose={closeCompany}>
        {company ? (
          <Details key={company.number} company={company} index={index} onOpen={(number) => update({ company: number }, "swap")} />
        ) : (
          <p>No company here has the number <span className="[overflow-wrap:anywhere]">{shorten(state.company ?? "")}</span>. The link may be incomplete.</p>
        )}
      </Panel>
    </div>
  );
}
