// Turns a built site into redirect stubs, so the old GitHub Pages address forwards to the main site.
// Usage: node scripts/redirect-pages.mjs <dist dir> <main site origin> <old base path>
import fs from 'node:fs';
import path from 'node:path';

const [dist, origin, base = ''] = process.argv.slice(2);
if (!dist || !origin) throw new Error('Usage: redirect-pages.mjs <dist> <origin> [base]');

const stub = (target) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>This page has moved</title>
<link rel="canonical" href="${target}">
<meta name="robots" content="noindex">
<meta http-equiv="refresh" content="0; url=${target}">
<script>location.replace(${JSON.stringify(target)} + location.search + location.hash);</script>
</head>
<body><p>This page has moved to <a href="${target}">${target}</a>.</p></body>
</html>
`;

const pages = [];
const walk = (dir) => {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name === 'index.html') pages.push(full);
    else fs.rmSync(full); // assets, sitemap and robots are not needed on the old address
  }
};
walk(dist);

for (const file of pages) {
  const rel = path.relative(dist, path.dirname(file)).split(path.sep).filter(Boolean).join('/');
  fs.writeFileSync(file, stub(`${origin}/${rel ? `${rel}/` : ''}`));
}

// Any other old address: forward to the same path on the main site.
fs.writeFileSync(path.join(dist, '404.html'), `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>This page has moved</title>
<meta name="robots" content="noindex">
<script>
  var base = ${JSON.stringify(base)};
  var p = location.pathname.indexOf(base) === 0 ? location.pathname.slice(base.length) : location.pathname;
  location.replace(${JSON.stringify(origin)} + (p || '/') + location.search + location.hash);
</script>
</head>
<body><p>This site has moved to <a href="${origin}/">${origin}</a>.</p></body>
</html>
`);

console.log(`Wrote ${pages.length} redirect pages to ${origin}`);
