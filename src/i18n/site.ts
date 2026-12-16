/**
 * Site-wide strings: layout defaults, the shared header and footer, and what a
 * language switcher needs.
 */
import { plural, type PluralForms } from './plural';
import type { Lang } from './lang';

/** The collection's name – a proper name, never translated. */
export const BRAND = 'Coś więcej niż pasja';
export const BRAND_SHORT = 'CWNP';

export interface FooterStrings {
  brand: string;
  disclaimer: string;
  nav: string;
  collection: string;
  instagram: string;
  facebook: string;
  newTab: string;
  copyright: string;
  /** Credit label before the author link („Realizacja:”). */
  credit: string;
  /** Link to the privacy policy page. */
  privacy: string;
  /** Button that reopens the consent banner (only shown when analytics is enabled). */
  cookieSettings: string;
}

export interface HeaderStrings {
  /** Nav labels per section key (see SiteHeader `current`). */
  pages: { start: string; kolekcja: string };
  /** aria-label of the inline nav. */
  navLabel: string;
  /** „Menu” button label (also the dialog's accessible name). */
  menu: string;
  /** Visible label of the close button… */
  close: string;
  /** …and its screen-reader-only suffix („Zamknij menu”). */
  closeSuffix: string;
  /** aria-label of the nav inside the menu dialog. */
  menuNavLabel: string;
  /** Marker after the current page's index in the menu („01 · tu jesteś”). */
  here: string;
  /** Moving sash at the bottom of the menu. */
  sash: string;
  /** Plural forms for the count in the menu foot. */
  shirtForms: PluralForms;
  /** „87 koszulek w kolekcji”. */
  collectionCount: (count: number) => string;
}

export interface SwitcherStrings {
  /** Accessible name of the switcher („Zmień język”). */
  label: string;
  /** Hint for the current language („bieżący język”). */
  current: string;
  /**
   * Tail of a switch link's accessible name, in the page's language: the link reads
   * „EN – English – zmień język” on Polish pages (visible code, then the language's own name).
   */
  change: string;
}

export interface SiteStrings {
  /** Default meta description (BaseLayout). */
  description: string;
  /** Alt text of the default social preview image (src/assets/og/). */
  ogAlt: string;
  /** BaseLayout skip link. */
  skipToContent: string;
  /** Visually hidden note after links opening a new tab. */
  newTab: string;
  disclaimer: string;
  header: HeaderStrings;
  footer: FooterStrings;
  switcher: SwitcherStrings;
}

const plShirtForms: PluralForms = ['koszulka', 'koszulki', 'koszulek'];
const enShirtForms: PluralForms = ['shirt', 'shirts', 'shirts'];

const plNewTab = '(otwiera się w nowej karcie)';
const plDisclaimer = 'Nieoficjalna strona kolekcjonerska – nie jest powiązana z TS Wisła Kraków SA.';
const enNewTab = '(opens in a new tab)';
const enDisclaimer = 'Unofficial collector’s site – not affiliated with TS Wisła Kraków SA.';

const pl: SiteStrings = {
  description: 'Kolekcja meczowych koszulek Wisły Kraków – Coś więcej niż pasja.',
  ogAlt: 'Coś więcej niż pasja – kolekcja meczowych koszulek Wisły Kraków',
  skipToContent: 'Przejdź do treści',
  newTab: plNewTab,
  disclaimer: plDisclaimer,
  header: {
    pages: { start: 'Start', kolekcja: 'Kolekcja' },
    navLabel: 'Główna',
    menu: 'Menu',
    close: 'Zamknij',
    closeSuffix: ' menu',
    menuNavLabel: 'Menu główne',
    here: ' · tu jesteś',
    sash: '★ Biała Gwiazda ★ mecz po meczu ★ koszulka po koszulce ',
    shirtForms: plShirtForms,
    collectionCount: (count) => `${count} ${plural(count, plShirtForms, 'pl')} w kolekcji`,
  },
  footer: {
    brand: BRAND,
    disclaimer: plDisclaimer,
    nav: 'Stopka',
    collection: 'Kolekcja',
    instagram: 'Instagram',
    facebook: 'Facebook',
    newTab: plNewTab,
    copyright: BRAND,
    credit: 'Realizacja:',
    privacy: 'Polityka prywatności',
    cookieSettings: 'Ustawienia cookies',
  },
  switcher: {
    label: 'Zmień język',
    current: 'bieżący język',
    change: 'zmień język',
  },
};

const en: SiteStrings = {
  description: 'A collection of Wisła Kraków match shirts – Coś więcej niż pasja (“More than a passion”).',
  ogAlt: 'Coś więcej niż pasja – a collection of Wisła Kraków match shirts',
  skipToContent: 'Skip to content',
  newTab: enNewTab,
  disclaimer: enDisclaimer,
  header: {
    pages: { start: 'Home', kolekcja: 'Collection' },
    navLabel: 'Main',
    menu: 'Menu',
    close: 'Close',
    closeSuffix: ' menu',
    menuNavLabel: 'Main menu',
    here: ' · you are here',
    sash: '★ The White Star ★ match by match ★ shirt by shirt ',
    shirtForms: enShirtForms,
    collectionCount: (count) => `${count} ${plural(count, enShirtForms, 'en')} in the collection`,
  },
  footer: {
    brand: BRAND,
    disclaimer: enDisclaimer,
    nav: 'Footer',
    collection: 'Collection',
    instagram: 'Instagram',
    facebook: 'Facebook',
    newTab: enNewTab,
    copyright: BRAND,
    credit: 'Site by',
    privacy: 'Privacy policy',
    cookieSettings: 'Cookie settings',
  },
  switcher: {
    label: 'Change language',
    current: 'current language',
    change: 'change language',
  },
};

export const site: Record<Lang, SiteStrings> = { pl, en };
