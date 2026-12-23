// Writes one real HTML file per page so content and meta are there before JS loads.
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import assert from 'node:assert';
const { render, pages, jsonLd } = await import('../dist-ssr/entry-server.js');

const shell = readFileSync('dist/index.html', 'utf8');
const esc = (s) => s.replaceAll('&', '&amp;').replaceAll('"', '&quot;');
for (const [path, { title, description }] of Object.entries(pages)) {
  const html = shell
    .replace(/<title>.*<\/title>/, () => `<title>${esc(title)}</title>`)
    .replace('<!--head-->', () => `<meta name="description" content="${esc(description)}">\n<script type="application/ld+json">${jsonLd}</script>`)
    .replace('<!--app-->', () => render(path));
  assert.equal((html.match(/<h1[ >]/g) ?? []).length, 1, `${path} needs exactly one h1`);
  if (path === '/404/') writeFileSync('dist/404.html', html);
  else { mkdirSync(`dist${path}`, { recursive: true }); writeFileSync(`dist${path}index.html`, html); }
}
rmSync('dist-ssr', { recursive: true });
console.log(`prerendered ${Object.keys(pages).length} pages`);
