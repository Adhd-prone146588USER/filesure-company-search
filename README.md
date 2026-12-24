# FileSure company search

Finds the right company among 600 made-up records by name, former name or company number, even when it is misspelt, and says why each result appeared.

**Status:** the search engine is finished and tested. The web page is next.

## Try it

Needs Node 22.18 or newer.

```
npm install
npm test
npm run try -- "zefirus helthcare"
```

## Where things are

| Path | What it does |
|---|---|
| `src/lib/search/match.ts` | Matching rules, and `RANKING`, the order results appear in |
| `src/lib/search/normalize.ts` | Treats "Pvt. Ltd." and "Private Limited" as the same |
| `src/lib/search/classify.ts` | Decides whether the input is a name, a number or unusable |
| `tests/every-company.test.ts` | Misspells all 600 companies and checks each is still found |
| `docs/` | Specification, design decisions, AI mistakes and project state |
