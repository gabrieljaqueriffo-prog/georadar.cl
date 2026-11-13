import { readFile, writeFile, mkdir, copyFile, access } from 'node:fs/promises';
import path from 'node:path';
import { parseHTML } from 'linkedom';

const manifest = JSON.parse(await readFile('output/atlas-educativo-manifest.json', 'utf8'));
const output = path.resolve('_atlas-production');
try {
  await access(output);
  throw new Error('La salida de producción ya existe. Conserve la versión anterior antes de reconstruir.');
} catch (error) {
  if (error.code !== 'ENOENT') throw error;
}
await mkdir(output, { recursive: true });
for (const route of manifest.routes) {
  const relative = route === '/' ? 'index.html' : decodeURIComponent(route).slice(1) + 'index.html';
  const html = await readFile(path.join(manifest.output, relative), 'utf8');
  const { document } = parseHTML(html);
  document.querySelector('meta[name="robots"]').setAttribute('content', 'index, follow');
  if (!document.querySelector('.logo img')) throw new Error('Falta logo en ' + route);
  const result = document.toString();
  if (/noindex|georadarchile\.cl|jaque|riffo|lafuente|gabriel/i.test(result)) {
    throw new Error('Contenido no previsto en ' + route);
  }
  const target = path.join(output, relative);
  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, result);
}
for (const asset of manifest.assets) {
  const relative = asset.replace(/^\//, '');
  const target = path.join(output, relative);
  await mkdir(path.dirname(target), { recursive: true });
  await copyFile(path.join(manifest.output, relative), target);
}
await copyFile(path.join(manifest.output, '404.html'), path.join(output, '404.html'));
await writeFile(path.join(output, 'CNAME'), 'georadar.cl\n');
await writeFile(path.join(output, '.nojekyll'), '');
await writeFile(path.join(output, 'robots.txt'), 'User-agent: *\nAllow: /\nSitemap: https://georadar.cl/sitemap.xml\n');
const urls = manifest.routes.map(route => '<url><loc>https://georadar.cl' + route + '</loc></url>');
await writeFile(path.join(output, 'sitemap.xml'),
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + urls.join('') + '</urlset>\n');
console.log('Producción preparada: ' + manifest.routes.length + ' páginas indexables en ' + output);
