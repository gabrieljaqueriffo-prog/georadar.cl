import {readFile,writeFile,mkdir,cp,access} from 'node:fs/promises';
import path from 'node:path';
import {parseHTML} from 'linkedom';
import {connect,externalCanonical} from './geo-analisis.mjs';
const manifest=JSON.parse(await readFile('output/atlas-recuperacion-manifest.json','utf8'));
const output=path.resolve(process.env.ATLAS_PRODUCTION_OUTPUT||'_atlas-production');
try { await access(output); throw Error('La salida de producción ya existe: '+output); }
catch(e) { if(e.code!=='ENOENT') throw e; }
await mkdir(output,{recursive:true});
await cp(path.join(manifest.output,'assets'),path.join(output,'assets'),{recursive:true});
for(const filename of ['favicon.png','favicon.svg','404.html']) {
 try {await cp(path.join(manifest.output,filename),path.join(output,filename));}
 catch(e) {if(e.code!=='ENOENT') throw e;}
}
const noindexRoutes=new Set([...manifest.validations,'/herramientas/monitor-gpr-avo1/','/herramientas/calculadora-profundidad/']);
const forbidden=/georadarchile(?:\.cl)?|geo\s*radar\s+chile|agust[ií]n|gabriel/i;
for(const route of manifest.routes){
 const relative=route==='/'?'index.html':decodeURIComponent(route).slice(1)+'index.html';
 const html=await readFile(path.join(manifest.output,relative),'utf8');
 const {document}=parseHTML(html);
 connect(document,route);
 let robots=document.querySelector('meta[name="robots"]');
 if(!robots){robots=document.createElement('meta');robots.setAttribute('name','robots');document.head.appendChild(robots)}
 robots.setAttribute('content',noindexRoutes.has(route)?'noindex, follow':'index, follow');
 const result=document.toString();
 if(forbidden.test(result)) throw Error('Referencia restringida en '+route);
 const target=path.join(output,relative);
 await mkdir(path.dirname(target),{recursive:true});
 await writeFile(target,result);
}
await writeFile(path.join(output,'CNAME'),'georadar.cl\n');
await writeFile(path.join(output,'.nojekyll'),'');
await writeFile(path.join(output,'robots.txt'),'User-agent: *\nAllow: /\nSitemap: https://georadar.cl/sitemap.xml\n');
const urls=manifest.routes.filter(route=>!noindexRoutes.has(route) && !externalCanonical(route)).map(route=>'<url><loc>https://georadar.cl'+route+'</loc></url>');
await writeFile(path.join(output,'sitemap.xml'),'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls.join('')+'</urlset>\n');
console.log('Producción preparada:',manifest.routes.length,'rutas');
