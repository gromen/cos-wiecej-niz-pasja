/**
 * 404 („Spalony!”) copy, per language.
 */
import type { Lang } from './lang';
import { site, type FooterStrings } from './site';

export interface NotFoundStrings {
  meta: { title: string; description: string };
  eyebrow: string;
  /** Screen-reader prefix of the h1 („Błąd 404.”). */
  srPrefix: string;
  title: string;
  titleSub: string;
  lead: string;
  ctaHome: string;
  ctaCollection: string;
  /** Printed on the lost shirt's back. */
  shirtName: string;
  shirtNumber: string;
  sash: string;
  suggest: { kicker: string; title: string; number: string; post: string };
  footer: FooterStrings;
}

const pl: NotFoundStrings = {
  meta: {
    title: 'Spalony! Nie ma takiej strony (404) | Coś więcej niż pasja',
    description: 'Strona, której szukasz, nie istnieje albo zmieniła numer. Wróć do kolekcji meczowych koszulek Wisły Kraków.',
  },
  eyebrow: 'Błąd 404 · szatnia',
  srPrefix: 'Błąd 404.',
  title: 'Spalony!',
  titleSub: 'Tej koszulki nie ma w szatni',
  lead: 'Strona, której szukasz, nie istnieje albo zmieniła numer. Sędzia sprawdza powtórkę – a my wracamy do gry.',
  ctaHome: 'Wróć na stronę główną',
  ctaCollection: 'Przejrzyj kolekcję',
  shirtName: 'Zgubiona',
  shirtNumber: '404',
  sash: '★ spalony ★ powtórka VAR ★ wracamy do gry ',
  suggest: {
    kicker: 'Może szukasz…',
    title: 'Najnowsze w kolekcji',
    number: 'numer',
    post: 'Post #',
  },
  footer: site.pl.footer,
};

const en: NotFoundStrings = {
  meta: {
    title: 'Offside! Page not found (404) | Coś więcej niż pasja',
    description:
      'The page you’re after doesn’t exist or has changed its number. Head back to the collection of Wisła Kraków match shirts.',
  },
  eyebrow: 'Error 404 · Kit Room',
  srPrefix: 'Error 404.',
  title: 'Offside!',
  titleSub: 'This shirt isn’t in the Kit Room',
  lead: 'The page you’re after doesn’t exist or has changed its number. The ref’s checking the replay – and we’re back in play.',
  ctaHome: 'Back to the home page',
  ctaCollection: 'Browse the collection',
  shirtName: 'Lost',
  shirtNumber: '404',
  sash: '★ offside ★ VAR check ★ back in play ',
  suggest: {
    kicker: 'Perhaps you’re after…',
    title: 'Latest in the collection',
    number: 'number',
    post: 'Post #',
  },
  footer: site.en.footer,
};

export const notFound: Record<Lang, NotFoundStrings> = { pl, en };
