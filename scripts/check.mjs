import { readFile, readdir, access } from 'node:fs/promises';
import assert from 'node:assert/strict';
const root = new URL('../', import.meta.url);
const files = (await readdir(root)).filter(file => file.endsWith('.html'));
assert.equal(files.length, 7, 'Expected seven separate pages');
const pages = new Map();
const titles = new Set();
for (const file of files) {
  const html = await readFile(new URL(file, root), 'utf8');
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
  assert.equal(ids.length, new Set(ids).size, `${file}: duplicate IDs`);
  assert.equal([...html.matchAll(/<h1\b/g)].length, 1, `${file}: use one main heading`);
  assert.equal([...html.matchAll(/aria-current="page"/g)].length, 1, `${file}: identify active navigation`);
  const title = html.match(/<title>(.*?)<\/title>/)[1];
  assert(!titles.has(title), `${file}: duplicate page title`);
  titles.add(title);
  pages.set(file, { html, ids: new Set(ids) });
}
let links = 0;
for (const [file, { html, ids }] of pages) {
  for (const tag of html.matchAll(/<[a-z]+\b[^>]*>/gi)) {
    for (const attr of tag[0].matchAll(/\b(href|src|data-photo|aria-controls|aria-labelledby|aria-describedby)="([^"]*)"/g)) {
      const [, kind, value] = attr;
      if (kind.startsWith('aria-')) {
        for (const id of value.split(/\s+/)) assert(ids.has(id), `${file}: missing ${kind} target ${id}`);
        continue;
      }
      if (!value || /^(https?:|mailto:|tel:)/.test(value) || value.startsWith('/_vercel/')) continue;
      const [path, fragment] = value.split('#');
      const target = path ? pages.get(path) : pages.get(file);
      if (path) await access(new URL(path, root));
      if (fragment) assert(target?.ids.has(fragment), `${file}: broken target ${value}`);
      links++;
    }
  }
  for (const image of html.matchAll(/<img\b[^>]*>/g)) assert(/\balt="[^"]*"/.test(image[0]), `${file}: missing image description`);
  assert(html.includes('type="module" src="app.js"'), `${file}: shared script must load as a module`);
}
const css = await readFile(new URL('styles.css', root), 'utf8');
for (const match of css.matchAll(/url\('([^']+)'\)/g)) await access(new URL(match[1], root));
assert(!pages.has('leadership.html'), 'Leadership page has been removed');
assert(!pages.get('index.html').html.includes('id="future-projects"'), 'Move projects off the homepage');
assert(['2026-11-22T14:00:00-06:00', '2026-11-22T18:00:00-06:00'].every(time => pages.get('events.html').html.includes(time)), 'Show the confirmed fundraiser time');
assert(pages.get('impact.html').html.includes('not BASIS Cedar Park chapter totals'), 'Preserve foundation attribution');
const hosting = JSON.parse(await readFile(new URL('.openai/hosting.json', root), 'utf8'));
assert(hosting.project_id && hosting.static.directory === 'dist', 'Invalid hosting configuration');
console.log(`Passed: ${files.length} pages, ${links} local references, unique titles, accessible navigation, anchors, images, and content boundaries.`);
