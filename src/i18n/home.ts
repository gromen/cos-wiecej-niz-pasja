/**
 * Home page copy. Some strings depend on the collection (count, season range), so each
 * language is a builder taking that context; `HomeStrings` is the Polish builder's result,
 * which the English one must match exactly.
 */
import type { Lang } from './lang';
import { plural, pluralCategory, type PluralForms } from './plural';
import { BRAND, site } from './site';

export interface HomeContext {
  /** Shirts in the collection (drafts included). */
  total: number;
  /** Raw `season` of the oldest / newest dated real shirt („lata 70/80”, „2026/27”). */
  oldest: string;
  newest: string;
}

export interface FeaturedPick {
  id: string;
  /** Verbatim fragment of the story in the page language (Featured falls back to the full story). */
  quote: string;
}

/** „lata 70/80” → „70/80” (short form for the stats); a plain season stays as is. */
const plSeasonShort = (season: string): string => season.replace(/^lata\s+/i, '');
/** Genitive for „od …”: „lata 70/80” → „lat 70/80”, „1987/88” → „sezonu 1987/88”. */
const plFromSeason = (season: string): string =>
  /^lata\s/i.test(season) ? `lat ${plSeasonShort(season)}` : `sezonu ${season}`;
/** Accusative plural of „koszulka” after a verb (1 koszulkę, 2–4 koszulki, 5+ koszulek). */
const plShirtsAcc: PluralForms = ['koszulkę', 'koszulki', 'koszulek'];

