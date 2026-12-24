# FileSure company search

Finds the right company among 600 made-up records by name, former name or company number, even when it is misspelt, and says why each result appeared.

**Live:** https://filesure-company-search-beta.vercel.app

## Run it

Needs Node 22.18 or newer.

```
npm install
npm run dev
```

Then open http://localhost:3000.

| Command | What it does |
|---|---|
| `npm test` | Engine tests, including a misspelling of every company |
| `npm run test:browser` | Browser tests on laptop and phone sizes. Run `npx playwright install chromium` first |
| `npm run try -- "zefirus helthcare"` | Search from the terminal |
| `npm run build` | Builds the static site into `out/` |

## Where things are

| Path | What it does |
|---|---|
| `src/lib/search/match.ts` | Matching rules, and `RANKING`, the order results appear in |
| `src/lib/search/normalize.ts` | Treats "Pvt. Ltd." and "Private Limited" as the same |
| `src/lib/search/classify.ts` | Decides whether the input is a name, a number or unusable |
| `src/lib/search/clues.ts` | Reads places, years and statuses typed with a name |
| `src/lib/search/identity.ts` | Works out what tells companies with one name apart |
| `src/components/CompanySearch.tsx` | The page |
| `src/components/Results.tsx` | The register: one name, one row per company |
| `src/app/globals.css` | Colours for both themes |
| `docs/` | Specification, design decisions, AI mistakes and project state |
