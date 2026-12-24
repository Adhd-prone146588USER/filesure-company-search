// Try a search from the terminal:  npm run try -- "devgiri chemicals"
import { readFileSync } from "node:fs";
import { buildIndex, loadCompanies, search } from "../src/lib/search/index.ts";

const csv = readFileSync(new URL("../data/companies.csv", import.meta.url), "utf8");
const input = process.argv.slice(2).join(" ");
const { query, results, closest } = search(buildIndex(loadCompanies(csv)), input);

console.log(`\n"${input.slice(0, 80)}" read as: ${query.kind}. ${results.length} result(s).\n`);
for (const { company: c, reason } of results.slice(0, 10))
  console.log(`  ${c.name}\n    ${c.number} | ${c.state} | ${c.status} | ${c.incorporated.slice(0, 4)} | ${reason}\n`);
for (const { company: c, found } of closest) console.log(`  Closest: ${c.name} (matches "${found.join(" ")}")`);
