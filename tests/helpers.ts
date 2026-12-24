import { readFileSync } from "node:fs";
import { buildIndex, loadCompanies, search, type Filters } from "../src/lib/search/index.ts";

export const csv = readFileSync(new URL("../data/companies.csv", import.meta.url), "utf8");
export const companies = loadCompanies(csv);
export const index = buildIndex(companies);
export const find = (q: string, f?: Filters) => search(index, q, f);
export const numbers = (q: string, f?: Filters) => find(q, f).results.map((r) => r.company.number);
