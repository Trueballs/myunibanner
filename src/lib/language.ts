export type Lang = "en" | "no";

export const LANG_COOKIE = "lang";

/**
 * Decide the language for a visitor.
 * 1. A choice they made with the language switch (cookie) always wins.
 * 2. Otherwise their country from Vercel: Norway → Norwegian, UK and everywhere else → English.
 * 3. Without a country (e.g. local dev), fall back to the browser language.
 */
export function detectLanguage(opts: { cookie?: string; country?: string | null; acceptLanguage?: string | null }): Lang {
  if (opts.cookie === "no" || opts.cookie === "en") return opts.cookie;
  const country = opts.country?.toUpperCase();
  if (country) return country === "NO" ? "no" : "en";
  const first = opts.acceptLanguage?.split(",")[0]?.trim().toLowerCase() ?? "";
  return /^(nb|nn|no)\b/.test(first) ? "no" : "en";
}
