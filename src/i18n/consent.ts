/**
 * Consent banner copy (ConsentBanner.astro), per language.
 */
import type { Lang } from './lang';

export interface ConsentStrings {
  /** Visible heading – also the region's accessible name. */
  title: string;
  /** Explanation before the privacy policy link. */
  text: string;
  /** Link to the privacy policy. */
  privacy: string;
  accept: string;
  reject: string;
}

const pl: ConsentStrings = {
  title: 'Cookies i statystyki',
  text: 'Chcielibyśmy używać plików cookies Google Analytics, żeby liczyć odwiedziny i sprawdzać, które koszulki cieszą się największym zainteresowaniem. Włączymy je tylko za Twoją zgodą – zdanie możesz zmienić w każdej chwili przez „Ustawienia cookies” w stopce strony.',
  privacy: 'Polityka prywatności',
  accept: 'Akceptuję',
  reject: 'Odrzucam',
};

const en: ConsentStrings = {
  title: 'Cookies and statistics',
  text: 'We’d like to use Google Analytics cookies to count visits and see which shirts are the most popular. They are only switched on with your consent – you can change your mind at any time via “Cookie settings” in the footer.',
  privacy: 'Privacy policy',
  accept: 'Accept',
  reject: 'Reject',
};

export const consent: Record<Lang, ConsentStrings> = { pl, en };
