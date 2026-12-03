/**
 * Text handling for the universal search.
 *
 * Everything here runs on the server (the search API) and is deliberately
 * dependency-free: no search engine, no embeddings, no paid service. The goal
 * is honest recall on short, messy, multilingual queries — not a semantic
 * model pretending to be one.
 */

/** Latin + CJK aware normalisation. */
export function normalize(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[’'`´]/g, "")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    // `1.5hp` has to become `1 5 hp`, otherwise the horsepower never matches.
    .replace(/(\d)([a-z])/g, "$1 $2")
    .replace(/([a-z])(\d)/g, "$1 $2")
    // The trade writes it three ways. One token means one match.
    .replace(/\bair[\s-]?cond\b/g, "aircon")
    .replace(/\bair[\s-]?con\b/g, "aircon")
    .replace(/\bair-?conditioner\b/g, "aircon")
    .replace(/\s+/g, " ")
    .trim();
}

const CJK = /[\u3400-\u9fff\uf900-\ufaff\u3040-\u30ff\uac00-\ud7af]/;

/**
 * Tokens for indexing and matching.
 *
 * CJK is indexed as single characters plus bigrams, because Chinese has no
 * spaces and a whole-phrase match would miss `空调不冷` vs `空调冷气不足`.
 */
export function tokenize(input: string): string[] {
  const text = normalize(input);
  if (!text) return [];

  const tokens: string[] = [];
  for (const chunk of text.split(" ")) {
    if (!chunk) continue;
    if (!CJK.test(chunk)) {
      tokens.push(chunk);
      continue;
    }

    const chars = [...chunk];
    // Characters carry recall, bigrams carry precision, and a short whole chunk
    // carries the phrase. All three are kept; the scorer weights single
    // characters down so `不` alone cannot outrank `不冷`.
    for (const char of chars) {
      if (char.trim()) tokens.push(char);
    }
    for (let i = 0; i < chars.length - 1; i += 1) {
      tokens.push(chars[i] + chars[i + 1]);
    }
    if (chars.length <= 6 && chars.length > 2) tokens.push(chunk);
  }
  return tokens;
}

/** Levenshtein distance, capped so a long word cannot scan forever. */
export function editDistance(a: string, b: string, cap = 2): number {
  if (a === b) return 0;
  if (Math.abs(a.length - b.length) > cap) return cap + 1;

  let previous = Array.from({ length: b.length + 1 }, (_, index) => index);
  for (let i = 1; i <= a.length; i += 1) {
    const current = [i];
    let rowBest = i;
    for (let j = 1; j <= b.length; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      const value = Math.min(
        previous[j] + 1,
        current[j - 1] + 1,
        previous[j - 1] + cost,
      );
      current.push(value);
      rowBest = Math.min(rowBest, value);
    }
    if (rowBest > cap) return cap + 1;
    previous = current;
  }
  return previous[b.length];
}

/**
 * Does a query token match an indexed term?
 *
 * Exact, then prefix (people type `instal` and expect `installation`), then a
 * small edit budget that scales with length so `sevicing` still finds
 * `servicing` without `cat` matching everything.
 */
export function termMatches(queryToken: string, term: string): number {
  if (queryToken === term) return 1;
  if (queryToken.length < 2) return 0;

  const isCjk = CJK.test(queryToken);
  if (isCjk) return queryToken === term ? 1 : 0;

  if (term.startsWith(queryToken) && queryToken.length >= 3) return 0.85;
  if (queryToken.length >= 5) {
    const budget = queryToken.length >= 9 ? 2 : 1;
    const distance = editDistance(queryToken, term, budget);
    if (distance <= budget) return 0.7;
  }
  return 0;
}

/** True when a normalised text contains an alias, aware of CJK word boundaries. */
export function containsAlias(haystack: string, alias: string): boolean {
  if (!alias) return false;
  if (CJK.test(alias)) return haystack.includes(alias);
  return ` ${haystack} `.includes(` ${alias} `);
}

/** Single CJK character — a weak signal, weighted down in the scorer. */
export function isSingleCjk(term: string): boolean {
  return term.length === 1 && CJK.test(term);
}

/** True when the text contains the phrase, on word boundaries where possible. */
export function containsPhrase(haystack: string, needle: string): boolean {
  if (!needle) return false;
  return containsAlias(haystack, needle);
}

export function truncate(input: string, max: number): string {
  const text = input.replace(/\s+/g, " ").trim();
  if (text.length <= max) return text;
  return `${text.slice(0, max - 1).replace(/[,;:\s]+$/, "")}…`;
}
