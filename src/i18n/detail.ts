/**
 * Every UI string of the shirt detail page, per language. `DetailStrings` is the Polish
 * object's shape; English must match it exactly.
 */
import type { Lang } from './lang';
import { site } from './site';

/** „Jan Kowalski #7” – just the name for shirts without a number. */
export const hashName = (player: string, number?: number): string =>
  number === undefined ? player : `${player} #${number}`;

/** „, numer 7” – empty for shirts without a number. */
const plNumberPart = (number?: number): string => (number === undefined ? '' : `, numer ${number}`);

const pl = {
  metaTitle: (player: string, number?: number): string =>
    `${hashName(player, number)} – koszulka meczowa Wisły Kraków | Coś więcej niż pasja`,
  /** Alt text of the shirt's social preview image. */
  ogAlt: (player: string, number?: number): string => `Koszulka Wisły Kraków: ${hashName(player, number)}, przód i tył`,
  metaDraft: (player: string, number?: number): string =>
    `${player}${plNumberPart(number)} – koszulka Wisły Kraków z kolekcji „Coś więcej niż pasja”. Opis eksponatu w przygotowaniu.`,

  back: 'Kolekcja',
  exhibit: 'Eksponat',
  numberSr: 'numer',
  approx: 'ok.',
  /** Constant accessible name – the state is carried by aria-pressed. */
  flip: 'Obróć koszulkę',
  hintTouch: 'Stuknij koszulkę, by ją obrócić · przesuń w bok – kolejna',
  hintKeys: 'Kliknij koszulkę, by ją obrócić · klawisze ← → – kolejne',
  photoAlt: (side: 'front' | 'back', player: string, number?: number): string =>
    `${side === 'front' ? 'Przód' : 'Tył'} koszulki: ${player}${plNumberPart(number)}`,

  /** Magnifier toggle (constant name; state in aria-pressed). */
  lens: 'Lupa',
  lensHelp: 'Włącza lupę: strzałki ją przesuwają, Esc lub ponowne naciśnięcie wyłącza. Na ekranie dotykowym przeciągnij palcem po koszulce.',

  originalsTitle: 'Zdjęcia oryginalne',
  /** `fromIg` = the shirt has an Instagram post the photos come from. */
  originalsLead: (fromIg: boolean): string =>
    `Nieretuszowane zdjęcia${fromIg ? ' z posta na Instagramie' : ''} – tak ta koszulka wygląda naprawdę.`,
  originalCaption: (index: number, fromIg: boolean): string =>
    `${index === 0 ? 'Przód' : index === 1 ? 'Tył' : `Zdjęcie ${index + 1}`} · ${fromIg ? 'zdjęcie z Instagrama' : 'zdjęcie oryginalne'}`,
  originalAlt: (index: number, fromIg: boolean, player: string, number?: number): string =>
    `Oryginalne zdjęcie${fromIg ? ' z Instagrama' : ''} (${index === 0 ? 'przód' : index === 1 ? 'tył' : `ujęcie ${index + 1}`}): koszulka ${player}${plNumberPart(number)}`,
  viewerTitle: 'Zdjęcia oryginalne – przeglądarka',
  viewerClose: 'Zamknij',
  viewerPrev: 'Poprzednie zdjęcie',
  viewerNext: 'Następne zdjęcie',
  viewerHintTouch: 'Uszczypnij lub stuknij dwa razy, by powiększyć · przesuń w bok – kolejne',
  viewerHintKeys: 'Kliknij dwa razy, by powiększyć · klawisze ← → – kolejne · Esc – zamknij',

  placardTitle: 'Metryczka',
  post: (n: number): string => `Post #${n}`,
  labels: {
    player: 'Zawodnik',
    number: 'Numer',
    season: 'Sezon',
    competition: 'Rozgrywki',
    match: 'Mecz',
    kind: 'Typ',
    status: 'Status',
    color: 'Kolor',
    maker: 'Producent',
    sponsor: 'Sponsor',
    signed: 'Autograf',
  },
  yes: 'tak',
  no: 'nie',
  igPost: 'Zobacz post na Instagramie',
  newTab: site.pl.newTab,

  storyTitle: 'Historia',
  storyBy: '@cos_wiecej_niz_pasja',
  pendingTitle: 'Historia tej koszulki jest w przygotowaniu',
  pendingText:
    'Opisuję kolekcję koszulka po koszulce – mecz, zawodnik, droga do gabloty. Historie pojawiają się najpierw na Instagramie.',
  pendingLink: 'Obserwuj @cos_wiecej_niz_pasja',

  navLabel: 'Inne koszulki z kolekcji',
  prev: 'Poprzednia',
  next: 'Następna',
  all: 'Cała kolekcja',
};

