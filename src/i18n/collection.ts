/**
 * Collection page copy, per language (shape: CollectionStrings in
 * src/components/collection/strings.ts).
 */
import type { CollectionStrings } from '../components/collection/strings';
import type { Lang } from './lang';
import { site } from './site';

const pl: CollectionStrings = {
  lang: 'pl',
  meta: {
    title: 'Kolekcja – meczowe koszulki Wisły Kraków | Coś więcej niż pasja',
    description:
      'Wszystkie koszulki z kolekcji „Coś więcej niż pasja”: meczowe koszulki Wisły Kraków. Szukaj po zawodniku, sezonie, epoce, kolorze i statusie.',
  },
  skip: 'Przejdź do koszulek',
  masthead: {
    eyebrow: 'Wisła Kraków · meczowe koszulki',
    heading: 'Kolekcja',
    lead: 'Grane, przygotowane na mecz, podpisane. Każda wisi na swoim haku – z historią z szatni albo z trybun.',
    tally: 'Opisane: {described} · czeka na opis: {drafts}',
    countSuffix: 'w szatni',
    room: 'Szatnia',
    sash: '★ mecz po meczu ★ koszulka po koszulce ★ Biała Gwiazda ★ szatnia przy Reymonta ',
    sashPause: 'Pauza paska',
  },
  filters: {
    region: 'Filtrowanie kolekcji',
    search: 'Szukaj po zawodniku, numerze lub sezonie',
    searchPlaceholder: 'Zawodnik, numer, sezon…',
    close: 'Zamknij filtry',
    reset: 'Wyczyść',
    groups: { era: 'Epoka', kind: 'Rodzaj', color: 'Kolor', status: 'Status', options: 'Opcje' },
    unknownEra: 'Nieznany sezon',
    signed: 'Z autografem',
    described: 'Tylko opisane',
    sort: 'Sortuj',
    sortOptions: { newest: 'Najnowsze w kolekcji', number: 'Numer na plecach', season: 'Sezon' },
    activeCount: 'aktywne filtry',
  },
  quick: {
    all: 'Wszystkie filtry',
    allShort: 'Filtry',
    rail: 'Szybkie filtry',
    railShort: 'Szybkie filtry',
    clear: 'Wyczyść',
    prev: 'Przewiń filtry w lewo',
    next: 'Przewiń filtry w prawo',
    colorPrefix: 'Kolor:',
    signed: 'Z autografem',
    described: 'Opisane',
    decades: [
      { label: '2020s', eras: ['2020'] },
      { label: '2010s', eras: ['2010'] },
      { label: '2000s', eras: ['2000'] },
      { label: 'lata 70/80', eras: ['1970', '1980'] },
    ],
    kinds: [
      { label: 'Bramkarska', kind: 'goalkeeper' },
      { label: 'Okolicznościowa', kind: 'special' },
    ],
  },
  card: {
    draft: 'do uzupełnienia',
    signed: 'autograf',
    number: 'numer',
    unknownSeason: 'sezon ?',
    unknownPlayer: 'N.N.',
    unknownPlayerFull: 'Nieznany zawodnik',
    flip: 'Obróć koszulkę',
  },
  results: {
    heading: 'Koszulki w kolekcji',
    emptyTitle: 'Pusto na trybunie',
    emptyText: 'Żadna koszulka nie pasuje do wybranych filtrów.',
    emptyReset: 'Wyczyść filtry',
  },
  footer: {
    disclaimer: site.pl.disclaimer,
    instagram: 'Instagram',
    newTab: site.pl.newTab,
  },
  client: {
    lang: 'pl',
    forms: ['koszulka', 'koszulki', 'koszulek'],
    applyForms: ['koszulkę', 'koszulki', 'koszulek'],
    of: 'z',
    apply: 'Pokaż {n} {forms}',
    applyEmpty: 'Brak wyników',
    status: 'Wyniki: {n} {forms} z {total}.',
    statusAll: 'Wszystkie koszulki: {total}.',
    statusEmpty: 'Brak koszulek dla wybranych filtrów.',
  },
};

const en: CollectionStrings = {
  lang: 'en',
  meta: {
    title: 'Collection – Wisła Kraków match shirts | Coś więcej niż pasja',
    description:
      'Every shirt in the “Coś więcej niż pasja” collection: Wisła Kraków match shirts. Search by player, season, era, colour and status.',
  },
  skip: 'Skip to the shirts',
  masthead: {
    eyebrow: 'Wisła Kraków · match shirts',
    heading: 'Collection',
    lead: 'Match-worn, match-issued, signed. Each one hangs on its own peg – with a story from the dressing room or the stands.',
    tally: 'With a story: {described} · story to come: {drafts}',
    countSuffix: 'in the Kit Room',
    room: 'Kit Room',
    sash: '★ match by match ★ shirt by shirt ★ the White Star ★ the dressing room at Reymonta ',
    sashPause: 'Pause banner',
  },
  filters: {
    region: 'Filter the collection',
    search: 'Search by player, number or season',
    searchPlaceholder: 'Player, number, season…',
    close: 'Close filters',
    reset: 'Clear',
    groups: {
      era: 'Era',
      kind: 'Type',
      color: 'Colour',
      status: 'Status',
      options: 'Options',
    },
    unknownEra: 'Season unknown',
    signed: 'Signed',
    described: 'With a story only',
    sort: 'Sort by',
    sortOptions: {
      newest: 'Latest additions',
      number: 'Shirt number',
      season: 'Season',
    },
    activeCount: 'active filters',
  },
  quick: {
    all: 'All filters',
    allShort: 'Filters',
    rail: 'Quick filters',
    railShort: 'Quick filters',
    clear: 'Clear',
    prev: 'Scroll filters left',
    next: 'Scroll filters right',
    colorPrefix: 'Colour:',
    signed: 'Signed',
    described: 'With a story',
    decades: [
      { label: '2020s', eras: ['2020'] },
      { label: '2010s', eras: ['2010'] },
      { label: '2000s', eras: ['2000'] },
      { label: '1970s/80s', eras: ['1970', '1980'] },
    ],
    kinds: [
      { label: 'Goalkeeper', kind: 'goalkeeper' },
      { label: 'Special edition', kind: 'special' },
    ],
  },
  card: {
    draft: 'details to come',
    signed: 'signed',
    number: 'number',
    unknownSeason: 'season ?',
    unknownPlayer: 'Unknown',
    unknownPlayerFull: 'Unknown player',
    flip: 'Turn the shirt round',
  },
  results: {
    heading: 'Shirts in the collection',
    emptyTitle: 'Empty stands',
    emptyText: 'No shirt matches the filters you’ve chosen.',
    emptyReset: 'Clear filters',
  },
  footer: {
    disclaimer: site.en.disclaimer,
    instagram: 'Instagram',
    newTab: site.en.newTab,
  },
  client: {
    lang: 'en',
    forms: ['shirt', 'shirts', 'shirts'],
    applyForms: ['shirt', 'shirts', 'shirts'],
    of: 'of',
    apply: 'Show {n} {forms}',
    applyEmpty: 'No results',
    status: 'Showing {n} {forms} of {total}.',
    statusAll: 'Showing all {total} shirts.',
    statusEmpty: 'No shirts match the selected filters.',
  },
};

export const collection: Record<Lang, CollectionStrings> = { pl, en };
