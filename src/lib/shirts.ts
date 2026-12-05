import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n/lang';
import { routes } from '../i18n/routes';

export type ShirtEntry = CollectionEntry<'shirts'>;
export type ShirtData = ShirtEntry['data'];
export type { Lang };

/** Body + trim colours for the SVG placeholder (until real photos arrive). */
export const shirtPalette: Record<ShirtData['color'], { body: string; trim: string }> = {
  red: { body: '#c6102e', trim: '#fafafa' },
  white: { body: '#f2f2ef', trim: '#c6102e' },
  blue: { body: '#1f4fa3', trim: '#fafafa' },
  green: { body: '#3fae4f', trim: '#fafafa' },
  yellow: { body: '#e8d21d', trim: '#0d314f' },
  orange: { body: '#f08a1c', trim: '#0d314f' },
  other: { body: '#2a2f36', trim: '#fafafa' },
};

export const kindLabel: Record<ShirtData['kind'], Record<Lang, string>> = {
  home: { pl: 'domowa', en: 'home' },
  away: { pl: 'wyjazdowa', en: 'away' },
  third: { pl: 'trzeci komplet', en: 'third' },
  goalkeeper: { pl: 'bramkarska', en: 'goalkeeper' },
  special: { pl: 'okolicznościowa', en: 'special edition' },
  unknown: { pl: 'do ustalenia', en: 'TBC' },
};

export const statusLabel: Record<ShirtData['status'], Record<Lang, string>> = {
  'match-worn': { pl: 'meczowa – grana', en: 'match-worn' },
  'match-issued': { pl: 'meczowa – przygotowana', en: 'match-issued' },
  unconfirmed: { pl: 'niepotwierdzona', en: 'unconfirmed' },
};

export const colorLabel: Record<ShirtData['color'], Record<Lang, string>> = {
  red: { pl: 'czerwona', en: 'red' },
  white: { pl: 'biała', en: 'white' },
  blue: { pl: 'niebieska', en: 'blue' },
  green: { pl: 'zielona', en: 'green' },
  yellow: { pl: 'żółta', en: 'yellow' },
  orange: { pl: 'pomarańczowa', en: 'orange' },
  other: { pl: 'inna', en: 'other' },
};

export const lastName = (player: string): string => player.split(' ').at(-1) ?? player;

/** Everything before the surname („” for single-name players). */
export const firstName = (player: string): string => player.split(' ').slice(0, -1).join(' ');

/** Shared view-transition name for the shirt visual (card ↔ detail page). */
export const shirtTransitionName = (id: string): string => `shirt-${id}`;

let shirtsPromise: Promise<ShirtEntry[]> | undefined;

/**
 * Real entries first (newest IG post first), then placeholders in wall order. Loaded and
 * checked once per build (see assertTranslations).
 */
export const getShirts = (): Promise<ShirtEntry[]> => (shirtsPromise ??= loadShirts());

const loadShirts = async (): Promise<ShirtEntry[]> => {
  const all = await getCollection('shirts');
  assertTranslations(all);
  return all.sort((a, b) => {
    if (a.data.draft !== b.data.draft) return a.data.draft ? 1 : -1;
    if (!a.data.draft) return (b.data.igPost ?? 0) - (a.data.igPost ?? 0);
    const wa = a.data.wall ?? { row: 0, col: 0 };
    const wb = b.data.wall ?? { row: 0, col: 0 };
    return wa.row - wb.row || wa.col - wb.col;
  });
};

/**
 * Build-time guard for the English pages: every published shirt's story / match needs an `en`
 * text, and every competition an English label – otherwise the build fails, listing the ids,
 * instead of quietly showing Polish on /en/.
 */
const assertTranslations = (entries: ShirtEntry[]): void => {
  const published = entries.filter((entry) => !entry.data.draft);
  const missing = (pick: (data: ShirtData) => { pl: string; en?: string } | undefined): string[] =>
    published.filter(({ data }) => pick(data) && !pick(data)?.en).map(({ id }) => id);
  const problems = [
    [missing((data) => data.story), 'story.en'],
    [missing((data) => data.match), 'match.en'],
    [
      published
        .filter(({ data }) => data.competition !== undefined && !competitionLabels[data.competition]?.en)
        .map(({ id, data }) => `${id} („${data.competition}”)`),
      'an EN label in competitionLabels (src/lib/shirts.ts)',
    ],
  ] as const;
  const report = problems
    .filter(([ids]) => ids.length > 0)
    .map(([ids, what]) => `  missing ${what}: ${ids.join(', ')}`);
  if (report.length > 0) {
    throw new Error(`Untranslated shirts in src/content/shirts.json:\n${report.join('\n')}`);
  }
};

export const shirtHref = (id: string, lang: Lang): string => routes.shirt(id, lang);

/** One name per season: the „Sezony” stops group by it and the collection search matches it. */
export const seasonKey = ({ season, seasonStart }: ShirtData): string =>
  season || (seasonStart === undefined ? '' : String(seasonStart));

/**
 * The collection filtered to one season (through the search field, see search.ts). Searches for
 * the season's label in that language („lata 70/80” → EN „1970s/80s”), which its search matches.
 */
