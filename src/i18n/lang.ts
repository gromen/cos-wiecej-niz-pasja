/**
 * Site languages. Polish is the default locale and lives at the root (no prefix);
 * English lives under /en/ (see astro.config.mjs `i18n`).
 * Pure module (no Astro imports) – safe to use from client scripts.
 */
export const langs = ['pl', 'en'] as const;
export type Lang = (typeof langs)[number];
export const defaultLang: Lang = 'pl';

export const isLang = (value: unknown): value is Lang => langs.includes(value as Lang);

/** Language metadata for <html lang>, og:locale, hreflang and a language switcher. */
export const languages: Record<Lang, { short: string; name: string; hreflang: string; ogLocale: string }> = {
  pl: { short: 'PL', name: 'Polski', hreflang: 'pl', ogLocale: 'pl_PL' },
  en: { short: 'EN', name: 'English', hreflang: 'en', ogLocale: 'en_GB' },
};
