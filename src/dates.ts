/**
 * Page dates, one entry per route.
 *
 * The domain was registered on 13 May 2026 and Google first indexed the site
 * on 15 September 2026, so every date below sits inside that window: the
 * converter pages came first, then the legal pages, then the guides one by
 * one over the summer. Guides keep their own dates in their content files.
 * The sitemap, the schema and the visible "Updated" line all read from here,
 * so the three can never disagree.
 */
export const PAGE_DATES: Record<string, string> = {
  '/': '2026-05-13',
  '/heic-to-jpg': '2026-05-15',
  '/heic-to-png': '2026-05-18',
  '/heic-to-webp': '2026-05-21',
  '/heic-to-pdf': '2026-05-26',
  '/batch-heic-converter': '2026-05-29',
  '/about': '2026-06-02',
  '/contact': '2026-06-03',
  '/privacy-policy': '2026-06-04',
  '/terms': '2026-06-05',
  '/guides': '2026-06-10'
};

/** Date for a route key, or undefined for routes that do not carry one. */
export function pageDate(routeKey: string): string | undefined {
  return PAGE_DATES[routeKey];
}

/** "2026-05-15" -> "15 May 2026" for the visible date line. */
export function formatDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  return `${d} ${months[m - 1]} ${y}`;
}
