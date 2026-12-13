/** The picture each use case is lit with (public/art): one object per trade, all from the same set. */
export const artOf = (path: string): string | null =>
  path.startsWith("/for/") ? `/art/${path.slice("/for/".length)}.webp` : null;
