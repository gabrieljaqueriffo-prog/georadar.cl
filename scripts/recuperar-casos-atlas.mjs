import fs from 'node:fs/promises';
import path from 'node:path';
import { parseHTML } from 'linkedom';

// Vista local aislada. Las fuentes y la versión pública permanecen intactas.
const manifest = JSON.parse(await fs.readFile('output/atlas-educativo-manifest.json', 'utf8'));
const source = path.resolve('.atlas-build');
const output = await fs.mkdtemp(path.resolve('output/atlas-recuperacion-'));
await fs.cp(manifest.output, output, { recursive: true });
await fs.cp(path.join(source,'assets/monitor-gpr'),path.join(output,'assets/monitor-gpr'),{recursive:true});
await fs.copyFile(path.join(source,'favicon.svg'),path.join(output,'favicon.svg'));
const base = parseHTML(await fs.readFile(path.join(output, 'index.html'), 'utf8')).document;
const nav = base.querySelector('nav.nav')?.outerHTML;
const footerNode = base.querySelector('footer');
footerNode?.querySelector('.footer-v2-main')?.insertAdjacentHTML('beforeend','<div><p class="footer-v2-heading">Geo Análisis</p><p><a href="https://www.geoanalisis.cl/">Servicios de prospección GPR ↗</a></p></div>');
const footer = footerNode?.outerHTML;
if (!nav || !footer) throw Error('Falta navegación editorial');
const routes = [
 '/construccion/casos/prospeccion-aeropuerto-chacalluta/',
 '/forense/casos/cip-san-joaquin-cerro-chena/',
 '/forense/casos/sitio-iran-3037-venda-sexy/',
 '/mineria/casos/liberacion-areas-division-andina/',
 '/mineria/casos/socavones-espesador-t5/',
 '/utilities/casos/accesos-metro-de-santiago/',
 '/herramientas/calculadora-profundidad/',
 '/herramientas/monitor-gpr-avo1/',
];
const forbidden = /georadarchile(?:\.cl)?|geo\s*radar\s+chile|agust[ií]n|gabriel/i;
const modified = [];
for (const route of routes) {
 const relative = route.slice(1) + 'index.html';
 const html = await fs.readFile(path.join(source, relative), 'utf8');
 const { document } = parseHTML(html);
 document.querySelectorAll('nav.nav, footer, .topbar').forEach(node=>node.remove());
 for (const node of document.querySelectorAll('script[type="application/ld+json"], meta[name="author"]')) node.remove();
 for (const node of document.querySelectorAll('a[href]')) {
   const href=node.getAttribute('href');
   if (/georadarchile/i.test(href)) node.setAttribute('href','https://www.geoanalisis.cl/');
 }
 const walker = document.createTreeWalker(document.body, 4);
 let node;
 while ((node=walker.nextNode())) {
   if (forbidden.test(node.nodeValue)) {
     const original=node.nodeValue;
     node.nodeValue=original.replace(/(?:https?:\/\/)?(?:www\.)?georadarchile(?:\.cl)?/gi,'Geo Análisis')
       .replace(/geo\s*radar\s+chile/gi,'el equipo técnico')
       .replace(/\b(?:agust[ií]n|gabriel)\b(?:\s+[\p{L}]+){0,2}/giu,'el equipo técnico')
       .replace(/\bde el equipo técnico/gi,'del equipo técnico')
       .replace(/\ba el equipo técnico/gi,'al equipo técnico')
       .replace(/\bel equipo técnico fue contratada/gi,'el equipo técnico fue contratado');
     modified.push(route);
   }
   if(route==='/construccion/casos/prospeccion-aeropuerto-chacalluta/')
     node.nodeValue=node.nodeValue.replace('diciembre de 2020 (Rev. B)','2020');
 }
 // La fotografía de este caso contiene marcas visibles en vestuario y vehículo.
 // Se omite hasta contar con una imagen revisada.
 for(const img of document.querySelectorAll('img[src*="gpr-division-andina"]')){
   const figure=img.closest('figure');
   if(figure) figure.remove(); else img.remove();
 }
 for(const meta of document.querySelectorAll('meta[content*="gpr-division-andina"]')) meta.remove();
 if(route.includes('/casos/')) {
   for(const el of document.querySelectorAll('p,li')) {
     const t=el.textContent;
     if(/confirmó su presencia real/i.test(t))
       el.textContent='Coordinar la verificación de las redes con las empresas de servicios y los antecedentes disponibles.';
   }
   document.body.insertAdjacentHTML('beforeend','<p class="container">Caso histórico de la trayectoria profesional del equipo. Las condiciones y resultados corresponden al proyecto descrito y no garantizan resultados equivalentes en otros sitios.</p>');
 }
 for (const el of document.querySelectorAll('*')) for (const attr of [...el.attributes]) {
   if (forbidden.test(attr.value)) {
     if (attr.name==='alt' || attr.name==='title' || attr.name==='aria-label') el.setAttribute(attr.name,'Registro de trabajo GPR');
     else if (el.tagName==='META') el.remove();
     else if (attr.name==='href') el.removeAttribute(attr.name);
     else if (attr.name==='src') el.remove();
   }
 }
 document.body.insertAdjacentHTML('afterbegin', nav);
 document.body.insertAdjacentHTML('beforeend', footer);
 if(route==='/herramientas/monitor-gpr-avo1/') document.head.insertAdjacentHTML('beforeend','<link rel="stylesheet" href="/assets/css/shared.css"><style>@media(max-width:650px){.grid>*{min-width:0}.table-wrap{max-width:100%;min-width:0} .track{max-width:100%} main{min-width:0}}</style>');
 let robots=document.querySelector('meta[name="robots"]');
 if(!robots) { robots=document.createElement('meta'); robots.setAttribute('name','robots'); document.head.appendChild(robots); }
 robots.setAttribute('content','noindex, nofollow');
 const cleaned=document.toString();
 if(forbidden.test(cleaned)) throw Error('Referencia pendiente en '+route);
 for (const asset of document.querySelectorAll('[src],link[href]')) {
   const value=asset.getAttribute('src') || asset.getAttribute('href');
   if(!value?.startsWith('/assets/')) continue;
   const name=value.split(/[?#]/)[0].slice(1);
   const target=path.join(output,name);
   try { await fs.access(target); }
   catch {
     try { await fs.mkdir(path.dirname(target),{recursive:true}); await fs.copyFile(path.join(source,name),target); }
     catch { console.warn('Activo pendiente',route,value); }
   }
 }
 await fs.mkdir(path.dirname(path.join(output,relative)),{recursive:true});
 await fs.writeFile(path.join(output,relative),cleaned);
}
const hub=path.join(output,'casos/index.html');
await fs.mkdir(path.dirname(hub),{recursive:true});
const cards=routes.filter(r=>r.includes('/casos/')).map(r=>'<li><a href="'+r+'">'+r.split('/').filter(Boolean).at(-1).replaceAll('-',' ')+'</a></li>').join('');
await fs.writeFile(hub,'<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><meta name="description" content="Casos de aplicación de georradar en minería, construcción, redes y peritajes."><link rel="canonical" href="https://georadar.cl/casos/"><title>Casos de aplicación GPR | GeoRadar.cl</title><link rel="stylesheet" href="/assets/css/shared.css"></head><body>'+nav+'<main class="container"><h1>Casos de aplicación GPR</h1><p>Ejemplos de trabajo de terreno y sus limitaciones.</p><ul>'+cards+'</ul><p><a href="https://www.geoanalisis.cl/experiencia/">Conocer la experiencia del equipo en Geo Análisis</a></p></main>'+footer+'</body></html>');
const homeFile=path.join(output,'index.html');
const home=parseHTML(await fs.readFile(homeFile,'utf8')).document;
home.querySelector('footer')?.insertAdjacentHTML('beforebegin',footer);
home.querySelector('footer + footer')?.remove();
home.querySelector('main')?.insertAdjacentHTML('beforeend','<section class="atlas-section"><div class="atlas-container"><h2>Casos de aplicación</h2><p>Explora ejemplos de terreno y su contexto técnico.</p><a href="/casos/">Ver casos GPR →</a><p><a href="/herramientas/calculadora-profundidad/">Calculadora de profundidad</a> · <a href="/herramientas/monitor-gpr-avo1/">Monitor GPR</a></p></div></section>');
await fs.writeFile(homeFile,home.toString());
const validationEntries=await fs.readdir(path.join(source,'validacion'),{withFileTypes:true});
await fs.mkdir(path.join(output,'assets/css'),{recursive:true});
await fs.copyFile(path.join(source,'assets/css/validacion.css'),path.join(output,'assets/css/validacion.css'));
const validations=[];
for(const entry of validationEntries){
 if(!entry.isDirectory()) continue;
 const relative='validacion/'+entry.name+'/index.html';
 const record=parseHTML(await fs.readFile(path.join(source,relative),'utf8')).document;
 const facts=[...record.querySelectorAll('.validation-facts > div')].map(div=>({
   label:div.querySelector('dt')?.textContent.trim(),
   value:div.querySelector('dd')?.textContent.trim()
 })).filter(f=>f.label && f.value && !/emisor/i.test(f.label));
 const rows=facts.map(f=>{
   const value=forbidden.test(f.value)?'Dato omitido en esta versión':f.value;
   const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
   return '<div><dt>'+escape(f.label)+'</dt><dd>'+escape(value)+'</dd></div>';
 }).join('');
 const scope=record.querySelector('.validation-aside')?.textContent?.replace(/\s+/g,' ').trim()||'';
 const safeScope=forbidden.test(scope)?'Consultar el alcance en el registro original.':scope;
 const page='<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>Registro histórico | GeoRadar.cl</title><link rel="stylesheet" href="/assets/css/shared.css"><link rel="stylesheet" href="/assets/css/validacion.css"></head><body>'+nav+'<main><section class="validation-record"><div class="container"><h1>Registro histórico de formación</h1><p>El folio y la duración se cotejaron con una copia del certificado. Esta vista no confirma por sí sola su vigencia ni modifica su emisor original.</p><dl class="validation-facts">'+rows+'</dl><h2>Alcance</h2><p>'+safeScope.replaceAll('&','&amp;').replaceAll('<','&lt;')+'</p></div></section></main>'+footer+'</body></html>';
 if(forbidden.test(page)) throw Error('Referencia pendiente en '+relative);
 await fs.mkdir(path.dirname(path.join(output,relative)),{recursive:true});
 await fs.writeFile(path.join(output,relative),page);
 validations.push('/validacion/'+entry.name+'/');
}
async function connectFooters(dir) {
 for(const e of await fs.readdir(dir,{withFileTypes:true})){
  const f=path.join(dir,e.name);
  if(e.isDirectory()) await connectFooters(f);
  else if(e.name.endsWith('.html')) {
   const doc=parseHTML(await fs.readFile(f,'utf8')).document;
   const existing=doc.querySelector('footer');
   if(existing && !existing.querySelector('a[href="https://www.geoanalisis.cl/"]')) {
    existing.insertAdjacentHTML('beforebegin',footer);
    existing.remove();
    await fs.writeFile(f,doc.toString());
   }
  }
 }
}
await connectFooters(output);
await fs.writeFile('output/atlas-recuperacion-manifest.json',JSON.stringify({output,routes:[...new Set([...manifest.routes,'/casos/',...routes,...validations])],validations},null,2));
await fs.writeFile(path.join(output,'recuperacion-manifest.json'),JSON.stringify({routes,validations,modified:[...new Set(modified)],review:'Borrador local. Pendiente de revisión editorial, visual y de certificados.',published:false},null,2));
console.log('Vista de recuperación:',output,'Rutas añadidas:',routes.length,'Registros:',validations.length);
