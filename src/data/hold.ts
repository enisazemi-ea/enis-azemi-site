// Finished pages that are not public yet. A path in this list is not built, not in the sitemap, RSS and llms.txt,
// and sentences with a link to it are left out. Its pictures and files wait in held/ and not in public/.
// To publish a page: scripts/publish.py takes the path out of the list, moves the files and sets the date.
export const hold: string[] = [
  // second group
  '/articles/link-building-report/',
  '/articles/seo-price-list/',
  '/articles/seo-packages-small-business/',
  '/de/artikel/seo-pakete-preise/',
  // Domain Rating log, written 28 December, waits for his yes
  '/articles/increase-domain-rating/',
  // third group
  '/articles/ecommerce-link-building/',
  '/articles/seo-audit-cost/',
  '/de/artikel/seo-audit-kosten/',
  // fourth group
  '/articles/seo-freelance-rates/',
  // fifth group
  '/articles/seo-proposal/',
];

export const held = (path: string) => hold.includes(path.split(/[?#]/)[0]);