const pl = ({ total, oldest, newest }: HomeContext) => ({
  meta: {
    title: 'Coś więcej niż pasja – kolekcja meczowych koszulek Wisły Kraków',
    description: `${total} meczowych koszulek Wisły Kraków – od ${plFromSeason(oldest)} po sezon ${newest}. Historie, mecze i autografy z kolekcji @cos_wiecej_niz_pasja.`,
  },
  kickoff: {
    title: 'Coś więcej niż pasja',
    words: ['COŚ', 'WIĘCEJ', 'NIŻ', 'PASJA'],
    eyebrow: 'Wisła Kraków · kolekcja meczowych koszulek',
    sash: '★ Biała Gwiazda ★ mecz po meczu ★ koszulka po koszulce',
  },
  counter: {
    title: '{n} meczowych koszulek Białej Gwiazdy',
    label: 'meczowych koszulek',
    labelStrong: 'Białej Gwiazdy',
  },
  terrace: {
    title: 'Na trybunie: nazwiska z kolekcji',
    pause: 'Pauza animacji',
  },
  szatnia: {
    kicker: 'Prosto z wieszaka',
    title: 'Szatnia',
    hintPointer: 'Przeciągnij wieszak · najedź, by odwrócić →',
    hintTouch: 'Przesuń w bok →',
    stripLabel: 'Wieszak z koszulkami – strzałki przechodzą między koszulkami',
    number: 'numer',
    tagNo: 'Nr',
    open: 'zobacz koszulkę',
  },
  seasons: {
    flipKicker: 'Od lat 70/80 do dziś',
    title: 'Sezony',
    kicker: 'Oś czasu kolekcji',
    hint: 'Przesuń w bok →',
    approxPrefix: 'lata',
    /** Big label of an approximate season („70/80”); the prefix is printed separately. */
    approxBig: (digits: string): string => digits,
    number: 'numer',
    open: 'Zobacz koszulkę',
    navLabel: 'Skocz do sezonu',
    stopLabel: 'Sezon',
    prev: 'Poprzedni sezon',
    next: 'Następny sezon',
    /** Link to the filtered collection when a season has more shirts than its stop shows (n ≥ 3). */
    allInSeason: (n: number): string =>
      pluralCategory(n, 'pl') === 'few' ? `Wszystkie ${n} koszulki z sezonu` : `Wszystkie ${n} koszulek z sezonu`,
  },
  collectionLink: 'Zobacz całą kolekcję',
  /** Second CTA – distinct label so the two links aren't announced identically. `{n}` = count. */
  collectionLinkBrowse: `Przeglądaj wszystkie {n} ${plural(total, plShirtsAcc, 'pl')}`,
  featured: {
    kicker: 'Z gabloty',
    title: 'Wybrane eksponaty',
    lead: 'Cztery koszulki, cztery historie – od najstarszej i najbardziej zagadkowej po mecz pełen wspomnień.',
    number: 'numer',
    post: 'Post #',
    more: 'Poznaj historię',
    signed: 'z autografem',
  },
  /*
   * PLACEHOLDER – „O kolekcjonerze”. Draft based on the Instagram bio; Kamil should
   * replace it with his own words (and confirm the goal and the Socios mention).
   */
  about: {
    kicker: 'O kolekcjonerze',
    title: 'Cześć, tu Kamil',
    paragraphs: [
      'Kolekcja poświęcona głównie meczowym koszulkom Wisły Kraków.',
      'Zbieram koszulki grane i przygotowane na mecze – od legend sprzed dekad po zawodników obecnej kadry. Każda ma swój numer, sezon i historię, którą staram się udokumentować. Część wciąż czeka na rozwikłanie – jeśli coś wiesz, napisz.',
      'Członek Socios Wisła – bo Wisła to coś więcej niż klub.',
    ],
    wanted: {
      lead: 'Kolekcja wciąż rośnie, a ja dalej szukam koszulek, których jeszcze w niej brakuje. Jeśli masz meczówkę Wisły, której tu nie ma – odezwij się na',
      instagram: 'Instagramie',
      or: 'albo napisz na',
      newTab: site.pl.newTab,
    },
    stats: {
      count: 'koszulek w kolekcji',
      goalLabel: 'cel',
      goal: 120,
      goalPrefix: '',
      goalSuffix: '+',
      rangeLabel: 'zakres sezonów',
      range: `${plSeasonShort(oldest)} → ${newest}`,
    },
  },
  follow: {
    kicker: 'Śledź kolekcję',
    title: 'Śledź kolekcję w mediach społecznościowych',
    newTab: site.pl.newTab,
    sash: '★ @cos_wiecej_niz_pasja ★ nowe eksponaty na bieżąco',
    instagram: 'Instagram',
    facebook: 'Facebook',
    x: 'X',
    /** Visible handle next to the Facebook link (the page's name). */
    facebookHandle: BRAND,
  },
  footer: site.pl.footer,
  /** Pull-quotes must be verbatim fragments of story.pl (Featured falls back to the full story). */
  picks: [
    { id: '87-iwan-7', quote: 'Najstarsza i najbardziej kontrowersyjna koszulka w kolekcji – z podpisem śp. Andrzeja Iwana.' },
    { id: '91-letkiewicz-28', quote: 'Przy jej przesyłce była mała afera z Pocztą Polską – ale finalnie wszystko skończyło się dobrze.' },
    { id: '89-buksa-44', quote: 'Aleksander nie był jeszcze pełnoletni, więc nie mógł grać w koszulce z logo bukmachera LV BET – stąd napis „Łączy nas pasja”.' },
    { id: '93-iliev-77', quote: 'na boisku zobaczyłem piłkarzy, których grą zachwycałem się jako dziecko, a później nastolatek przed telewizorem.' },
  ] as FeaturedPick[],
});

export type HomeStrings = ReturnType<typeof pl>;

/** „lata 70/80” → „70s/80s” (short form for the stats); a plain season stays as is. */
const enSeasonShort = (season: string): string =>
  /^lata\s/i.test(season) ? plSeasonShort(season).replace(/(\d{2})(?=\/|$)/g, '$1s') : season;
/** For „from …”: „lata 70/80” → „the 1970s/80s”, „1987/88” → „the 1987/88 season”. */
const enFromSeason = (season: string): string =>
  /^lata\s/i.test(season) ? `the 19${enSeasonShort(season)}` : `the ${season} season`;
const enShirtsAcc: PluralForms = ['shirt', 'shirts', 'shirts'];

