/**
 * Social preview images (1200×630) of the shirt pages: the front and back cut-outs on the shared
 * artwork (src/assets/og/shirt-base.png, drawn from scripts/og/template.html). No text besides
 * the site name, so one image serves every language.
 */
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import sharp from 'sharp';
import type { ShirtEntry } from './shirts';

/** Area above the red band that the shirts may fill, and the gap between them. */
const STAGE = { width: 1200, height: 556, padding: 28, gap: 56 };
const SHADOW = { blur: 14, offset: 14, opacity: 0.5 };

const fromRoot = (path: string): string => resolve(process.cwd(), path);

export const ogImagePath = (id: string): string => `/og/${id}.jpg`;

/** Shirts without photos (drafts) fall back to the site-wide card. */
export const hasOgImage = ({ data }: ShirtEntry): boolean => Boolean(data.images?.front || data.images?.back);

/** Cut-out paths as written in shirts.json – the collection only exposes processed metadata. */
const loadSources = async (): Promise<Map<string, string[]>> => {
  const shirts: { id: string; images?: { front?: string; back?: string } }[] = JSON.parse(
    await readFile(fromRoot('src/content/shirts.json'), 'utf8'),
  );
  return new Map(
    shirts.map(({ id, images }) => [
      id,
      [images?.front, images?.back]
        .filter((path) => path !== undefined)
        .map((path) => resolve(fromRoot('src/content'), path)),
    ]),
  );
};

/** One shirt, trimmed to its outline and scaled to the stage, plus its blurred silhouette. */
const prepare = async (path: string) => {
  const trimmed = await sharp(path).trim().toBuffer();
  const { data, info } = await sharp(trimmed)
    .resize({ width: 520, height: STAGE.height - 2 * STAGE.padding, fit: 'inside' })
    .png()
    .toBuffer({ resolveWithObject: true });
  const margin = SHADOW.blur * 3;
  const padded = await sharp(data)
    .extend({ top: margin, bottom: margin, left: margin, right: margin, background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toBuffer();
  // Colour → black, alpha → softened: the shirt's own outline as a drop shadow.
  const shadow = await sharp(padded)
    .blur(SHADOW.blur)
    .linear([0, 0, 0, SHADOW.opacity], [0, 0, 0, 0])
    .png()
    .toBuffer();
  return { data, width: info.width, height: info.height, shadow, margin };
};

export const renderOgImage = async (id: string): Promise<Buffer> => {
  const paths = (await loadSources()).get(id) ?? [];
  const shirts = await Promise.all(paths.map(prepare));
  const total = shirts.reduce((sum, { width }) => sum + width, 0) + STAGE.gap * (shirts.length - 1);
  let left = Math.round((STAGE.width - total) / 2);
  const layers = shirts.flatMap(({ data, width, height, shadow, margin }) => {
    const top = Math.round((STAGE.height - height) / 2);
    const layer = [
      { input: shadow, left: left - margin, top: top - margin + SHADOW.offset },
      { input: data, left, top },
    ];
    left += width + STAGE.gap;
    return layer;
  });
  return sharp(fromRoot('src/assets/og/shirt-base.png')).composite(layers).jpeg({ quality: 82, mozjpeg: true }).toBuffer();
};
