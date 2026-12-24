# Project state

**Updated:** 24 December 2026. **Deadline:** Sunday 27 December 2026, 11:59 pm IST.

## Now
The search engine and the web page are built and tested locally. Nothing is deployed yet.

## Architecture
- `src/lib/search`: the engine. `load` -> `normalize` -> `classify` -> `match` (rules and ranking) -> `explain` -> `index` (search, filters, sorting). No React.
- `src/components/CompanySearch.tsx`: the page. It passes results to `Results`, `Filters`, `Details`, `NoResults` and `StartPage`.
- `src/components/useSearchState.ts`: keeps the search, filters and open company in the URL.
- Next.js builds a static site into `out/`. There is no server.

## Tests
- `npm test`: 50 engine tests, including misspellings of all 600 companies.
- `npm run test:browser`: 35 browser tests on laptop and phone sizes (1 skipped: arrow keys on a phone). They cover accessibility in both themes and seven screen widths.

## Not tested
Real phones, Safari, Firefox, and a person using a screen reader.

## Brand
Sampled from a screenshot of filesure.in, so approximate and not official: purple `#aa5fbc`, ink `#0f1c25`.

## Next
1. Push to a public GitHub repository and deploy on Vercel.
2. Sarvesh tries it on his phone and reports what feels wrong.
3. Code walkthrough and live-change practice.

## Submission
- [ ] Live page
- [ ] Public repository with all code
- [ ] Every AI chat, unedited
- [ ] Recorded video, 10 minutes or less (separate from the later live call)
