/**
 * Privacy policy copy (PrivacyPage.astro), per language. Plain language on purpose.
 * The contact e-mail is not here – the view takes it from src/data/collection.ts.
 */
import type { Lang } from './lang';

export interface PrivacySection {
  title: string;
  paragraphs: string[];
  items?: string[];
}

export interface PrivacyStrings {
  meta: { title: string; description: string };
  kicker: string;
  title: string;
  updated: string;
  lead: string;
  /** Controller section – the e-mail link follows `contact`. */
  controller: { title: string; text: string; contact: string };
  sections: PrivacySection[];
  /** Above the „Ustawienia cookies” button. */
  settingsText: string;
  settings: string;
}

const plController = 'Kamil Wojdak – właściciel kolekcji „Coś więcej niż pasja”';
const enController = 'Kamil Wojdak, the owner of the “Coś więcej niż pasja” collection';

const pl: PrivacyStrings = {
  meta: {
    title: 'Polityka prywatności | Coś więcej niż pasja',
    description: 'Jakie dane zbiera strona kolekcji „Coś więcej niż pasja”, w jakim celu i jak zmienić zgodę na cookies.',
  },
  kicker: 'Prywatność · cookies',
  title: 'Polityka prywatności',
  updated: 'Ostatnia aktualizacja: 8 grudnia 2026',
  lead: 'To hobbystyczna strona kolekcji meczowych koszulek. Nie ma tu kont, formularzy ani sklepu. Statystyki odwiedzin zbieramy wyłącznie wtedy, gdy się na to zgodzisz.',
  controller: {
    title: 'Kto odpowiada za Twoje dane',
    text: `Administratorem danych jest ${plController}.`,
    contact: 'W sprawach prywatności napisz:',
  },
  sections: [
    {
      title: 'Co zbieramy i po co',
      paragraphs: [
        'Tylko po Twojej zgodzie korzystamy z Google Analytics 4, uruchamianego przez Google Tag Manager. Pomaga nam policzyć odwiedziny i zobaczyć, które koszulki ciekawią najbardziej. Bez zgody te narzędzia w ogóle się nie wczytują.',
      ],
      items: [
        'odwiedzone podstrony i czas wizyty,',
        'kliknięcia w koszulki, filtry kolekcji i linki (Instagram, Facebook, e-mail, zmiana języka),',
        'frazy wpisane w wyszukiwarkę kolekcji (nie wpisuj tam danych osobowych),',
        'przybliżoną lokalizację (miasto, kraj) ustalaną z adresu IP – samego adresu IP Google Analytics 4 nie zapisuje,',
        'rodzaj urządzenia, system, przeglądarkę i rozdzielczość ekranu.',
      ],
    },
    {
      title: 'Pliki cookies',
      paragraphs: [
        'Po wyrażeniu zgody Google Analytics zapisuje cookies _ga i _ga_<ID> z losowym identyfikatorem, który pozwala odróżnić kolejne wizyty. Wygasają najpóźniej po 14 miesiącach.',
        'Twoją decyzję (zgoda lub odmowa) zapamiętujemy w pamięci przeglądarki (localStorage, klucz cwnp-consent) na 12 miesięcy, żeby nie pytać przy każdej wizycie. Po tym czasie zapytamy ponownie.',
      ],
    },
    {
      title: 'Podstawa prawna',
      paragraphs: [
        'Statystyki: Twoja zgoda – art. 6 ust. 1 lit. a RODO oraz art. 399 ustawy Prawo komunikacji elektronicznej. Zgodę możesz cofnąć w każdej chwili; nie wpływa to na zgodność z prawem tego, co działo się wcześniej.',
        'Logi serwera: nasz prawnie uzasadniony interes w bezpiecznym działaniu strony – art. 6 ust. 1 lit. f RODO.',
      ],
    },
    {
      title: 'Komu przekazujemy dane',
      paragraphs: [
        'Dane statystyczne trafiają do Google Ireland Limited (Irlandia), a za jej pośrednictwem mogą trafić do Google LLC w USA. Przekazanie odbywa się na podstawie EU-US Data Privacy Framework – decyzji Komisji Europejskiej stwierdzającej odpowiedni poziom ochrony.',
        'Stronę hostuje Cloudflare. Jego serwery – jak każdy serwer WWW – automatycznie zapisują techniczne logi (m.in. adres IP, czas i adres żądania), żeby dostarczyć stronę i chronić ją przed atakami.',
      ],
    },
    {
      title: 'Jak długo',
      paragraphs: [
        'Dane w Google Analytics przechowujemy 14 miesięcy, potem są automatycznie usuwane. Logi Cloudflare są przechowywane krótko, zgodnie z zasadami tej usługi.',
      ],
    },
    {
      title: 'Twoje prawa',
      paragraphs: ['Masz prawo:'],
      items: [
        'dostępu do swoich danych, ich sprostowania, usunięcia i ograniczenia przetwarzania,',
        'sprzeciwu wobec przetwarzania opartego na uzasadnionym interesie,',
        'cofnięcia zgody w każdej chwili – przyciskiem „Ustawienia cookies” w stopce lub poniżej,',
        'wniesienia skargi do Prezesa Urzędu Ochrony Danych Osobowych (ul. Stawki 2, 00-193 Warszawa).',
      ],
    },
    {
      title: 'Czego nie robimy',
      paragraphs: [
        'Nie wyświetlamy reklam, nie profilujemy odwiedzających, nie łączymy danych z innymi źródłami i nikomu ich nie sprzedajemy. Zgody reklamowe w Google są zawsze wyłączone.',
      ],
    },
  ],
  settingsText: 'Chcesz zmienić decyzję w sprawie statystyk?',
  settings: 'Ustawienia cookies',
};

