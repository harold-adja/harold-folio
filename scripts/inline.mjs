// Après `vite build` : met le CSS et le JS directement dans dist/index.html.
// Ainsi le site s'ouvre aussi en double-cliquant sur index.html (file://),
// et il fonctionne toujours pareil une fois en ligne (Render).
import { readFileSync, writeFileSync, rmSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const dist = 'dist';
let html = readFileSync(join(dist, 'index.html'), 'utf8');
const used = [];

html = html.replace(/<link rel="stylesheet"[^>]*href="\.\/(assets\/[^"]+\.css)"[^>]*>/g, (_, file) => {
  used.push(file);
  return `<style>${readFileSync(join(dist, file), 'utf8')}</style>`;
});
html = html.replace(/<script type="module"[^>]*src="\.\/(assets\/[^"]+\.js)"[^>]*><\/script>/g, (_, file) => {
  used.push(file);
  const js = readFileSync(join(dist, file), 'utf8').replace(/<\/script/gi, '<\\/script');
  // placé en fin de <body> pour que #root existe déjà
  html = html; // (rien)
  return `<!--APP:${file}-->`;
});
for (const file of used.filter((f) => f.endsWith('.js'))) {
  const js = readFileSync(join(dist, file), 'utf8').replace(/<\/script/gi, '<\\/script');
  html = html.replace(`<!--APP:${file}-->`, '').replace('</body>', `<script type="module">${js}</script>\n</body>`);
}
writeFileSync(join(dist, 'index.html'), html);
for (const file of used) rmSync(join(dist, file));
if (readdirSync(join(dist, 'assets')).length === 0) rmSync(join(dist, 'assets'), { recursive: true });
console.log('index.html autonome :', Math.round(html.length / 1024), 'Ko');
