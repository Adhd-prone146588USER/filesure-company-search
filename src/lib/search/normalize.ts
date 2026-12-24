/**
 * Words that describe the legal form, or are too common to identify anyone.
 * 517 of the 600 companies share a name with another once these are ignored.
 */
export const FILLER = new Set(["private", "limited", "india"]);

const SHORT_FORMS: Record<string, string> = { pvt: "private", p: "private", ltd: "limited" };

/** "Everline Foods (India) Pvt. Ltd." -> ["everline","foods","india","private","limited"] */
export function toWords(text: string): string[] {
  const words = text
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "") // accents
    .toLowerCase()
    .replace(/['’]/g, "")
    .split(/[^a-z0-9]+/)
    .filter(Boolean);
  // "p" only means "private" when it sits just before "limited": "(P) Ltd".
  return words.map((w, i) =>
    w === "p" && !/^(ltd|limited)$/.test(words[i + 1] ?? "") ? w : (SHORT_FORMS[w] ?? w),
  );
}

/** The words that actually identify a company. */
export const coreWords = (words: string[]) => words.filter((w) => !FILLER.has(w));

/** Company numbers compare on letters and digits only, in capitals. */
export const toNumber = (text: string) => text.toUpperCase().replace(/[^A-Z0-9]/g, "");

/** Folds spellings that sound alike, so "Zefirus" lines up with "Zephyrus". */
export const soundFold = (word: string) =>
  word
    .replace(/ph/g, "f")
    .replace(/w/g, "v")
    .replace(/ee|y/g, "i")
    .replace(/oo/g, "u")
    .replace(/(.)\1+/g, "$1");
