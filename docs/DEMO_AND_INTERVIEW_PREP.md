# Demo and interview preparation

This is a rehearsal guide, not a claim that a video has been recorded or submitted.

## Before recording

- Open https://filesure-company-search-beta.vercel.app and test each query below immediately before recording.
- Keep the public GitHub repository open in another tab.
- Use a real phone if available; otherwise use browser device emulation and say so.
- The assignment asks for a video of 10 minutes or less with screen, face and voice; demonstrate the product, explain one design decision, and show at least one genuine AI mistake and how it was caught.
- Do not invent an issue or claim you personally caught something unless you did.

## Suggested 8–9 minute video

### 0:00–0:45 — Product

> This is a company search experience over 600 fictional company records. The goal isn't just to find a similar name: it's to help someone identify the right legal entity when they only know a misspelled name, a former name, or part of a company number. Every record remains distinct, and the interface explains why a result appeared.

Point out that all records are fictional.

### 0:45–2:00 — Typo-tolerant search

1. Search `zefirus helthcare`.
2. Show the result count and approximate-spelling explanation.
3. Open a result and point out company number, state, incorporation date, status and paid-up capital.
4. Return to results.

Explain that spelling tolerance is deterministic matching, not an LLM guessing company identities.

### 2:00–3:00 — Former-name discovery

1. Search `Quillon Foods Private Limited`.
2. Show the current name, Indrayani Foods Private Limited, and the former-name label.
3. Explain why the historical name is useful but should not be mistaken for the current registered name.

### 3:00–4:30 — Duplicate-name identity

1. Search `manthan logistics pvt ltd`.
2. Show the shared name grouped with a separate row for each company.
3. Point out the company number, state and incorporation year.
4. If the complete group is visible, explain the comparison sentence.
5. Optionally search `everline agro private limited`: same state and year, so only the company number separates the records.

Do not imply state or year alone proves which company a user's document refers to.

### 4:30–5:30 — Company-number lookup

Open `/?company=U80635KL2019PTC169733` or search for that company number. Show the details panel. Explain that names can change or be reused, while the company number distinguishes records in this dataset.

### 5:30–6:30 — Filters and URLs

1. Search `manthan logistics`.
2. Apply a state filter and a status filter.
3. Show that results update and the URL reflects the state.
4. Clear filters.

### 6:30–7:30 — Responsive and accessible behavior

- Show the mobile layout at a narrow width; check that the company number wraps and there is no horizontal scrolling.
- Switch light/dark themes.
- On desktop, demonstrate `/`, arrow-key navigation, Enter and Escape.
- Do not claim real screen-reader user research, Safari or Firefox testing has been completed; the project state lists these as untested.

### 7:30–8:30 — Design decision and AI mistake

A defensible design decision:

- **Problem:** duplicate names make a conventional list hard to compare.
- **Decision:** show one shared name with a separate row for every company, then state which available facts distinguish the group.
- **Trade-off:** comparison is trustworthy only when the full group is visible; filters can hide part of it, so the interface avoids making claims about an incomplete subset.

