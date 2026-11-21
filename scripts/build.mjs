import { mkdir, cp, rm, readFile, readdir } from 'node:fs/promises';
const root = new URL('../', import.meta.url);
const dist = new URL('dist/', root);
await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });
const pages = (await readdir(root)).filter(file => file.endsWith('.html'));
for (const file of [...pages, 'styles.css', 'app.js', 'page-map.js', 'assets']) {
  await cp(new URL(file, root), new URL(file, dist), { recursive: true });
}
// Copy Speed Insights module
await mkdir(new URL('vendor/', dist), { recursive: true });
await cp(
  new URL('node_modules/@vercel/speed-insights/dist/index.mjs', root),
  new URL('vendor/speed-insights.mjs', dist)
);
const hosting = JSON.parse(await readFile(new URL('.openai/hosting.json', root), 'utf8'));
if (hosting.static.directory !== 'dist') throw new Error('Static directory must be dist.');
console.log('Built static website with Speed Insights in dist/.');
