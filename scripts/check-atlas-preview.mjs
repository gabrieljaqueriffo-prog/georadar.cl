import { readFile, access } from 'node:fs/promises';
import path from 'node:path';
import { parseHTML } from 'linkedom';
const manifest = JSON.parse(await readFile('output/atlas-educativo-manifest.json', 'utf8'));
const failures = [];
const docs = new Map();
for (const route of manifest.routes) {
  const file = path.join(manifest.output, route === '/' ? 'index.html' : `${decodeURIComponent(route).slice(1)}index.html`);
  const html = await readFile(file, 'utf8');
  const { document } = parseHTML(html);
  docs.set(route, document);
  if (/georadarchile\.cl|geo\s*radar\s+chile|jaque|riffo|lafuente|gabriel|agust[ií]n|wa\.me|mailto:|tel:/i.test(html.replaceAll('href="mailto:contacto@georadar.cl"', ''))) failures.push(`${route}: identificación/contacto heredado`);
  if (document.querySelector('meta[name="robots"]')?.content !== 'noindex, nofollow') failures.push(`${route}: falta noindex del borrador`);
  if (document.querySelectorAll('h1').length !== 1) failures.push(`${route}: jerarquía H1`);
  for (const schema of document.querySelectorAll('script[type="application/ld+json"]')) {
    try { JSON.parse(schema.textContent); } catch { failures.push(`${route}: JSON-LD inválido`); }
  }
}
for (const [route, document] of docs) {
  for (const node of document.querySelectorAll('a[href], link[rel="stylesheet"], script[src], img[src]')) {
    const value = node.getAttribute('href') || node.getAttribute('src');
    const url = new URL(value, `https://georadar.cl${route}`);
    if (url.hostname !== 'georadar.cl') continue;
    if (url.pathname.startsWith('/assets/')) {
      try { await access(path.join(manifest.output, url.pathname)); } catch { failures.push(`${route}: activo ausente ${url.pathname}`); }
    } else if (!docs.has(url.pathname)) failures.push(`${route}: ruta ausente ${url.pathname}`);
    else if (url.hash && !docs.get(url.pathname).getElementById(decodeURIComponent(url.hash.slice(1)))) failures.push(`${route}: ancla ausente ${value}`);
  }
}
for (const asset of manifest.assets.filter(a => /\.(js|css)$/.test(a))) {
  const text = await readFile(path.join(manifest.output, asset), 'utf8');
  if (/georadarchile|jaque|riffo|gabriel|agust[ií]n|wa\.me|mailto:|tel:/i.test(text)) failures.push(`Activo con contacto heredado: ${asset}`);
}
console.log(JSON.stringify({ pages: docs.size, assets: manifest.assets.length, output: manifest.output, failures }, null, 2));
if (failures.length) process.exitCode = 1;
