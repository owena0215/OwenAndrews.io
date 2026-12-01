const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Prefix a site path with the deploy base (needed for GitHub Pages project repos). */
export function url(path = ''): string {
  const clean = path.replace(/^\//, '');
  return `${BASE}/${clean}`;
}

/** Two-digit index: 1 -> "01". */
export const pad = (n: number) => String(n).padStart(2, '0');


export const fmtMonth = (d: Date) =>
  d.toLocaleDateString('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' });

export const STATUSES = ['RECON', 'EXPLOITING', 'REPORTED'] as const;
export type Status = (typeof STATUSES)[number];
