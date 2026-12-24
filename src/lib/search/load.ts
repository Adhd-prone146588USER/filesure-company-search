import { STATUSES, type Company, type Status } from "./types.ts";

const HEADER = "company_number,name,old_name,state,incorporated,status,paid_up_capital_inr";

/** Splits one CSV line, allowing for "quoted, values" and doubled quotes. */
function splitLine(line: string): string[] {
  const cells: string[] = [];
  let cell = "";
  let quoted = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (quoted && c === '"' && line[i + 1] === '"') {
      cell += '"';
      i++;
    } else if (c === '"') quoted = !quoted;
    else if (c === "," && !quoted) {
      cells.push(cell);
      cell = "";
    } else cell += c;
  }
  cells.push(cell);
  return cells;
}

/**
 * Turns the CSV into typed records. It throws on bad data instead of skipping
 * the row, because a silently missing company looks the same as "not found".
 */
export function loadCompanies(csv: string): Company[] {
  const [header, ...lines] = csv.replace(/^\uFEFF/, "").trim().split(/\r?\n/);
  if (header !== HEADER) throw new Error(`Unexpected CSV header: ${header}`);

  const seen = new Set<string>();
  return lines.map((line, i) => {
    const fail = (why: string): never => {
      throw new Error(`companies.csv line ${i + 2}: ${why}`);
    };
    const cells = splitLine(line);
    if (cells.length !== 7) fail(`expected 7 columns, found ${cells.length}`);
    const [number, name, oldName, state, incorporated, status, capital] = cells as [
      string, string, string, string, string, string, string,
    ];
    if (!number || !name || !state) fail("missing number, name or state");
    if (seen.has(number)) fail(`duplicate company number ${number}`);
    seen.add(number);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(incorporated) || Number.isNaN(Date.parse(incorporated)))
      fail(`bad date ${incorporated}`);
    if (!STATUSES.includes(status as Status)) fail(`unknown status ${status}`);
    if (!/^\d+$/.test(capital)) fail(`bad capital ${capital}`);
    return {
      number, name, formerName: oldName || null, state, incorporated,
      status: status as Status, paidUpCapital: Number(capital),
    };
  });
}
