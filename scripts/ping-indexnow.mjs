import fs from 'node:fs';
import path from 'node:path';

const HOST = 'writtenpermit.com';
const KEY = 'wp7f4c9a2e8b1d6f3a5c0e9b2d4f6a8c';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const SITEMAP_PATH = path.resolve(process.cwd(), 'dist', 'sitemap-0.xml');

if (!fs.existsSync(SITEMAP_PATH)) {
  console.error('Missing dist/sitemap-0.xml. Run `npm run build` first.');
  process.exit(1);
}

const xml = fs.readFileSync(SITEMAP_PATH, 'utf8');
const urlList = [...xml.matchAll(/<loc>(https:\/\/writtenpermit\.com[^<]+)<\/loc>/g)].map((m) => m[1]);

if (urlList.length === 0) {
  console.error('No writtenpermit.com URLs found in dist/sitemap-0.xml.');
  process.exit(1);
}

console.log(`Submitting ${urlList.length} URLs to IndexNow for ${HOST}...`);
const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList,
  }),
});

console.log(`IndexNow response: HTTP ${res.status} ${res.statusText}`);
if (!res.ok) {
  console.error(await res.text());
  process.exit(1);
}
