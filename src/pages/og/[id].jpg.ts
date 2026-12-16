/** /og/<id>.jpg – social preview image of a shirt page (see src/lib/og.ts). */
import type { APIRoute, GetStaticPaths } from 'astro';
import { hasOgImage, renderOgImage } from '../../lib/og';
import { getShirts } from '../../lib/shirts';

export const getStaticPaths = (async () =>
  (await getShirts()).filter(hasOgImage).map(({ id }) => ({ params: { id } }))) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ params }) =>
  new Response(new Uint8Array(await renderOgImage(params.id!)), { headers: { 'Content-Type': 'image/jpeg' } });
