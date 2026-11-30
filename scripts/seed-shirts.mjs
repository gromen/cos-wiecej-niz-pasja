// Seed of the shirt collection: real entries from scripts/shirts-data.json
// (transcribed from @cos_wiecej_niz_pasja posts) + placeholders for the shirts on
// the wall photo (src/data/collection.ts) that have no real entry yet.
// Run: node scripts/seed-shirts.mjs  → writes src/content/shirts.json (generated –
// do not edit by hand). To add a shirt, append an object to shirts-data.json
// (any order, entries are sorted by igPost, newest first) and re-run.
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync } from 'node:fs';

const slugify = (s) =>
  s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/ł/g, 'l')
    .replace(/Ł/g, 'L')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

const lastName = (player) => player.split(' ').at(-1);

const real = JSON.parse(readFileSync(new URL('./shirts-data.json', import.meta.url), 'utf8')).sort(
  (a, b) => b.igPost - a.igPost,
);

// Wall slots (`wall` flattened row by row, left → right) correspond, in order, to
// IG posts 1…93 minus OFF_WALL. #94 and later are not on the wall photo.
const WALL_SIZE = 86;
const OFF_WALL = new Set([2, 7, 14, 20, 24, 51, 81, 94]);
const wallPosts = Array.from({ length: 93 }, (_, i) => i + 1).filter((post) => !OFF_WALL.has(post));

const src = readFileSync(new URL('../src/data/collection.ts', import.meta.url), 'utf8');
const wallSrc = src.slice(src.indexOf('export const wall'));
const rows = wallSrc.split(/\n\s*\],\s*\n\s*\[/);
const entryRe = /\{ player: '([^']+)', number: (\d+), color: '(\w+)' \}/g;

const slots = rows.flatMap((rowSrc, r) =>
  [...rowSrc.matchAll(entryRe)].map(([, player, num, color], c) => ({
    player,
    number: Number(num),
    color,
    row: r + 1,
    col: c + 1,
  })),
);
assert.equal(slots.length, WALL_SIZE, `expected ${WALL_SIZE} wall slots, parsed ${slots.length}`);
assert.equal(wallPosts.length, WALL_SIZE, `expected ${WALL_SIZE} wall posts, got ${wallPosts.length}`);

const slotByPost = new Map(wallPosts.map((post, i) => [post, slots[i]]));
const coveredSlots = new Set(real.map((s) => slotByPost.get(s.igPost)));

const placeholders = slots
  .filter((slot) => !coveredSlots.has(slot))
  .map(({ player, number, color, row, col }) => {
    const known = player !== '?';
    return {
      id: `${known ? slugify(player) : 'nieznany'}-${number}-r${row}k${String(col).padStart(2, '0')}`,
      player: known ? player : 'Do uzupełnienia',
      number,
      kind: color === 'green' ? 'goalkeeper' : 'unknown',
      color: color === 'other' ? 'other' : color,
      status: 'unconfirmed',
      signed: false,
      draft: true,
      wall: { row, col },
    };
  });

// Real photos produced by scripts/cutout.py (paths relative to src/content/shirts.json).
const photosFor = (post) => {
  const dir = new URL(`../src/assets/shirts/${post}/`, import.meta.url);
  if (!existsSync(dir)) return {};
  const files = readdirSync(dir);
  const rel = (f) => `../assets/shirts/${post}/${f}`;
  const images = {};
  if (files.includes('front.webp')) images.front = rel('front.webp');
  if (files.includes('back.webp')) images.back = rel('back.webp');
  const originals = files.filter((f) => f.startsWith('original-')).sort().map(rel);
  return {
    ...(Object.keys(images).length ? { images } : {}),
    ...(originals.length ? { originals } : {}),
  };
};

const realEntries = real.map((s) => {
  const slot = slotByPost.get(s.igPost);
  if (slot) {
    // Guards the post → slot mapping: a shifted wall or OFF_WALL list would silently swap shirts.
    assert.equal(
      s.number,
      slot.number,
      `#${s.igPost} ${s.player}: number ${s.number ?? '(none)'} differs from wall slot r${slot.row}k${slot.col} (${slot.player} ${slot.number})`,
    );
  }
  return {
    id: [s.igPost, slugify(lastName(s.player)), s.number].filter((part) => part !== undefined).join('-'),
    ...s,
    draft: false,
    ...(slot ? { wall: { row: slot.row, col: slot.col } } : {}),
    ...photosFor(s.igPost),
  };
});

const all = [...realEntries, ...placeholders];
mkdirSync(new URL('../src/content/', import.meta.url), { recursive: true });
writeFileSync(new URL('../src/content/shirts.json', import.meta.url), `${JSON.stringify(all, null, 2)}\n`);
console.log(`real: ${realEntries.length}, placeholders: ${placeholders.length}, total: ${all.length}`);