export const collectionSeasonHref = (key: string, lang: Lang): string =>
  routes.collectionSearch(seasonLabel(key, lang), lang);

/** A localised text field of a shirt (`story`, `match`), falling back to Polish. */
export const localized = (field: { pl: string; en?: string } | undefined, lang: Lang): string | undefined =>
  field ? (field[lang] ?? field.pl) : undefined;

/**
 * Competition names as stored in shirts.json (Polish) → per-language label.
 * Unknown values fall back to the stored text.
 */
const competitionLabels: Record<string, Record<Lang, string>> = {
  Ekstraklasa: { pl: 'Ekstraklasa', en: 'Ekstraklasa' },
  'PKO Ekstraklasa': { pl: 'PKO Ekstraklasa', en: 'PKO Ekstraklasa' },
  'Lotto Ekstraklasa': { pl: 'Lotto Ekstraklasa', en: 'Lotto Ekstraklasa' },
  'T-Mobile Ekstraklasa': { pl: 'T-Mobile Ekstraklasa', en: 'T-Mobile Ekstraklasa' },
  'Orange Ekstraklasa': { pl: 'Orange Ekstraklasa', en: 'Orange Ekstraklasa' },
  'Idea Ekstraklasa': { pl: 'Idea Ekstraklasa', en: 'Idea Ekstraklasa' },
  'I liga': { pl: 'I liga', en: 'I liga' },
  'Fortuna 1 Liga': { pl: 'Fortuna 1 Liga', en: 'Fortuna 1 Liga' },
  'Betclic 1 Liga': { pl: 'Betclic 1 Liga', en: 'Betclic 1 Liga' },
  'Betclic 3 Liga': { pl: 'Betclic 3 Liga', en: 'Betclic 3 Liga' },
  'Puchar Polski': { pl: 'Puchar Polski', en: 'Polish Cup' },
  'Fortuna Puchar Polski': { pl: 'Fortuna Puchar Polski', en: 'Fortuna Polish Cup' },
  'Remes Puchar Polski': { pl: 'Remes Puchar Polski', en: 'Remes Polish Cup' },
  'STS Puchar Polski': { pl: 'STS Puchar Polski', en: 'STS Polish Cup' },
  'Superpuchar Polski': { pl: 'Superpuchar Polski', en: 'Polish Super Cup' },
  'el. Ligi Mistrzów': { pl: 'el. Ligi Mistrzów', en: 'Champions League qualifier' },
  'Mecz towarzyski': { pl: 'Mecz towarzyski', en: 'Friendly' },
  'Mecz retro Wisła – Chelsea': { pl: 'Mecz retro Wisła – Chelsea', en: 'Wisła – Chelsea retro match' },
  'Wisła Royal Day': { pl: 'Wisła Royal Day', en: 'Wisła Royal Day' },
  'Gwiazdy dla Białej Gwiazdy': { pl: 'Gwiazdy dla Białej Gwiazdy', en: 'Stars for the White Star (charity match)' },
  'Mecz o Puchar Henryka Reymana': {
    pl: 'Mecz o Puchar Henryka Reymana',
    en: 'Henryk Reyman Cup match',
  },
};

export function competitionLabel(value: string, lang: Lang): string;
export function competitionLabel(value: string | undefined, lang: Lang): string | undefined;
export function competitionLabel(value: string | undefined, lang: Lang): string | undefined {
  return value === undefined ? undefined : (competitionLabels[value]?.[lang] ?? value);
}

/** Season names that are words, not years („lata 70/80”) → per-language label. */
const seasonLabels: Record<string, Record<Lang, string>> = {
  'lata 70/80': { pl: 'lata 70/80', en: '1970s/80s' },
};

/** Display text of a season („2008/09” stays as is; „lata 70/80” → EN „1970s/80s”). */
export function seasonLabel(season: string, lang: Lang): string;
export function seasonLabel(season: string | undefined, lang: Lang): string | undefined;
export function seasonLabel(season: string | undefined, lang: Lang): string | undefined {
  return season === undefined ? undefined : (seasonLabels[season]?.[lang] ?? season);
}

/** Extra names the collection search accepts for a worded season, per language (besides its label). */
const seasonAliases: Record<string, Partial<Record<Lang, string[]>>> = {
  'lata 70/80': { en: ['1970s', '1980s', '70s/80s', '70s', '80s', '1970s/1980s'] },
};

/**
 * What the collection search should also match for a shirt in a non-Polish page: the localised
 * season label (+ aliases) and the localised competition. Empty in Polish, so the Polish search
 * (season key + player name) is untouched; the Polish season key keeps working in every language.
 */
export const searchExtras = (
  { season, competition }: Pick<ShirtData, 'season' | 'competition'>,
  lang: Lang,
): { seasons: string[]; text: string } => {
  if (lang === 'pl') return { seasons: [], text: '' };
  const label = season ? seasonLabel(season, lang) : undefined;
  const aliases = (season && seasonAliases[season]?.[lang]) || [];
  const seasons = [...new Set([label, ...aliases])].filter((name): name is string => Boolean(name) && name !== season);
  return { seasons, text: competitionLabel(competition, lang) ?? '' };
};
