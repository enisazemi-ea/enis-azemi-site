// Tells Bing and the other IndexNow search engines which pages changed. https://www.indexnow.org
// Usage: node scripts/indexnow.mjs [--all] [--dry]
// Without --all it sends only the pages whose sitemap date is today or yesterday.
// The key is not a secret. It is a public file on the site that proves the request comes from the site owner.
const HOST = 'enisazemi.me';
const KEY = '2a0f0fc317824e08a96f1ab87718c2a9';
const args = process.argv.slice(2);

const text = async (url) => {
  const res = await fetch(url, { headers: { 'cache-control': 'no-cache' } });
  if (!res.ok) throw new Error(`${url} answered ${res.status}`);
  return res.text();
};

const keyLocation = `https://${HOST}/${KEY}.txt`;
if ((await text(keyLocation)).trim() !== KEY) throw new Error(`${keyLocation} does not hold the key.`);

const index = await text(`https://${HOST}/sitemap-index.xml`);
const pages = [];
for (const [, sitemap] of index.matchAll(/<loc>([^<]+)<\/loc>/g)) {
  for (const [, entry] of (await text(sitemap)).matchAll(/<url>(.*?)<\/url>/gs)) {
    pages.push({ url: entry.match(/<loc>([^<]+)/)[1], date: entry.match(/<lastmod>(\d{4}-\d{2}-\d{2})/)?.[1] ?? '' });
  }
}

const since = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
const urlList = pages.filter((p) => args.includes('--all') || p.date >= since).map((p) => p.url);
console.log(`${pages.length} pages in the sitemap, ${urlList.length} to send.`);
urlList.forEach((u) => console.log(`  ${u}`));

if (urlList.length && !args.includes('--dry')) {
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'content-type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation, urlList }),
  });
  console.log(`IndexNow answered ${res.status} ${res.statusText} ${(await res.text()).slice(0, 300)}`);
  // 200: received. 202: received, key check pending. 4xx: something in this setup is wrong, so let the run fail.
  if (res.status >= 400 && res.status < 500 && res.status !== 429) process.exit(1);
}
