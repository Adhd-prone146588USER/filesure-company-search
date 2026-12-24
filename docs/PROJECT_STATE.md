# Project state

**Updated:** 24 December 2026. **Deadline:** Sunday 27 December 2026, 11:59 pm IST.

## Now
Phase 4 (search engine and tests) is done. There is no interface yet, and nothing is deployed.

## Architecture
`load.ts` -> `normalize.ts` -> `classify.ts` -> `match.ts` (rules and ranking) -> `explain.ts` -> `index.ts` (search, filters, sorting).
Plain TypeScript in `src/lib/search`, with no React and no runtime dependencies.

## Tests
50 passing. They include every number and name, one typo in the brand word, typos in both words, and one wrong digit, across all 600 companies.

## Brand
Sampled from a screenshot of filesure.in, so approximate and not official tokens: purple `#aa5fbc`, ink `#0f1c25`. Typeface looks like Geist.

## Known limits
- A state typed into the search box ("devgiri chemicals tamil nadu") gives closest companies, not a filtered result.
- Only Latin letters are supported.

## Next
Next.js app, search page, results, filters, first deployment to Vercel.

## Submission
- [ ] Live page
- [ ] Public repository with all code
- [ ] Every AI chat, unedited
- [ ] Recorded video, 10 minutes or less (separate from the later live call)