A real, documented example is already in `docs/AI_MISTAKES.md` (#11): an earlier AI suggestion treated company status as a way to tell duplicate-name companies apart. That was wrong because status can change over time and should not identify which entity a document refers to. During a review, the data was checked and the Everline Agro duplicate pair was found to share the same state and incorporation year while differing in status. The implementation deliberately excludes status from identity clues. The regression test is in `tests/search.test.ts`, under “differing only by status is not treated as telling them apart”; the implementation is in `src/lib/search/identity.ts`.

This is a valid AI mistake and a truthful account of how it was caught: a review against the dataset, followed by a regression test. Do not claim you personally discovered it if you did not. In the video, open the test and implementation, explain the reasoning in your own words, and be ready to run the unit suite.

### 8:30–9:00 — Close

> The project is intentionally limited to the supplied fields. It does not invent directors, filings or financial statements. The search engine, UI and tests are in the public repository. The next improvement I'd prioritize is validating the experience with real users and assistive technology.

## Optional candidate-discovered issue

The assignment requires an AI mistake and how it was caught; it does not require pretending the candidate personally found an issue. The documented status/identity error above already provides a truthful example. If you independently discover another issue, record it here:

- **What I asked the AI to do:**
- **What the AI got wrong (exact output or behavior):**
- **How it was noticed:**
- **How it was reproduced or checked:**
- **What the correct behavior should be:**
- **What changed in code or tests:**
- **How the correction was verified:

## Architecture walkthrough

The project is a static Next.js site; there is no application server or database.

1. **Data:** `src/app/page.tsx` reads `data/companies.csv`, validates it through `loadCompanies`, and passes it to the client application.
2. **Index:** `src/components/CompanySearch.tsx` builds the search index once with `buildIndex`.
3. **Query interpretation:** the search library normalizes input, classifies it, extracts optional state/year/status clues, and matches current names, former names and company numbers.
4. **Ranking and explanation:** `src/lib/search/match.ts` contains ordered matching rules. `src/lib/search/explain.ts` maps the matched rule to the user-facing explanation.
5. **Identity:** `src/lib/search/identity.ts` finds the smallest supported combination of state/year that distinguishes a displayed duplicate-name group. The company number remains the definitive identifier.
6. **UI:** `CompanySearch.tsx` coordinates URL state, filters, results and details. `Results.tsx` groups adjacent same-name results without merging companies.
7. **Tests:** Vitest covers the search engine and data; Playwright covers laptop and phone browser behavior, keyboard interaction and automated accessibility checks.

## Likely interview questions

### Why not use an LLM for search?
The dataset is structured and small. Deterministic matching is cheaper, predictable, testable and explainable. An LLM would add uncertainty and latency without a demonstrated need. The UI must not imply semantic or AI matching when the engine uses explicit rules and edit distance.

### Why is the company number definitive?
Names can be shared or changed. The company number distinguishes records in the supplied dataset. State and incorporation year help narrow candidates but do not establish identity alone.

### How does typo tolerance work?
Input and names are normalized into words. The matcher checks exact, partial and typo-tolerant word matches, with edit distance and sound-folding. The matching rule also determines the explanation. Be ready to open `src/lib/search/match.ts` and explain `matchWord`, `matchName` and `RANKING`.

### How do you avoid false confidence for duplicate names?
The result group names only facts that distinguish the displayed companies. If filters hide part of the group, the UI avoids claiming that the visible subset is enough. If state and year are identical, it says only the company number separates the records.

### Why no database or backend?
The assignment provides 600 fictional records. A static site searches this small dataset without operational complexity, credentials or a database. A backend would be justified if data volume, update frequency, access control or integration requirements changed.

### What would you improve next?
- Run moderated usability sessions with chartered accountants, lawyers or business owners.
- Test with real screen-reader users; automated checks are not a substitute.
- Validate on real phones and in Safari/Firefox.
- Replace fictional data only with an authorized, reliable source whose licensing and update model are clear.
- Add privacy-conscious monitoring for search failures and query patterns if the product needs it.

## Live-edit practice

Practice locally before the interview; do not improvise edits in production.

1. Change a result explanation in `src/lib/search/explain.ts`, then add/update a test proving the matching rule still produces it.
2. Add a state alias in `src/lib/search/clues.ts`, then test the alias and resulting filter.
3. Change ordering in `RANKING` in `src/lib/search/match.ts`, then add a regression test for the intended order.
4. Add a details field only if it exists in the CSV, and test it against the source record.

For every edit: state expected behavior, make the smallest change, run the relevant test, then explain the result and trade-off.

## Submission checklist

- [ ] Confirm the live page opens without sign-in.
- [ ] Confirm the public GitHub repository is accessible.
- [ ] Preserve and export the complete, unedited AI conversations used for the assignment.
- [ ] Personally verify demo queries immediately before recording.
- [ ] Complete the AI-mistake worksheet with a real, personally verified example.
- [ ] Record screen, face and voice; keep the video at or below 10 minutes.
- [ ] Demonstrate the product, explain one design decision, and show the genuine AI mistake and how it was caught.
- [ ] Watch the recording once; check audio, readability and that no secrets/private information are visible.
