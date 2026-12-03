/**
 * Shared by the server (pre-folding `data-search` on cards) and the client runtime,
 * so both sides normalise text in exactly the same way.
 */

/** Letters that Unicode NFD does not decompose (ł, ø, đ…) – mapped by hand. */
const SPECIAL: Record<string, string> = { ł: 'l', ø: 'o', đ: 'd', ß: 'ss', æ: 'ae', œ: 'oe' };

/** Lowercase, strip diacritics, collapse whitespace: „Łobodziński” → „lobodzinski”. */
export const fold = (value: string): string =>
  value
    .toLowerCase()
    .replace(/[łøđßæœ]/g, (char) => SPECIAL[char] ?? char)
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/\s+/g, ' ')
    .trim();

/** Query → tokens; every token must match (name fragment, exact shirt number or season). */
export const tokenize = (query: string): string[] => fold(query).split(' ').filter(Boolean);

/**
 * A query that is exactly a season („2008/09”, „lata 70/80”, „2008”) shows that season. Otherwise
 * every token must match: four digits the first year of the season („iwan 2008”), other digits
 * only the shirt number, a token with a slash also a part of the season („iwan 70/80”),
 * anything else the name.
 *
 * `aliases` – folded localised names of the same season on non-Polish pages („1970s/80s”, „70s”);
 * a whole query equal to one, or a token with a digit inside one („iwan 1970s”), matches too.
 * Empty on Polish pages, where matching is exactly the rule above.
 */
export const matchesTokens = (
  tokens: readonly string[],
  haystack: string,
  number: number | null,
  season: string,
  aliases: readonly string[] = [],
): boolean => {
  const query = tokens.join(' ');
  if ((season !== '' && query === season) || aliases.includes(query)) return true;
  return tokens.every((token) =>
    /^\d+$/.test(token)
      ? number === Number(token) || (token.length === 4 && season.startsWith(token))
      : haystack.includes(token) ||
        (token.includes('/') && season.includes(token)) ||
        (/\d/.test(token) && aliases.some((alias) => alias.includes(token))),
  );
};
