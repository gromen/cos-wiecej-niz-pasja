/**
 * Localised routes. Polish (default) pages live at the root, English ones under /en/
 * with translated section slugs:
 *
 *   /                  ↔ /en/
 *   /kolekcja/         ↔ /en/collection/
 *   /kolekcja/<id>/    ↔ /en/collection/<id>/
 *   /polityka-prywatnosci/ ↔ /en/privacy/
 *   /404               ↔ /en/404
 *
 * Pure module (no Astro imports) – usable from components and client scripts alike.
 */
import { defaultLang, langs, type Lang } from './lang';

/** Translated first path segment per section; anything not listed keeps its segment. */
const sections = {
  collection: { pl: 'kolekcja', en: 'collection' },
  privacy: { pl: 'polityka-prywatnosci', en: 'privacy' },
} as const satisfies Record<string, Record<Lang, string>>;

type Section = keyof typeof sections;

/** URL prefix of a language: '' for the default locale, '/en' otherwise. */
export const langPrefix = (lang: Lang): string => (lang === defaultLang ? '' : `/${lang}`);

/** Language of a path or URL – from its prefix (/en/…), the default locale otherwise. */
export const getLang = (url: URL | string): Lang => {
  const path = typeof url === 'string' ? splitPath(url).path : url.pathname;
  const first = path.split('/')[1] ?? '';
  return langs.find((lang) => lang !== defaultLang && lang === first) ?? defaultLang;
};

/** Path → { path, suffix } where suffix is the „?query#hash” part (possibly empty). */
const splitPath = (value: string): { path: string; suffix: string } => {
  const match = /^([^?#]*)(.*)$/s.exec(value);
  return { path: match?.[1] ?? '', suffix: match?.[2] ?? '' };
};

const sectionOf = (segment: string, lang: Lang): Section | undefined =>
  (Object.keys(sections) as Section[]).find((key) => sections[key][lang] === segment);

/**
 * The same page in another language. Accepts a path in either language (with an optional
 * query / hash, which is kept) and returns its counterpart in `targetLang`:
 * alternatePath('/kolekcja/12-iwan/?q=x', 'en') → '/en/collection/12-iwan/?q=x'.
 * Absolute URLs keep their origin.
 */
export const alternatePath = (currentPath: string, targetLang: Lang): string => {
  const origin = /^[a-z][a-z\d+.-]*:\/\/[^/]+/i.exec(currentPath)?.[0] ?? '';
  const { path, suffix } = splitPath(currentPath.slice(origin.length));
  const sourceLang = getLang(path || '/');
  const prefix = langPrefix(sourceLang);
  // Path without the language prefix, always starting with „/”.
  const bare = (prefix && path.startsWith(prefix) ? path.slice(prefix.length) : path) || '/';
  const segments = bare.split('/');
  const section = sectionOf(segments[1] ?? '', sourceLang);
  if (section) segments[1] = sections[section][targetLang];
  const translated = segments.join('/');
  const targetPrefix = langPrefix(targetLang);
  // „/en” + „/” → „/en/” (the English home keeps its trailing slash).
  const result = translated === '/' ? `${targetPrefix}/` : `${targetPrefix}${translated}`;
  return `${origin}${result}${suffix}`;
};

/** Named pages, so components never hard-code a slug. */
export const routes = {
  home: (lang: Lang): string => `${langPrefix(lang)}/`,
  collection: (lang: Lang): string => `${langPrefix(lang)}/${sections.collection[lang]}/`,
  shirt: (id: string, lang: Lang): string =>
    `${langPrefix(lang)}/${sections.collection[lang]}/${id}/`,
  /** The collection filtered through the search field (see collection/search.ts). */
  collectionSearch: (query: string, lang: Lang): string =>
    `${routes.collection(lang)}?q=${encodeURIComponent(query)}`,
  notFound: (lang: Lang): string => `${langPrefix(lang)}/404`,
  privacy: (lang: Lang): string => `${langPrefix(lang)}/${sections.privacy[lang]}/`,
} as const;

/**
 * RegExp source matching a shirt page in any language, the id in group 1:
 * ^(?:/kolekcja|/en/collection)/([^/]+)/$ – for inline scripts that cannot import this module.
 */
export const shirtPathPattern: string = `^(?:${langs
  .map((lang) => routes.collection(lang).slice(0, -1))
  .join('|')})/([^/]+)/$`;
