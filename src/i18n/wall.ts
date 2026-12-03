/**
 * All user-facing strings of the home page's „Ściana” section, per language.
 */
import type { Lang } from './lang';
import { plural, type PluralForms } from './plural';

export interface WallStrings {
  eyebrow: string;
  title: { lead: string; accent: string };
  lede: (total: number) => string;
  ledeMore: string;
  sash: (total: number, rows: number) => string[];
  photoAlt: (total: number, rows: number) => string;
  groupLabel: string;
  linkName: (player: string, number: number | undefined, draft: boolean) => string;
  tagNumber: (number: number) => string;
  tagDraft: string;
  helpHover: string;
  helpTouch: string;
  helpKeys: string;
  stats: (total: number, described: number) => string;
  pan: string;
}

const plShirtForms: PluralForms = ['koszulka', 'koszulki', 'koszulek'];
const plShirts = (n: number): string => `${n} ${plural(n, plShirtForms, 'pl')}`;

const pl: WallStrings = {
  eyebrow: 'Ściana kolekcji',
  title: { lead: 'Cała', accent: 'ściana' },
  lede: (total) => `${plShirts(total)} na jednym płocie.`,
  ledeMore: 'Każda ma swój mecz, swoje nazwisko i swoją historię – wskaż koszulkę, a powie, czyja jest.',
  sash: (total, rows) => ['Cała ściana', plShirts(total), `${rows} ${plural(rows, ['rząd', 'rzędy', 'rzędów'], 'pl')}`, 'jeden płot'],
  photoAlt: (total, rows) =>
    `Ściana kolekcji: ${plShirts(total)} Wisły Kraków powieszonych w ${rows} rzędach na ogrodzeniu; w środku dolnego rzędu siedzi kolekcjoner.`,
  groupLabel: 'Koszulki na ścianie',
  linkName: (player, number, draft) =>
    `${player}${number === undefined ? '' : `, numer ${number}`}${draft ? ' – dane w przygotowaniu' : ''}`,
  tagNumber: (number) => `Nr ${number}`,
  tagDraft: 'w przygotowaniu',
  helpHover: 'Najedź na koszulkę, by zobaczyć podpis. Kliknij, by ją otworzyć.',
  helpTouch: 'Dotknij koszulki, by zobaczyć podpis. Dotknij ponownie, by ją otworzyć.',
  helpKeys: 'Strzałki przesuwają po ścianie, Home i End – na początek i koniec rzędu, Enter otwiera koszulkę.',
  stats: (total, described) => {
    if (described >= total) return `${plShirts(total)} · komplet opisów`;
    if (described === 0) return `${plShirts(total)} · opisy w przygotowaniu`;
    return `${plShirts(total)} · ${described} ${plural(described, ['opisana', 'opisane', 'opisanych'], 'pl')}, reszta w przygotowaniu`;
  },
  pan: 'Przesuń',
};

const enShirtForms: PluralForms = ['shirt', 'shirts', 'shirts'];
const enShirts = (n: number): string => `${n} ${plural(n, enShirtForms, 'en')}`;

const en: WallStrings = {
  eyebrow: 'The collection wall',
  title: { lead: 'The whole', accent: 'wall' },
  lede: (total) => `${enShirts(total)} on one fence.`,
  ledeMore: 'Each one has its match, its name and its story – point at a shirt and it’ll tell you whose it was.',
  sash: (total, rows) => ['The whole wall', enShirts(total), `${rows} ${plural(rows, ['row', 'rows', 'rows'], 'en')}`, 'one fence'],
  photoAlt: (total, rows) =>
    `The collection wall: ${total} Wisła Kraków ${plural(total, enShirtForms, 'en')} hung in ${rows} ${plural(rows, ['row', 'rows', 'rows'], 'en')} on a fence, with the collector sitting in the middle of the bottom row.`,
  groupLabel: 'Shirts on the wall',
  linkName: (player, number, draft) =>
    `${player}${number === undefined ? '' : `, number ${number}`}${draft ? ' – details to come' : ''}`,
  tagNumber: (number) => `No. ${number}`,
  tagDraft: 'details to come',
  helpHover: 'Hover over a shirt to see its caption. Click to open it.',
  helpTouch: 'Tap a shirt to see its caption. Tap again to open it.',
  helpKeys: 'Arrow keys move around the wall, Home and End jump to the start and end of a row, Enter opens the shirt.',
  stats: (total, described) => {
    if (described >= total) return `${enShirts(total)} · every story told`;
    if (described === 0) return `${enShirts(total)} · stories to come`;
    return `${enShirts(total)} · ${described} with a story, the rest to come`;
  },
  pan: 'Swipe',
};

export const wall: Record<Lang, WallStrings> = { pl, en };
