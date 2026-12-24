import { toNumber, toWords } from "./normalize.ts";

/** Longer than any real name (the longest here is under 50 characters). */
export const MAX_QUERY_LENGTH = 120;

export type Query =
  | { kind: "empty" }
  | { kind: "unusable" } // only punctuation or symbols
  | { kind: "too-long"; length: number }
  | { kind: "number"; text: string }
  | { kind: "name"; words: string[] };

const FULL_NUMBER = /\b[LU]\d{5}[A-Z]{2}\d{4}[A-Z]{3}\d{6}\b/i;

/** Decides what the person is trying to look up. */
export function classify(input: string): Query {
  const text = input.trim();
  if (!text) return { kind: "empty" };

  // A full number wins even when it is buried in pasted text.
  const pasted = text.match(FULL_NUMBER);
  if (pasted) return { kind: "number", text: toNumber(pasted[0]) };

  if (text.length > MAX_QUERY_LENGTH) return { kind: "too-long", length: text.length };

  const compact = toNumber(text);
  if (!compact) return { kind: "unusable" };
  const digits = compact.replace(/\D/g, "").length;
  const mostlyDigits = digits >= 4 && digits * 2 >= compact.length;
  if (mostlyDigits || /^[LU]\d+$/.test(compact)) return { kind: "number", text: compact };

  const words = toWords(text);
  return words.length ? { kind: "name", words } : { kind: "unusable" };
}
