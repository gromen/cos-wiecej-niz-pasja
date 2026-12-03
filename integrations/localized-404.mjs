// @ts-check
import { access, rename, rmdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

/**
 * Astro only writes the ROOT 404 page as `404.html`; `src/pages/<lang>/404.astro` ends up as
 * `<lang>/404/index.html`. Workers Static Assets (`not_found_handling: "404-page"`) serve the
 * nearest `404.html` walking up from the missed path, so move each localized one into place:
 * dist/en/404/index.html → dist/en/404.html.
 *
 * @param {{ locales: string[] }} options Non-default locales that have their own 404 page.
 * @returns {import('astro').AstroIntegration}
 */
export default function localized404({ locales }) {
  return {
    name: 'localized-404',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        for (const locale of locales) {
          const from = fileURLToPath(new URL(`${locale}/404/index.html`, dir));
          const to = fileURLToPath(new URL(`${locale}/404.html`, dir));
          try {
            await access(from);
          } catch {
            continue;
          }
          await rename(from, to);
          await rmdir(fileURLToPath(new URL(`${locale}/404/`, dir))).catch(() => {});
          logger.info(`${locale}/404/index.html → ${locale}/404.html`);
        }
      },
    },
  };
}
