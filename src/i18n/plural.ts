/**
 * Plural helpers shared by the server and the client runtime (pure – no Astro imports).
 *
 * Every noun is given as three forms: [one, few, many] – Polish needs all three
 * („1 koszulka · 2–4 koszulki · 5+ koszulek”), English repeats the plural
 * (['shirt', 'shirts', 'shirts']). The form is picked through Intl.PluralRules of the
 * page language: 'one' → 0, 'few' → 1, anything else → 2.
 */
import { defaultLang, type Lang } from './lang';

export type PluralForms = readonly [one: string, few: string, many: string];

const rules = new Map<string, Intl.PluralRules>();
const rulesFor = (lang: string): Intl.PluralRules => {
  let rule = rules.get(lang);
  if (!rule) {
    rule = new Intl.PluralRules(lang);
    rules.set(lang, rule);
  }
  return rule;
};

/** Plural category of `n` in `lang` (Intl.PluralRules, cached per language). */
export const pluralCategory = (n: number, lang: Lang | string = defaultLang): Intl.LDMLPluralRule =>
  rulesFor(lang).select(n);

/** Index into a [one, few, many] triple. */
export const pluralIndex = (n: number, lang: Lang | string = defaultLang): 0 | 1 | 2 => {
  const category = pluralCategory(n, lang);
  return category === 'one' ? 0 : category === 'few' ? 1 : 2;
};

export const plural = (n: number, forms: PluralForms, lang: Lang | string = defaultLang): string =>
  forms[pluralIndex(n, lang)];
