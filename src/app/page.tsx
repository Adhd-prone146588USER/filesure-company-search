import { readFileSync } from "node:fs";
import { join } from "node:path";
import { CompanySearch } from "@/components/CompanySearch";
import { loadCompanies } from "@/lib/search/index.ts";

export default function Page() {
  const csv = readFileSync(join(process.cwd(), "data/companies.csv"), "utf8");
  loadCompanies(csv); // a bad row fails the build, before anyone can see it
  return <CompanySearch csv={csv} />;
}