export type DetailStrings = typeof pl;

/** „, number 7” – empty for shirts without a number. */
const enNumberPart = (number?: number): string => (number === undefined ? '' : `, number ${number}`);

/** 0 → front, 1 → back, then „shot 3”… (`capital` for captions). */
const enView = (index: number, capital: boolean): string => {
  const view = index === 0 ? 'front' : index === 1 ? 'back' : `shot ${index + 1}`;
  return capital ? view.charAt(0).toUpperCase() + view.slice(1) : view;
};

const en: DetailStrings = {
  metaTitle: (player, number) => `${hashName(player, number)} – Wisła Kraków match shirt | Coś więcej niż pasja`,
  ogAlt: (player, number) => `Wisła Kraków shirt: ${hashName(player, number)}, front and back`,
  metaDraft: (player, number) =>
    `${player}${enNumberPart(number)} – a Wisła Kraków shirt from the “Coś więcej niż pasja” collection. Story to come.`,

  back: 'Collection',
  exhibit: 'Exhibit',
  numberSr: 'number',
  approx: 'c.',
  flip: 'Turn the shirt round',
  hintTouch: 'Tap the shirt to turn it round · swipe sideways for the next one',
  hintKeys: 'Click the shirt to turn it round · ← → keys for the next one',
  photoAlt: (side, player, number) =>
    `${side === 'front' ? 'Front' : 'Back'} of the shirt: ${player}${enNumberPart(number)}`,

  lens: 'Magnifier',
  lensHelp:
    'Turns the magnifier on: the arrow keys move it, Esc or pressing again turns it off. On a touch screen, drag your finger across the shirt.',

  originalsTitle: 'Original photos',
  originalsLead: (fromIg) =>
    `Unretouched photos${fromIg ? ' from the Instagram post' : ''} – this is how the shirt really looks.`,
  originalCaption: (index, fromIg) =>
    `${index > 1 ? `Photo ${index + 1}` : enView(index, true)} · ${fromIg ? 'Instagram photo' : 'original photo'}`,
  originalAlt: (index, fromIg, player, number) =>
    `Original photo${fromIg ? ' from Instagram' : ''} (${enView(index, false)}): ${player}’s shirt${enNumberPart(number)}`,
  viewerTitle: 'Original photos – viewer',
  viewerClose: 'Close',
  viewerPrev: 'Previous photo',
  viewerNext: 'Next photo',
  viewerHintTouch: 'Pinch or double-tap to zoom · swipe sideways for the next one',
  viewerHintKeys: 'Double-click to zoom · ← → keys for the next one · Esc to close',

  placardTitle: 'Fact file',
  post: (n) => `Post #${n}`,
  labels: {
    player: 'Player',
    number: 'Number',
    season: 'Season',
    competition: 'Competition',
    match: 'Match',
    kind: 'Type',
    status: 'Status',
    color: 'Colour',
    maker: 'Kit maker',
    sponsor: 'Sponsor',
    signed: 'Signed',
  },
  yes: 'yes',
  no: 'no',
  igPost: 'See the post on Instagram',
  newTab: site.en.newTab,

  storyTitle: 'The story',
  storyBy: '@cos_wiecej_niz_pasja',
  pendingTitle: 'This shirt’s story is still to come',
  pendingText:
    'I’m describing the collection shirt by shirt – the match, the player, the journey to the display case. Stories appear on Instagram first.',
  pendingLink: 'Follow @cos_wiecej_niz_pasja',

  navLabel: 'More shirts from the collection',
  prev: 'Previous',
  next: 'Next',
  all: 'The whole collection',
};

export const detail: Record<Lang, DetailStrings> = { pl, en };
