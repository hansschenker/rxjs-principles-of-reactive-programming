import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const root = '.vitepress/dist';
const base = new URL('https://netxpert.ch/rxjs-principles-of-reactive-programming/');
const pages = readdirSync(root, { recursive: true })
  .filter(name => name.endsWith('.html') && name !== '404.html');
const destinations = new Set();
for (const page of pages) {
  const location = new URL(page.replaceAll('\\', '/'), base);
  const html = readFileSync(join(root, page), 'utf8');
  for (const [, href] of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    const url = new URL(href, location);
    if (url.origin !== base.origin) continue;
    assert(url.pathname.startsWith(base.pathname), page + ' links outside the course at ' + href);
    const relative = decodeURIComponent(url.pathname.slice(base.pathname.length));
    const file = relative + (url.pathname.endsWith('/') ? 'index.html' : '');
    assert(existsSync(join(root, file)), page + ' links to missing file ' + file);
    destinations.add(file);
  }
}
for (const page of pages) assert(destinations.has(page.replaceAll('\\', '/')), 'Unlinked page ' + page);
console.log('Checked', pages.length, 'pages and', destinations.size, 'local destinations');
