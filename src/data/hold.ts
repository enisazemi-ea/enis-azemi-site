// Finished pages that are not public yet. A path in this list is not built, not in the sitemap, RSS and llms.txt,
// and links to it inside texts are shown as plain words. To publish a page, take its path out of the list
// (scripts/publish.py does that and sets the date).
export const hold: string[] = [
  // second group
  '/articles/link-building-report/',
  '/articles/seo-price-list/',
  '/articles/seo-packages-small-business/',
  '/de/artikel/seo-pakete-preise/',
  // third group
  '/articles/ecommerce-link-building/',
  '/articles/seo-audit-cost/',
  '/de/artikel/seo-audit-kosten/',
  // fourth group
  '/articles/seo-freelance-rates/',
  '/articles/seo-roi-formula-and-example/',
  // fifth group
  '/articles/seo-proposal/',
];

export const held = (path: string) => hold.includes(path.split(/[?#]/)[0]);
