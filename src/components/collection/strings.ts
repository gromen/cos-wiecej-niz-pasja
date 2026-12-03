/**
 * Shape of every user-facing string on the collection page.
 * The copy itself lives in src/i18n/collection.ts (one object per language).
 */
import type { Lang } from '../../i18n/lang';
import type { PluralForms } from '../../i18n/plural';

/** Strings the client runtime needs; serialised into `data-strings` on the page root. */
export interface ClientStrings {
  /** Page language – picks the plural form through Intl.PluralRules (see src/i18n/plural.ts). */
  lang: Lang;
  /** Plural forms [one, few, many] – e.g. ['koszulka', 'koszulki', 'koszulek'] / ['shirt', 'shirts', 'shirts']. */
  forms: PluralForms;
  /** Plural forms after a verb (Polish accusative): „Pokaż 1 koszulkę”. */
  applyForms: PluralForms;
  /** „12 z 87” – the joiner before the total. */
  of: string;
  /** Sheet button – `{n}` count, `{forms}` plural noun. */
  apply: string;
  applyEmpty: string;
  /** Live region – `{n}`, `{forms}`, `{total}`. */
  status: string;
  statusAll: string;
  statusEmpty: string;
}

export interface CollectionStrings {
  lang: Lang;
  meta: { title: string; description: string };
  skip: string;
  masthead: {
    eyebrow: string;
    heading: string;
    lead: string;
    /** `{described}` / `{drafts}` placeholders. */
    tally: string;
    /** After the live count: „86 koszulek / w szatni”. */
    countSuffix: string;
    /** Visible heading of the browse area („Szatnia”). */
    room: string;
    sash: string;
    /** Marquee pause control (WCAG 2.2.2): one constant label, state carried by aria-pressed. */
    sashPause: string;
  };
  filters: {
    region: string;
    search: string;
    searchPlaceholder: string;
    close: string;
    reset: string;
    groups: { era: string; kind: string; color: string; status: string; options: string };
    unknownEra: string;
    signed: string;
    described: string;
    sort: string;
    sortOptions: { newest: string; number: string; season: string };
    activeCount: string;
  };
  /** Quick-chip rail + „Wszystkie filtry” dialog. */
  quick: {
    all: string;
    allShort: string;
    rail: string;
    railShort: string;
    clear: string;
    prev: string;
    next: string;
    colorPrefix: string;
    signed: string;
    described: string;
    /** Decade chips; eras missing from the data are dropped. */
    decades: { label: string; eras: string[] }[];
    kinds: { label: string; kind: string }[];
  };
  card: {
    draft: string;
    signed: string;
    number: string;
    unknownSeason: string;
    unknownPlayer: string;
    unknownPlayerFull: string;
    /** Flip affordance on touch screens (state carried by aria-pressed). */
    flip: string;
  };
  results: {
    heading: string;
    emptyTitle: string;
    emptyText: string;
    emptyReset: string;
  };
  footer: { disclaimer: string; instagram: string; newTab: string };
  client: ClientStrings;
}