const en: PrivacyStrings = {
  meta: {
    title: 'Privacy policy | Coś więcej niż pasja',
    description: 'What data the “Coś więcej niż pasja” collection site collects, why, and how to change your cookie consent.',
  },
  kicker: 'Privacy · cookies',
  title: 'Privacy policy',
  updated: 'Last updated: 8 December 2026',
  lead: 'This is a hobby site showing a collection of match shirts. There are no accounts, forms or shop here. Visit statistics are collected only if you agree to it.',
  controller: {
    title: 'Who is responsible for your data',
    text: `The data controller is ${enController}.`,
    contact: 'For privacy matters, write to:',
  },
  sections: [
    {
      title: 'What we collect and why',
      paragraphs: [
        'Only with your consent, we use Google Analytics 4, loaded through Google Tag Manager. It helps us count visits and see which shirts people find most interesting. Without consent these tools are not loaded at all.',
      ],
      items: [
        'pages visited and time spent,',
        'clicks on shirts, collection filters and links (Instagram, Facebook, e-mail, language switch),',
        'words typed into the collection search (please do not type personal data there),',
        'approximate location (city, country) derived from your IP address – Google Analytics 4 does not store the IP address itself,',
        'device type, operating system, browser and screen resolution.',
      ],
    },
    {
      title: 'Cookies',
      paragraphs: [
        'Once you consent, Google Analytics sets the _ga and _ga_<ID> cookies holding a random identifier that tells repeat visits apart. They expire after 14 months at the latest.',
        'Your decision (accept or reject) is remembered in your browser’s storage (localStorage, key cwnp-consent) for 12 months, so we don’t ask on every visit. After that we ask again.',
      ],
    },
    {
      title: 'Legal basis',
      paragraphs: [
        'Statistics: your consent – Art. 6(1)(a) GDPR and Art. 399 of the Polish Electronic Communications Law. You can withdraw it at any time; this does not affect the lawfulness of processing before the withdrawal.',
        'Server logs: our legitimate interest in running the site securely – Art. 6(1)(f) GDPR.',
      ],
    },
    {
      title: 'Who receives the data',
      paragraphs: [
        'Statistics go to Google Ireland Limited (Ireland) and, through it, may reach Google LLC in the USA. The transfer relies on the EU-US Data Privacy Framework – the European Commission’s adequacy decision.',
        'The site is hosted by Cloudflare. Like any web server, its servers automatically keep technical logs (including IP address, time and requested URL) to deliver the site and protect it from attacks.',
      ],
    },
    {
      title: 'How long',
      paragraphs: [
        'Google Analytics data is kept for 14 months and then deleted automatically. Cloudflare logs are kept briefly, under that service’s own rules.',
      ],
    },
    {
      title: 'Your rights',
      paragraphs: ['You have the right to:'],
      items: [
        'access your data, have it corrected or deleted, and restrict its processing,',
        'object to processing based on legitimate interest,',
        'withdraw your consent at any time – with the “Cookie settings” button in the footer or below,',
        'lodge a complaint with the President of the Polish Personal Data Protection Office (UODO, ul. Stawki 2, 00-193 Warsaw).',
      ],
    },
    {
      title: 'What we don’t do',
      paragraphs: [
        'No ads, no profiling, no combining data with other sources, and no selling data to anyone. Google’s advertising consents are always off.',
      ],
    },
  ],
  settingsText: 'Want to change your decision about statistics?',
  settings: 'Cookie settings',
};

export const privacy: Record<Lang, PrivacyStrings> = { pl, en };
