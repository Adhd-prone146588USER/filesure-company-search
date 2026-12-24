import { allowedTypos, editDistance } from "./distance.ts";
import { FILLER, coreWords, soundFold, toWords } from "./normalize.ts";

/**
 * THE RANKING. Results appear in this order, best first.
 * To change what ranks higher, move a line.
 */
export const RANKING = [
  "number-exact",
  "name-exact",
  "former-exact",
  "name-same", // same name once "India", "Private" and "Limited" are ignored
  "former-same",
  "number-part",
  "name-part",
  "former-part",
  "name-typo",
  "former-typo",
  "number-typo",
] as const;
export type Rule = (typeof RANKING)[number] | "browse";

/** `cost` orders results that matched by the same rule: lower is closer. */
export type Match = { rule: Rule; cost: number };

/** A name, prepared once so that searching doesn't repeat the work. */
export type NameKey = { words: string[]; full: string; core: string };
export function nameKey(name: string): NameKey {
  const words = toWords(name);
  return { words, full: words.join(" "), core: coreWords(words).join(" ") };
}

type WordMatch = { how: "exact" | "part" | "typo"; cost: number };

/** Compares one typed word with one word of a name. */
export function matchWord(typed: string, word: string): WordMatch | null {
  if (typed === word) return { how: "exact", cost: 0 };
  if (word.startsWith(typed)) return { how: "part", cost: 1 };
  if (typed.length >= 4 && word.includes(typed)) return { how: "part", cost: 2 };

  const max = allowedTypos(typed);
  if (max === 0) return null;
  const typedSound = soundFold(typed);
  const wordSound = soundFold(word);
  let edits = Math.min(
    editDistance(typed, word, max),
    // Sounding alike is still a misspelling, so it never counts as zero.
    Math.max(1, editDistance(typedSound, wordSound, max)),
  );
  // An unfinished word can be misspelt too: "sahyadree" for "Sahyadriya".
  if (edits === Infinity && typedSound.length >= 5) {
    const start = wordSound.slice(0, typedSound.length);
    if (start.length === typedSound.length && editDistance(typedSound, start, 1) <= 1) edits = 2;
  }
  return edits === Infinity ? null : { how: "typo", cost: edits * 10 };
}

export type WordMatcher = typeof matchWord;

/**
 * Remembers answers for the length of one search. The 600 names are built from
 * about 40 different words, so without this the same pairs are compared again
 * and again.
 */
export function rememberingMatcher(): WordMatcher {
  const answers = new Map<string, WordMatch | null>();
  return (typed, word) => {
    const pair = `${typed} ${word}`;
    let answer = answers.get(pair);
    if (answer === undefined) answers.set(pair, (answer = matchWord(typed, word)));
    return answer;
  };
}

/** Finds the best word in the name for one typed word. */
function bestWord(typed: string, words: string[], matchWord: WordMatcher): WordMatch | null {
  let best: WordMatch | null = null;
  for (const word of words) {
    const m = matchWord(typed, word);
    if (m && (!best || m.cost < best.cost)) best = m;
  }
  if (best) return best;
  // "Pivate" shouldn't rule out a company that is a plain "Limited".
  for (const filler of FILLER) {
    const m = matchWord(typed, filler);
    if (m?.how === "typo") return m;
  }
  return null;
}

/** Small nudge: prefer names whose filler words agree with what was typed. */
function fillerCost(typed: string[], words: string[]): number {
  const missing = typed.filter((w) => FILLER.has(w) && !words.includes(w)).length;
  const extraIndia = words.includes("india") && !typed.includes("india") ? 1 : 0;
  return (missing + extraIndia) / 10;
}

/** `typed` is what was entered; `spaced` is the same after fixing word breaks. */
export function matchName(typed: string[], spaced: string[], key: NameKey, matcher: WordMatcher) {
  if (typed.join(" ") === key.full) return { how: "exact", cost: 0 } as const;

  const core = coreWords(spaced);
  const tie = fillerCost(spaced, key.words);
  if (core.length && core.join(" ") === key.core) return { how: "same", cost: tie } as const;

  // Every identifying word must match. If only filler was typed, use that.
  let cost = tie;
  let typo = false;
  for (const word of core.length ? core : spaced) {
    const m = bestWord(word, key.words, matcher);
    if (!m) return null;
    cost += m.cost;
    typo ||= m.how === "typo";
  }
  return { how: typo ? "typo" : "part", cost } as const;
}

/** Which words of the name the typed words landed on, for highlighting. */
export function matchedWords(typed: string[], key: NameKey, matcher: WordMatcher): string[] {
  const core = coreWords(typed);
  return (core.length ? core : typed).flatMap((t) => {
    let best: { word: string; cost: number } | null = null;
    for (const word of key.words) {
      const cost = matcher(t, word)?.cost;
      if (cost !== undefined && (!best || cost < best.cost)) best = { word, cost };
    }
    return best ? [best.word] : [];
  });
}

/** How many of the typed words appear, for "closest" suggestions. */
export function wordsFound(typed: string[], key: NameKey, matcher: WordMatcher): string[] {
  return coreWords(typed).filter((w) => w.length > 1 && key.words.some((k) => matcher(w, k)));
}

const SERIAL_LENGTH = 6; // the last six digits are unique in this dataset

export function matchNumber(typed: string, number: string): Match | null {
  if (typed === number) return { rule: "number-exact", cost: 0 };
  if (typed.length >= 2 && number.includes(typed))
    return { rule: "number-part", cost: number.endsWith(typed) ? 0 : number.startsWith(typed) ? 1 : 2 };
  if (typed.length >= number.length - 3) {
    const edits = editDistance(typed, number, 3);
    if (edits <= 3) return { rule: "number-typo", cost: edits };
  }
  if (typed.length === SERIAL_LENGTH && /^\d+$/.test(typed)) {
    const edits = editDistance(typed, number.slice(-SERIAL_LENGTH), 1);
    if (edits <= 1) return { rule: "number-typo", cost: edits };
  }
  return null;
}

/**
 * Repairs word breaks using the words that exist in the data:
 * "blue peak software" -> bluepeak software, "bluepeaksoftware" -> the same.
 */
export function fixSpacing(words: string[], vocabulary: Set<string>): string[] {
  const out: string[] = [];
  for (let i = 0; i < words.length; i++) {
    const word = words[i]!;
    const next = words[i + 1];
    if (next && !vocabulary.has(word) && vocabulary.has(word + next)) {
      out.push(word + next);
      i++;
      continue;
    }
    let split = false;
    if (!vocabulary.has(word))
      for (let cut = 3; cut <= word.length - 3 && !split; cut++) {
        const [a, b] = [word.slice(0, cut), word.slice(cut)];
        if (vocabulary.has(a) && vocabulary.has(b)) {
          out.push(a, b);
          split = true;
        }
      }
    if (!split) out.push(word);
  }
  return out;
}