const en = (ctx: HomeContext): HomeStrings => {
  const { total, oldest, newest } = ctx;
  return {
    meta: {
      title: 'Coś więcej niż pasja – a collection of Wisła Kraków match shirts',
      description: `${total} Wisła Kraków match shirts – from ${enFromSeason(oldest)} to the ${newest} season. Stories, matches and autographs from the @cos_wiecej_niz_pasja collection.`,
    },
    kickoff: {
      title: BRAND,
      /* The brand stays in Polish – the eyebrow carries the gloss. */
      words: ['COŚ', 'WIĘCEJ', 'NIŻ', 'PASJA'],
      eyebrow: 'Wisła Kraków · match shirts · More than a passion',
      sash: '★ The White Star ★ match by match ★ shirt by shirt',
    },
    counter: {
      title: '{n} match shirts of the White Star',
      label: 'match shirts of',
      labelStrong: 'the White Star',
    },
    terrace: {
      title: 'On the terraces: names from the collection',
      pause: 'Pause banner',
    },
    szatnia: {
      kicker: 'Fresh off the rail',
      title: 'Kit Room',
      hintPointer: 'Drag the rail · hover to turn a shirt →',
      hintTouch: 'Swipe →',
      stripLabel: 'Rail of shirts – arrow keys move between shirts',
      number: 'number',
      tagNo: 'No.',
      open: 'view shirt',
    },
    seasons: {
      flipKicker: 'From the 1970s/80s to today',
      title: 'Seasons',
      kicker: 'The collection’s timeline',
      hint: 'Swipe →',
      /* English needs no prefix: „70s/80s” reads on its own. */
      approxPrefix: '',
      approxBig: (digits: string): string => digits.replace(/(\d{2})/g, '$1s'),
      number: 'number',
      open: 'View shirt',
      navLabel: 'Jump to season',
      stopLabel: 'Season',
      prev: 'Previous season',
      next: 'Next season',
      allInSeason: (n: number): string => `All ${n} ${plural(n, enShirtsAcc, 'en')} from this season`,
    },
    collectionLink: 'See the whole collection',
    collectionLinkBrowse: `Browse all {n} ${plural(total, enShirtsAcc, 'en')}`,
    featured: {
      kicker: 'From the display case',
      title: 'Selected exhibits',
      lead: 'Four shirts, four stories – from the oldest and most mysterious to a match full of memories.',
      number: 'number',
      post: 'Post #',
      more: 'Read the story',
      signed: 'signed',
    },
    /*
     * PLACEHOLDER – „About the collector”. Draft based on the Instagram bio; Kamil should
     * replace it with his own words (and confirm the goal and the Socios mention).
     */
    about: {
      kicker: 'About the collector',
      title: 'Hi, I’m Kamil',
      paragraphs: [
        'A collection devoted mainly to Wisła Kraków match shirts.',
        'I collect match-worn and match-issued shirts – from legends of decades past to players in the current squad. Each one has its number, its season and a story I try to document. Some are still a mystery – if you know something, get in touch.',
        'Member of Socios Wisła – because Wisła is more than a club.',
      ],
      wanted: {
        lead: 'The collection keeps growing, and I’m still hunting for the shirts it’s missing. If you have a Wisła match shirt that isn’t here, get in touch on',
        instagram: 'Instagram',
        or: 'or email',
        newTab: site.en.newTab,
      },
      stats: {
        count: 'shirts in the collection',
        goalLabel: 'target',
        goal: 120,
        goalPrefix: '',
        goalSuffix: '+',
        rangeLabel: 'seasons covered',
        range: `${enSeasonShort(oldest)} → ${newest}`,
      },
    },
    follow: {
      kicker: 'Follow the collection',
      title: 'Follow the collection on social media',
      newTab: site.en.newTab,
      sash: '★ @cos_wiecej_niz_pasja ★ new exhibits as they arrive',
      instagram: 'Instagram',
      facebook: 'Facebook',
      x: 'X',
      facebookHandle: BRAND,
    },
    footer: site.en.footer,
    /** Pull-quotes must be verbatim fragments of story.en (Featured falls back to the full story). */
    picks: [
      { id: '87-iwan-7', quote: 'The oldest and most controversial shirt in the collection – signed by the late Andrzej Iwan.' },
      { id: '91-letkiewicz-28', quote: 'Its delivery caused a small drama with the Polish Post – but it all ended well.' },
      { id: '89-buksa-44', quote: 'Aleksander was not yet 18, so he could not wear a shirt with the LV BET bookmaker logo – hence the “Łączy nas pasja” (“Passion unites us”) print.' },
      { id: '93-iliev-77', quote: 'on the pitch I saw players I admired as a kid and later as a teenager in front of the TV.' },
    ],
  };
};

export const home: Record<Lang, (ctx: HomeContext) => HomeStrings> = { pl, en };
