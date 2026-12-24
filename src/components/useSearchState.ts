"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { STATUSES, type Status } from "@/lib/search/index.ts";

/** Everything the page shows is described by these four values, and by the URL. */
export type SearchState = { q: string; states: string[]; statuses: Status[]; company: string | null };
const START: SearchState = { q: "", states: [], statuses: [], company: null };

function fromUrl(): SearchState {
  const p = new URLSearchParams(location.search);
  return {
    q: p.get("q") ?? "",
    states: p.getAll("state"),
    statuses: p.getAll("status").filter((s): s is Status => STATUSES.includes(s as Status)),
    company: p.get("company"),
  };
}
export function toUrl(s: SearchState): string {
  const p = new URLSearchParams();
  if (s.q.trim()) p.set("q", s.q.slice(0, 500));
  s.states.forEach((x) => p.append("state", x));
  s.statuses.forEach((x) => p.append("status", x));
  if (s.company) p.set("company", s.company);
  const query = p.toString();
  return query ? `?${query}` : location.pathname;
}

export function useSearchState() {
  const [state, setState] = useState(START);
  const latest = useRef(START);
  const typing = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const show = useCallback((next: SearchState) => {
    latest.current = next;
    setState(next);
  }, []);

  useEffect(() => {
    const read = () => {
      clearTimeout(typing.current);
      show(fromUrl());
    };
    read();
    delete document.documentElement.dataset.opening;
    addEventListener("popstate", read);
    return () => removeEventListener("popstate", read);
  }, [show]);

  /** "type" updates the current history entry; "step" adds one the Back button can undo. */
  const update = useCallback(
    (change: Partial<SearchState>, how: "type" | "step" | "swap" = "step") => {
      const before = latest.current;
      const next = { ...before, ...change };
      show(next);
      clearTimeout(typing.current);
      if (how === "type") {
        typing.current = setTimeout(() => history.replaceState(history.state, "", toUrl(next)), 300);
        return;
      }
      if (how === "swap") return history.replaceState(history.state, "", toUrl(next));
      history.replaceState(history.state, "", toUrl(before)); // keep unsaved typing
      history.pushState({ step: true }, "", toUrl(next));
    },
    [show],
  );

  /** Closing details goes Back if we opened them, so Back doesn't reopen them later. */
  const closeCompany = useCallback(() => {
    if (!latest.current.company) return;
    if (history.state?.step) history.back();
    else update({ company: null }, "swap");
  }, [update]);

  return { state, update, closeCompany };
}
