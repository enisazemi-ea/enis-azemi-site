// PREVIEW BRANCH: only for reading everything at once. Never merge this branch.
// Finished pages that are not public yet. A path in this list is not built, not in the sitemap, RSS and llms.txt,
// and links to it inside texts are shown as plain words. To publish a page, take its path out of the list
// (scripts/publish.py does that and sets the date).
export const hold: string[] = [];

export const held = (path: string) => hold.includes(path.split(/[?#]/)[0]);
