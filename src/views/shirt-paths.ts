import { getShirts, type ShirtEntry } from '../lib/shirts';

/** A type alias (not an interface), so it satisfies GetStaticPaths' `Record<string, any>` props. */
export type ShirtPageProps = {
  entry: ShirtEntry;
  /** 0-based position in getShirts() order. */
  index: number;
  total: number;
  prev?: ShirtEntry;
  next?: ShirtEntry;
};

/** Static paths of the shirt detail pages (same ids in every language). */
export const shirtStaticPaths = async (): Promise<{ params: { id: string }; props: ShirtPageProps }[]> => {
  const shirts = await getShirts();
  const total = shirts.length;
  return shirts.map((entry, index) => {
    // Wrap around; with fewer than 3 shirts avoid showing the same neighbour twice.
    const prev = total > 2 ? shirts[(index - 1 + total) % total] : undefined;
    const next = total > 1 ? shirts[(index + 1) % total] : undefined;
    return { params: { id: entry.id }, props: { entry, index, total, prev, next } };
  });
};
