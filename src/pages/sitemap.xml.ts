/**
 * /sitemap.xml – every indexable page in every language with its hreflang alternates. Hand-made
 * because the section slugs are translated (/kolekcja/ ↔ /en/collection/), which
 * @astrojs/sitemap cannot pair up. Drafts are noindex, so they stay out.
 */
import type { APIRoute } from 'astro';
import { defaultLang, languages, langs, type Lang } from '../i18n/lang';
import { routes } from '../i18n/routes';
import { getShirts } from '../lib/shirts';

export const GET: APIRoute = async ({ site }) => {
  const shirts = (await getShirts()).filter(({ data }) => !data.draft);
  const pages: ((lang: Lang) => string)[] = [
    routes.home,
    routes.collection,
    ...shirts.map(({ id }) => (lang: Lang) => routes.shirt(id, lang)),
    routes.privacy,
  ];
  // Ids and slugs are plain ASCII and `new URL` escapes the rest, so no XML escaping is needed.
  const url = (path: string): string => new URL(path, site).href;
  const entries = pages.flatMap((page) => {
    const alternates = [
      ...langs.map((lang) => [languages[lang].hreflang, page(lang)] as const),
      ['x-default', page(defaultLang)] as const,
    ].map(([hreflang, path]) => `    <xhtml:link rel="alternate" hreflang="${hreflang}" href="${url(path)}"/>`);
    return langs.map((lang) => ['  <url>', `    <loc>${url(page(lang))}</loc>`, ...alternates, '  </url>'].join('\n'));
  });
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...entries,
    '</urlset>',
    '',
  ].join('\n');
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
