import { editDistance } from "./distance.ts";
import type { Company, Status } from "./types.ts";

/**
 * People often add what they know to the name: "devgiri chemicals tamil nadu",
 * "devgiri chemicals 2007", "manthan logistics struck off". No company name
 * here contains a place, year or status, so those words describe the company.
 */
export type Clue =
  | { kind: "state"; value: string; typed: string; viaCity: boolean }
  | { kind: "year"; value: string; typed: string }
  | { kind: "status"; value: Status; typed: string };

const STATE_WORDS: Record<string, string> = {
  delhi: "Delhi", gujarat: "Gujarat", karnataka: "Karnataka", kerala: "Kerala",
  maharashtra: "Maharashtra", rajasthan: "Rajasthan", "tamil nadu": "Tamil Nadu", tamilnadu: "Tamil Nadu",
  telangana: "Telangana", "uttar pradesh": "Uttar Pradesh", "west bengal": "West Bengal",
  dl: "Delhi", gj: "Gujarat", ka: "Karnataka", kl: "Kerala", mh: "Maharashtra", rj: "Rajasthan",
  tn: "Tamil Nadu", tg: "Telangana", ts: "Telangana", up: "Uttar Pradesh", wb: "West Bengal",
};
const CITIES: Record<string, string> = {
  "new delhi": "Delhi", ahmedabad: "Gujarat", surat: "Gujarat", vadodara: "Gujarat",
  bengaluru: "Karnataka", bangalore: "Karnataka", mysuru: "Karnataka", mysore: "Karnataka",
  kochi: "Kerala", cochin: "Kerala", thiruvananthapuram: "Kerala", trivandrum: "Kerala",
  mumbai: "Maharashtra", bombay: "Maharashtra", pune: "Maharashtra", nagpur: "Maharashtra",
  jaipur: "Rajasthan", jodhpur: "Rajasthan", udaipur: "Rajasthan",
  chennai: "Tamil Nadu", madras: "Tamil Nadu", coimbatore: "Tamil Nadu",
  hyderabad: "Telangana", lucknow: "Uttar Pradesh", kanpur: "Uttar Pradesh", noida: "Uttar Pradesh",
  kolkata: "West Bengal", calcutta: "West Bengal",
};
const STATUS_WORDS: Record<string, Status> = {
  active: "Active", amalgamated: "Amalgamated", merged: "Amalgamated",
  "strike off": "Strike Off", "struck off": "Strike Off",
  "under liquidation": "Under Liquidation", "in liquidation": "Under Liquidation", liquidation: "Under Liquidation",
};
const JOINING = new Set(["in", "from", "at", "of", "since"]);

/** "karnatka" is still Karnataka. One wrong letter, and only in longer words. */
function nearestPlace(text: string): string | undefined {
  if (text.length < 5) return undefined;
  return [...Object.keys(STATE_WORDS), ...Object.keys(CITIES)].find((p) => p.length >= 5 && editDistance(text, p, 1) <= 1);
}

function clueFor(text: string): Clue | null {
  if (STATE_WORDS[text]) return { kind: "state", value: STATE_WORDS[text], typed: text, viaCity: false };
  if (CITIES[text]) return { kind: "state", value: CITIES[text], typed: text, viaCity: true };
  if (STATUS_WORDS[text]) return { kind: "status", value: STATUS_WORDS[text], typed: text };
  if (/^(19|20)\d\d$/.test(text)) return { kind: "year", value: text, typed: text };
  const near = nearestPlace(text);
  return near ? clueFor(near) : null;
}

/** Separates the clues from the words that belong to the name. */
export function readClues(words: string[]): { clues: Clue[]; name: string[] } {
  const clues: Clue[] = [];
  let name: string[] = [];
  for (let i = 0; i < words.length; i++) {
    const pair = i + 1 < words.length ? clueFor(`${words[i]} ${words[i + 1]}`) : null;
    const clue = pair ?? clueFor(words[i]!);
    if (clue) clues.push(clue);
    else name.push(words[i]!);
    if (pair) i++;
  }
  if (clues.length) name = name.filter((w) => !JOINING.has(w));
  return { clues, name };
}

/** Two clues of one kind mean "either"; different kinds must all be true. */
export function fitsClues(c: Company, clues: Clue[]): boolean {
  const actual = { state: c.state, year: c.incorporated.slice(0, 4), status: c.status };
  return clues.every((x) => clues.some((y) => y.kind === x.kind && y.value === actual[x.kind]));
}
