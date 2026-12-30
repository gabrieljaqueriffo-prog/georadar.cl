import { parseHTML } from 'linkedom';
import { readFile, writeFile, mkdir, copyFile, mkdtemp } from 'node:fs/promises';
import path from 'node:path';

// Borrador separado: no modifica fuentes históricas ni la salida de producción.
const root = process.cwd();
const input = path.join(root, '.atlas-build');
// Cada compilación usa una carpeta nueva para no mezclar ni borrar borradores.
await mkdir(path.join(root, 'output'), { recursive: true });
const output = await mkdtemp(path.join(root, 'output', 'atlas-educativo-'));
const sitemap = await readFile('sitemap.xml', 'utf8');
const routes = [...new Set(['/', '/mentoria/', '/capacitacion-gpr/', ...[...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => new URL(m[1]).pathname)])]
  .filter(route => !/\/casos\/|\/validacion\//.test(route));
const allowed = new Set(routes);
const identity = /georadarchile\.cl|geo\s*radar\s+chile|jaque|riffo|lafuente|gabriel|agust[ií]n|7590\s?9836/i;
const pending = new Set();
const saved = new Set();
const nav = `<nav class="nav" aria-label="Navegación principal"><div class="container"><a class="logo" href="/" aria-label="Ir al inicio de GeoRadar.cl"><img src="/assets/images/brand/georadar-logo-primary.png" width="761" height="181" alt="GeoRadar.cl"></a><button type="button" class="nav-toggle" aria-expanded="false" aria-controls="nav-menu" aria-label="Abrir menú"><span aria-hidden="true">☰</span></button><ul class="nav-links" id="nav-menu"><li><a href="/biblioteca/">Biblioteca</a></li><li><a href="/glosario/">Glosario</a></li><li><a href="/herramientas/">Herramientas</a></li><li><a href="/aprender-gpr/">Aprender GPR</a></li><li><a href="/mentoria/">Mentoría 1:1</a></li><li><a href="/capacitacion-gpr/">Capacitación</a></li></ul></div></nav>`;
const footer = `<footer class="footer-v2"><div class="container footer-v2-main"><div><a class="footer-v2-logo" href="/" aria-label="Ir al inicio de GeoRadar.cl"><img src="/assets/images/brand/georadar-logo-white.png" width="761" height="181" alt="GeoRadar.cl"></a><p>Conocimiento para comprender el subsuelo antes de intervenirlo.</p></div><div><p class="footer-v2-heading">Contacto editorial</p><p><a href="mailto:contacto@georadar.cl">contacto@georadar.cl</a></p></div></div><div class="container footer-v2-bottom"><span>Biblioteca de georradar, métodos y limitaciones.</span></div></footer>`;
const topics = {
  '/mineria/': ['Georradar en minería', 'El GPR puede aportar información sobre interferencias, rellenos y anomalías antes de intervenir una faena. Su alcance depende de la conductividad del terreno, la frecuencia y el contraste entre materiales.', '/biblioteca/como-el-georradar-reduce-el-riesgo-en-faenas-mineras/'],
  '/construccion/': ['Georradar en construcción', 'La inspección de hormigón y del terreno permite estudiar contrastes compatibles con armaduras, ductos o cambios de material. Una anomalía requiere interpretación y, cuando corresponda, verificación complementaria.', '/biblioteca/como-detecta-el-georradar-objetos-en-el-hormigon/'],
  '/utilities/': ['Redes e infraestructura enterrada', 'La localización de redes combina antecedentes, georradar y métodos complementarios. El GPR no identifica automáticamente el material, el uso o el estado de una instalación.', '/biblioteca/localizar-fibra-optica-enterrada-con-georradar/'],
  '/forense/': ['Georradar e investigación forense', 'La prospección puede delimitar anomalías y orientar una investigación. Una respuesta del radar no confirma por sí sola la presencia de restos ni sustituye los protocolos de investigación y verificación.', '/georadar/'],
  '/equipos-gpr/': ['Cómo comparar equipos GPR', 'La elección depende del objetivo, el material, la cobertura y la resolución requerida. La frecuencia nominal no determina por sí sola la profundidad útil. Esta guía ofrece criterios generales y no constituye una oferta de suministro.', '/herramientas/selector-antena/']
};
function educationalMain(title, description, link) {
  return `<main><header class="hero"><div class="container hero-content"><p class="eyebrow">ATLAS de conocimiento</p><h1>${title}</h1><p class="lead">${description}</p></div></header><section><div class="container"><h2>Antes de interpretar un resultado</h2><p>Defina el objetivo, revise las condiciones del medio y distinga los datos observados de las hipótesis. Los resultados dependen del sitio y necesitan validación adecuada a la decisión.</p><a class="btn btn-primary" href="${link}">Profundizar en el tema</a> <a class="btn btn-outline" href="/herramientas/">Explorar herramientas</a></div></section></main>`;
}
const visuals = {
  '/biblioteca/como-influye-la-frecuencia-de-antena-gpr/': ['/assets/images/editorial/atlas-ai-frequency.webp', 'Dos cuadernos de campo, uno con una cuadrícula visible', 'Ilustración generada con IA. Analogía visual de escala y resolución.'],
  '/biblioteca/que-hace-que-un-suelo-sea-dificil-para-el-gpr/': ['/assets/images/editorial/atlas-ai-soil.webp', 'Superficie de suelo arcilloso con inclusiones de grava', 'Ilustración generada con IA. Textura de suelo heterogéneo.'],
  '/biblioteca/como-tomar-decisiones-antes-de-intervenir-el-subsuelo/': ['/assets/images/editorial/atlas-ai-decision.webp', 'Corredor de obra con marcas superficiales y conos', 'Ilustración generada con IA. Contexto de planificación antes de excavar.'],
  '/biblioteca/por-que-la-profundidad-del-georradar-depende-del-terreno/': ['/assets/images/editorial/atlas-ai-depth.webp', 'Talud erosionado con capas de sedimentos de distintas texturas', 'Ilustración generada con IA. Estratos de suelo representados de forma conceptual.'],
  '/biblioteca/como-afecta-la-humedad-al-georradar/': ['/assets/images/editorial/atlas-ai-moisture.webp', 'Muestras de suelo seco y húmedo junto a una bandeja', 'Ilustración generada con IA. Contraste visual entre suelo seco y húmedo.'],
  '/biblioteca/como-detecta-el-georradar-objetos-en-el-hormigon/': ['/assets/images/editorial/atlas-ai-concrete.webp', 'Probeta de hormigón con barras de acero expuestas', 'Ilustración generada con IA. Muestra conceptual de hormigón armado.'],
  '/biblioteca/como-el-georradar-reduce-el-riesgo-en-faenas-mineras/': ['/assets/images/editorial/atlas-ai-mining.webp', 'Camino de servicio y terrazas en un entorno minero genérico', 'Ilustración generada con IA. Entorno minero ilustrativo.'],
  '/biblioteca/como-elegir-empresa-de-georradar/': ['/assets/images/editorial/atlas-ai-provider.webp', 'Cuaderno, lápiz y casco sobre una mesa de trabajo', 'Ilustración generada con IA. Preparación de una revisión técnica.'],
  '/biblioteca/georradar-en-aluviones-busqueda-de-personas/': ['/assets/images/editorial/atlas-ai-flood.webp', 'Depósito aluvial con grava y sedimentos en un paisaje andino', 'Ilustración generada con IA. Escenario aluvial ilustrativo sin referencia a un evento concreto.'],
  '/biblioteca/no-existe-configuracion-universal-georradar/': ['/assets/images/editorial/atlas-ai-configuration.webp', 'Muestras de hormigón, arena y arcilla en una mesa', 'Ilustración generada con IA. Materiales de características distintas para ilustrar la selección según el medio.'],
  '/biblioteca/capacitacion-georradar-adquirir-procesar-interpretar/': ['/assets/images/editorial/atlas-ai-training.webp', 'Cuaderno y muestras de materiales en una mesa de trabajo', 'Ilustración generada con IA. Preparación de una práctica de interpretación.'],
  '/biblioteca/localizar-fibra-optica-enterrada-con-georradar/': ['/assets/images/editorial/atlas-ai-fiber.webp', 'Extremo de un conducto protector y muestra separada de un cable', 'Ilustración generada con IA. Muestras de cable y conducto. Su aspecto visible no establece qué puede detectar el GPR.'],
  '/': ['/assets/images/editorial/gpr-configuracion-grilla-conceptual.webp', 'Grilla de adquisición GPR, perfil y vista en planta', 'Ilustración conceptual. La posición de cada perfil ayuda a evaluar la continuidad de una respuesta.'],
  '/mentoria/': ['/assets/images/field/mentoria-radargrama-ducto.webp', 'Perfil GPR en escala de grises con respuestas localizadas', 'Radargrama real para observar cómo cambia la respuesta a lo largo de un perfil.'],
  '/capacitacion-gpr/': ['/assets/images/editorial/atlas-flujo-capacitacion.svg', 'Tres etapas del programa: adquisición, interpretación e informe', 'Esquema del programa. El equipo conecta la calidad del registro con la interpretación y la conclusión que entrega.'],
  '/biblioteca/que-puede-decirnos-una-senal-gpr-ademas-de-una-imagen/': ['/assets/images/editorial/senal-gpr-radargrama-real.webp', 'Radargrama con reflexiones localizadas y cambios de continuidad', 'Radargrama real. La forma y la continuidad de la señal ayudan a formular hipótesis.'],
  '/biblioteca/que-puede-detectar-el-georradar-en-infraestructura-ferroviaria/': ['/assets/images/editorial/georradar-infraestructura-ferroviaria-conceptual.webp', 'Representación de un operador con georradar junto a una vía ferroviaria', 'Ilustración conceptual generada con IA.']
};
function visualFigure([src, alt, caption], eager = false) {
  return `<figure class="atlas-technical-figure"><img src="${src}" alt="${alt}" loading="${eager ? 'eager' : 'lazy'}" decoding="async"><figcaption>${caption}</figcaption></figure>`;
}
const trainingPages = {
  '/mentoria/': {
    title: 'Mentoría GPR 1:1 para profesionales',
    lead: 'Practica cómo fundamentar una interpretación GPR, explicar sus límites y decidir qué necesitas verificar antes de comunicar una conclusión.',
    content: `<h2>Cuando te preguntan qué tan concluyente es la señal</h2><div class="atlas-training-comparison"><article><h3>Punto de partida</h3><p>Ves una reflexión intensa y sospechas que corresponde a una tubería. Al explicar el hallazgo, te cuesta separar lo que muestra el perfil de lo que estás suponiendo.</p></article><article><h3>Qué vas a practicar</h3><p>Describe la respuesta, contrasta su continuidad en otros perfiles y explica por qué la hipótesis es compatible con los datos. Si falta evidencia, indica qué necesitas verificar antes de confirmarla.</p></article></div><p class="atlas-example-note">Situación didáctica. Ilustra una práctica, sin atribuir resultados a participantes.</p><h2>Cómo funciona la sesión</h2><ol><li><strong>Acordamos el objetivo.</strong> La conversación inicial define qué te interesa revisar y cuánto tiempo conviene dedicarle.</li><li><strong>Justificas tu lectura.</strong> Trabajas sobre un ejemplo y explicas qué observas, qué hipótesis sostienes y qué dudas quedan.</li><li><strong>Revisamos la conclusión.</strong> La retroalimentación se centra en el respaldo de tu lectura y en cómo comunicar sus límites al mandante.</li></ol><p>Las sesiones son individuales, online y en vivo. Pueden centrarse en adquisición, interpretación o comunicación de resultados. El alcance se acuerda antes de reservar.</p><p><a href="/aprender-gpr/#ejemplo-interpretacion">Ver un ejemplo didáctico</a> · <a href="/capacitacion-gpr/">Ver formación para equipos</a></p>`,
    action: 'Consultar el alcance de la mentoría',
    contact: { href: 'https://www.geoanalisis.cl/mentoria-gpr/', label: 'Consultar la mentoría en Geo Análisis', text: 'Geo Análisis coordina la mentoría. Cuenta tu experiencia, tu objetivo y las herramientas que usas.' }
  },
  '/capacitacion-gpr/': {
    title: 'Capacitación GPR para equipos',
    lead: 'Alineen cómo su equipo adquiere datos, interpreta radargramas y explica qué conclusiones puede sostener antes de intervenir.',
    content: `
      <div class="atlas-training-comparison">
        <article><h2>Cuando el equipo adquiere datos</h2><p>Definan qué revisar en terreno para que el analista pueda interpretar los perfiles. Compartan criterios de cobertura, calidad del registro y trazabilidad.</p></article>
        <article><h2>Cuando el equipo revisa informes</h2><p>Identifiquen qué evidencia respalda cada hallazgo y qué preguntas hacer cuando el informe deja dudas sobre ubicación, profundidad o identificación.</p></article>
      </div>
      <p><strong>Formato online en vivo · Hasta seis participantes.</strong> El punto de partida se acuerda según la experiencia del grupo, sus equipos, el software y el objetivo. El uso de registros propios se confirma según sus formatos y permisos.</p>
      <nav aria-label="Programa"><a href="#fundamentos">Nivel 1 · Fundamentos</a> · <a href="#avanzado">Nivel 2 · Análisis avanzado</a> · <a href="#dinamica">Cómo se trabaja</a></nav>

      <section id="fundamentos" class="atlas-training-level">
        <p class="eyebrow">Nivel 01 · 3 sesiones de 2 horas</p>
        <h2>Fundamentos de interpretación GPR</h2>
        <p><strong>Capacidad que se practica.</strong> Revisar un perfil, reconocer respuestas relevantes y explicar qué condiciones de adquisición limitan su lectura.</p>
        <div class="atlas-training-comparison">
          <article><h3>Física y selección de antena</h3><p>Relacionen frecuencia, resolución, permitividad y velocidad. Revisen cómo una velocidad mal estimada cambia la profundidad calculada.</p></article>
          <article><h3>Lectura de respuestas</h3><p>Distingan hipérbolas, interfaces y cambios de amplitud. Comparen la respuesta en perfiles vecinos antes de proponer continuidad.</p></article>
          <article><h3>Artefactos y condiciones del medio</h3><p>Reconozcan cuándo el ruido, la humedad, las arcillas o una malla reducen la utilidad de un registro. Documenten las zonas donde la lectura queda limitada.</p></article>
          <article><h3>Adquisición y control de calidad</h3><p>Revisen orientación, separación de líneas y cobertura de la grilla. Definan qué antecedentes registrar antes de abandonar el área.</p></article>
        </div>
        <p><strong>Ejercicio ilustrativo.</strong> Dos perfiles cruzan una zona con relleno húmedo y muestran una respuesta distinta. El equipo describe qué se ve, comprueba qué parte tiene cobertura suficiente y propone un perfil complementario para resolver la duda.</p>
      </section>

      <section id="avanzado" class="atlas-training-level">
        <p class="eyebrow">Nivel 02 · 4 sesiones de 2 horas</p>
        <h2>Análisis avanzado e informes</h2>
        <p><strong>Capacidad que se practica.</strong> Comparar interpretaciones, justificar una hipótesis con evidencia y escribir una conclusión que el mandante pueda usar con sus límites explícitos.</p>
        <div class="atlas-training-comparison">
          <article><h3>Procesamiento con propósito</h3><p>Revisen tiempo cero, ganancia, filtros y migración según la pregunta técnica. Comparen versiones para distinguir una mejora de lectura de un efecto del procesamiento.</p></article>
          <article><h3>Clasificación de hallazgos</h3><p>Separen observación, hipótesis y verificación. Expliquen qué sustenta una interpretación y qué explicaciones alternativas siguen abiertas.</p></article>
          <article><h3>Ubicación y representación</h3><p>Relacionen perfiles, cortes en planta y referencias espaciales. Revisen qué puede llevarse a un plano y con qué precisión.</p></article>
          <article><h3>Redacción del informe</h3><p>Vinculen cada conclusión con el perfil o plano que la respalda. Incluyan condiciones de adquisición, cobertura, limitaciones y verificaciones recomendadas.</p></article>
        </div>
        <div class="atlas-training-comparison">
          <article><h3>Conclusión inicial</h3><p>«Se detectó una tubería».</p></article>
          <article><h3>Conclusión que el equipo practica</h3><p>«La respuesta se repite en perfiles contiguos y es compatible con un elemento lineal. Su función y material quedan por verificar con antecedentes de redes o una comprobación en terreno».</p></article>
        </div>
        <p class="atlas-example-note">Ejemplo didáctico de redacción. La conclusión depende de la evidencia disponible en cada caso.</p>
      </section>

      <section id="dinamica" class="atlas-training-level">
        <h2>Cómo se trabaja en sesión</h2>
        <ol><li><strong>Diagnóstico.</strong> Revisamos qué decisiones debe tomar el equipo y con qué equipo, software y datos trabaja.</li><li><strong>Práctica.</strong> El grupo revisa un registro, compara lecturas y prepara una explicación común.</li><li><strong>Retroalimentación.</strong> Revisamos qué afirmaciones tienen respaldo, cuáles necesitan reformularse y qué verificación conviene proponer.</li></ol>
        <p>Si el equipo ya adquiere, procesa e interpreta datos, puede consultar por comenzar en el nivel avanzado. <a href="/mentoria/">Para una pregunta individual, revisa la mentoría 1:1</a>.</p>
      </section>`,
    action: 'Consultar nivel y disponibilidad',
    contact: { href: 'https://www.geoanalisis.cl/capacitacion-gpr/', label: 'Cotizar la capacitación en Geo Análisis', text: 'Geo Análisis coordina la capacitación. Indica la experiencia del equipo, el objetivo, las herramientas y cuántas personas participarían.' }
  }
};
function trainingPage(route, { title, lead, content, action, contact }) {
  return `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${title} | GeoRadar.cl</title><meta name="description" content="${lead}"><link rel="canonical" href="https://georadar.cl${route}"><link rel="stylesheet" href="/assets/css/shared.css"></head><body class="page-atlas"><main><header class="hero"><div class="container hero-content"><p class="eyebrow">Formación en georradar</p><h1>${title}</h1><p class="lead">${lead}</p><a class="btn btn-primary" href="#consulta">${action}</a></div></header><section><div class="container">${content}<h2 id="consulta">${action}</h2><p>${contact.text}</p><p><a class="btn btn-primary" href="${contact.href}">${contact.label} ↗</a></p></div></section></main><script src="/assets/js/main.js"></script></body></html>`;
}
for (const route of routes) {
  const relative = route === '/' ? 'index.html' : `${decodeURIComponent(route).replace(/^\//, '')}index.html`;
  const original = trainingPages[route] ? trainingPage(route, trainingPages[route]) : await readFile(path.join(input, relative), 'utf8');
  const { document } = parseHTML(original);
  if (topics[route]) {
    document.querySelector('main')?.remove();
    // Estas páginas antiguas tienen secciones fuera de main.
    for (const node of [...document.body.children]) if (!['SCRIPT', 'NAV', 'FOOTER'].includes(node.tagName)) node.remove();
    document.body.insertAdjacentHTML('afterbegin', educationalMain(...topics[route]));
    for (const script of document.querySelectorAll('script[src]')) if (!script.getAttribute('src').includes('main.js')) script.remove();
  }
  for (const node of document.querySelectorAll('nav.nav, footer, .topbar, .atlas-proof, .case-feature, .cta-final, .equipment-cta, .equipment-mentoring, script[type="application/ld+json"], link[rel*="icon"], meta[http-equiv="refresh"]')) node.remove();
  for (const form of document.querySelectorAll('form[action]')) form.remove();
  for (const meta of document.querySelectorAll('meta')) {
    if (identity.test(meta.getAttribute('content') || '') || /image|author/.test(meta.getAttribute('property') || meta.getAttribute('name') || '')) meta.remove();
  }
  for (const node of document.querySelectorAll('section')) {
    if (identity.test(node.textContent) && /certific|fundador|CIDH|ha ejecutado/.test(node.textContent)) node.remove();
  }
  // Las imágenes requieren revisión individual de derechos, personas y marcas.
  // No se reutilizan en este primer borrador editorial.
  for (const node of document.querySelectorAll('figure, picture, img')) node.remove();
  for (const node of document.querySelectorAll('p, li, h2, h3, blockquote, figcaption')) {
    if (identity.test(node.textContent)) node.remove();
    else if (/1997|2011|Chacalluta|Chuquicamata|Codelco|Metro de Santiago|Cerro Chena|Irán 3037|certificaci[oó]n GSSI desde|la contrataci[oó]n ocurre|Caso real:/i.test(node.textContent)) {
      if (node.matches('p, li')) node.remove();
    }
  }
  for (const anchor of document.querySelectorAll('a[href*="/casos/"]')) {
    const card = anchor.closest('.card, .case-card, .atlas-case-card, .atlas-card, article:not([id])');
    if (card) card.remove();
  }
  for (const anchor of document.querySelectorAll('a[href]')) {
    const href = anchor.getAttribute('href');
    if (/georadarchile\.cl|wa\.me|whatsapp|mailto:|tel:|linkedin\.com/i.test(href)) { anchor.remove(); continue; }
    let url;
    try { url = new URL(href, `https://georadar.cl${route}`); } catch { continue; }
    if (url.hostname === 'georadar.cl' && !allowed.has(url.pathname) && !url.pathname.startsWith('/assets/')) {
      anchor.replaceWith(document.createTextNode(anchor.textContent));
    }
  }
  if (route === '/') {
    document.title = 'GeoRadar.cl | Guías y herramientas para comprender el subsuelo';
    for (const meta of document.querySelectorAll('meta[property="og:title"], meta[name="twitter:title"]')) meta.setAttribute('content', 'Georradar GPR en Chile | Guías y herramientas');
    document.querySelector('.atlas-hero-deck').textContent = 'Guías y herramientas para entender qué muestra una señal de georradar, qué interpretaciones admite y qué conviene verificar antes de intervenir.';
    const hero = document.querySelector('.atlas-hero-grid');
    const decisionSection = document.querySelector('section[aria-labelledby="decidir-title"]');
    decisionSection.innerHTML = `<div class="atlas-container">
      <p class="eyebrow">Elige tu punto de partida</p>
      <h2 id="decidir-title">¿Qué necesitas resolver?</h2>
      <div class="atlas-home-paths">
        <article class="card">${visualFigure(visuals['/biblioteca/como-tomar-decisiones-antes-de-intervenir-el-subsuelo/'])}<h3>¿Me sirve el GPR para este problema?</h3><p>Evalúa el objetivo, el terreno y la profundidad antes de definir una intervención.</p><a href="/herramientas/necesito-gpr/">Evaluar la viabilidad →</a></article>
        <article class="card">${visualFigure(visuals['/biblioteca/que-puede-decirnos-una-senal-gpr-ademas-de-una-imagen/'])}<h3>¿Qué puedo concluir de esta señal?</h3><p>Aprende a distinguir una observación de una hipótesis que requiere verificación.</p><a href="#lectura-radargrama">Ver una muestra de lectura →</a></article>
        <article class="card">${visualFigure(visuals['/biblioteca/capacitacion-georradar-adquirir-procesar-interpretar/'])}<h3>¿Cómo mejoro mi criterio o el de mi equipo?</h3><p>Elige entre revisar una pregunta individual o compartir criterios de trabajo en equipo.</p><a href="#atlas-formacion">Comparar los formatos →</a></article>
      </div>
    </div>`;
    decisionSection.insertAdjacentHTML('afterend', `<section class="atlas-section" id="lectura-radargrama" aria-labelledby="lectura-titulo">
      <div class="atlas-container atlas-home-reading">
        ${visualFigure(['/assets/images/home/radargrama-swath-6-2.webp', 'Perfil GPR con reflexiones curvas y ejes de distancia y profundidad', 'Radargrama real presentado como ejemplo de lectura.'])}
        <div><p class="eyebrow">Muestra de lectura</p><h2 id="lectura-titulo">De la reflexión a una conclusión verificable</h2>
          <ol><li><strong>Observación.</strong> En el perfil aparecen reflexiones curvas en distintas posiciones.</li><li><strong>Hipótesis.</strong> Una curva puede corresponder a un contraste localizado. La forma por sí sola no identifica el objeto.</li><li><strong>Verificación.</strong> Compara perfiles vecinos y antecedentes del sitio antes de atribuirle continuidad o función.</li></ol>
          <a href="/biblioteca/que-puede-decirnos-una-senal-gpr-ademas-de-una-imagen/">Leer la guía de señales GPR →</a>
        </div>
      </div>
    </section><section class="atlas-section atlas-training-links" aria-labelledby="atlas-formacion">
      <div class="atlas-container"><p class="eyebrow">Formación aplicada</p><h2 id="atlas-formacion">Dos formas de practicar el criterio técnico</h2>
        <div class="atlas-training-comparison">
          <article><h3><a href="/mentoria/">Mentoría GPR 1:1</a></h3><p>Trae una pregunta de tu trabajo. Practica cómo fundamentar tu interpretación y explicar qué falta verificar.</p><a href="/mentoria/">Ver la dinámica de la mentoría →</a></article>
          <article><h3><a href="/capacitacion-gpr/">Capacitación GPR para equipos</a></h3><p>Alineen criterios desde la cobertura en terreno hasta las conclusiones del informe. El programa tiene dos niveles.</p><a href="/capacitacion-gpr/">Comparar los dos niveles →</a></article>
        </div>
      </div>
    </section>`);
    hero.firstElementChild.insertAdjacentHTML('afterbegin', '<p class="atlas-kicker">ATLAS GPR · Biblioteca de conocimiento</p>');
    hero.insertAdjacentHTML('beforeend', visualFigure(visuals[route], true));
  }
  if (route === '/aprender-gpr/') {
    const footerPosition = document.querySelector('main') || document.body;
    footerPosition.insertAdjacentHTML('beforeend', '<section id="ejemplo-interpretacion"><div class="container"><p class="eyebrow">Ejemplo didáctico</p><h2>Una reflexión intensa no identifica por sí sola una tubería</h2><p>Una reflexión intensa en un radargrama puede indicar un contraste entre materiales. Antes de atribuirla a una tubería, revisa si la señal se repite en perfiles vecinos y si coincide con los antecedentes del sitio. Si la evidencia es insuficiente, describe la anomalía e indica qué falta verificar.</p><p><a href="/mentoria/">Ver mentoría GPR 1:1</a></p></div></section>');
  }
  if (route === '/herramientas/') {
    document.title = 'Herramientas GPR | Mesa de trabajo ATLAS';
    document.head.insertAdjacentHTML('beforeend', '<link rel="stylesheet" href="/assets/css/atlas-tools-hub.css">');
    const toolsMain = `<main class="atlas-tools-hub">
      <header class="atlas-tool-hero"><div class="container">
        <div><p class="eyebrow">ATLAS GPR · Mesa de trabajo</p><h1>Prepara tu evaluación de georradar</h1><p class="lead">Tres herramientas para definir el problema, revisar si las condiciones son favorables y preparar una conversación sobre la configuración.</p><a class="btn btn-primary" href="#elegir-herramienta">Elegir una herramienta ↓</a></div>
        ${visualFigure(visuals['/biblioteca/no-existe-configuracion-universal-georradar/'])}
      </div></header>
      <section id="elegir-herramienta"><div class="container">
        <p class="eyebrow">Elige según tu pregunta</p><h2>¿En qué punto estás?</h2>
        <div class="atlas-tool-grid">
          <article class="atlas-tool-card"><p class="eyebrow">01 · Pertinencia</p><h3>¿Necesito un estudio GPR?</h3><p>Úsala si todavía estás comparando métodos o definiendo qué necesitas resolver.</p><dl><dt>Qué debes saber</dt><dd>Objetivo, acceso a la superficie, material del objetivo y uso del resultado.</dd><dt>Qué obtienes</dt><dd>Una orientación sobre el método y una lista de antecedentes por reunir.</dd></dl><a class="btn btn-primary" href="/herramientas/necesito-gpr/">Evaluar si necesito GPR →</a></article>
          <article class="atlas-tool-card"><p class="eyebrow">02 · Condiciones del sitio</p><h3>Calculadora de viabilidad</h3><p>Úsala cuando conoces el objetivo y quieres reconocer los factores que pueden limitar la lectura.</p><dl><dt>Qué debes saber</dt><dd>Profundidad estimada, terreno, humedad y prioridad de precisión.</dd><dt>Qué obtienes</dt><dd>Una clasificación orientativa del escenario y condiciones que conviene revisar.</dd></dl><a class="btn btn-primary" href="/herramientas/calculadora-viabilidad-gpr/">Estimar la viabilidad →</a></article>
          <article class="atlas-tool-card"><p class="eyebrow">03 · Configuración inicial</p><h3>Selector de antena GPR</h3><p>Úsalo para relacionar el objetivo, su profundidad y el medio antes de evaluar una configuración.</p><dl><dt>Qué debes saber</dt><dd>Qué buscas, a qué profundidad podría estar y en qué material.</dd><dt>Qué obtienes</dt><dd>Una orientación inicial y los factores a discutir antes de elegir un instrumento.</dd></dl><a class="btn btn-primary" href="/herramientas/selector-antena/">Revisar la configuración →</a></article>
        </div>
      </div></section>
      <section class="atlas-tool-example" aria-labelledby="herramientas-ejemplo"><div class="container">
        <p class="eyebrow">Ejemplo didáctico</p><h2 id="herramientas-ejemplo">Antes de excavar cerca de una red enterrada</h2>
        <ol><li><strong>Define la decisión.</strong> Si necesitas localizar un servicio, revisa si conoces su material y si hay acceso directo a la superficie.</li><li><strong>Reúne las condiciones.</strong> Anota el rango de profundidad, el tipo de terreno y si hay indicios de humedad.</li><li><strong>Identifica lo que falta.</strong> Si desconoces el material o la profundidad, declara esa incertidumbre al comparar métodos y preparar una verificación.</li></ol>
        <aside><strong>Cómo usar el resultado.</strong> Tómalo como una orientación para reunir antecedentes. La detección, la profundidad útil y la configuración dependen de las condiciones reales del sitio.</aside>
        <a href="/biblioteca/por-que-la-profundidad-del-georradar-depende-del-terreno/">Entender los límites de profundidad →</a>
      </div></section>
    </main>`;
    for (const element of [...document.body.children]) {
      if (element.tagName !== 'SCRIPT') element.remove();
    }
    document.body.insertAdjacentHTML('afterbegin', toolsMain);
  }
  if (route === '/biblioteca/') {
    const sectorHeading = [...document.querySelectorAll('h2')]
      .find(heading => heading.textContent.trim() === '¿Por dónde empezar según su proyecto?');
    const sectorSection = sectorHeading?.closest('section');
    if (sectorSection) {
      sectorSection.classList.add('atlas-reading-routes');
      sectorSection.innerHTML = `<div class="container">
        <p class="eyebrow">Rutas de lectura</p>
        <h2>¿Por dónde empezar según su proyecto?</h2>
        <p>Elija la pregunta que necesita resolver y abra la guía recomendada.</p>
        <ul>
          <li><a href="/biblioteca/como-tomar-decisiones-antes-de-intervenir-el-subsuelo/">Antes de excavar o intervenir</a><p>Ordene los antecedentes y defina qué incertidumbre necesita reducir.</p></li>
          <li><a href="/biblioteca/como-detecta-el-georradar-objetos-en-el-hormigon/">Inspección de hormigón</a><p>Revise las respuestas asociadas a armaduras, ductos y otros contrastes.</p></li>
          <li><a href="/biblioteca/localizar-fibra-optica-enterrada-con-georradar/">Redes enterradas</a><p>Distinga el cable, el ducto y las señales indirectas que orientan la búsqueda.</p></li>
          <li><a href="/biblioteca/como-el-georradar-reduce-el-riesgo-en-faenas-mineras/">Faena minera</a><p>Evalúe qué información puede aportar el GPR y qué condiciones limitan su uso.</p></li>
        </ul>
      </div>`;
    }
    for (const [articleRoute, visual] of Object.entries(visuals)) {
      if (!articleRoute.startsWith('/biblioteca/')) continue;
      const card = document.querySelector(`.card a[href="${articleRoute}"]`)?.closest('.card');
      card?.insertAdjacentHTML('afterbegin', visualFigure(visual));
    }
  }
  if (route !== '/' && visuals[route]) {
    const header = document.querySelector('main header, header.hero');
    if (header) header.insertAdjacentHTML('afterend', visualFigure(visuals[route]));
    else (document.querySelector('main') || document.body).insertAdjacentHTML('afterbegin', visualFigure(visuals[route]));
  }
  if (route === '/glosario/') document.querySelector('.hero-content')?.insertAdjacentHTML('beforeend', '<p class="lead">Términos técnicos de georradar explicados en español para comprender métodos, registros y limitaciones.</p>');
  for (const node of document.querySelectorAll('script[src]')) if (/equipos-gpr-selector/.test(node.getAttribute('src'))) node.remove();
  document.body.insertAdjacentHTML('afterbegin', nav);
  document.body.insertAdjacentHTML('beforeend', footer);
  document.head.insertAdjacentHTML('beforeend', '<link rel="icon" href="/favicon.png?v=20261113" type="image/png"><link rel="apple-touch-icon" href="/favicon.png?v=20261113">');
  const style = document.createElement('style');
  style.textContent = '.atlas-editorial-panel{padding:clamp(24px,4vw,48px);border:1px solid #cfc5b7;background:#eee8de;align-self:center}.atlas-editorial-panel h2{font-size:clamp(24px,3vw,38px)}.atlas-editorial-panel ol{list-style:none;padding:0;margin:28px 0}.atlas-editorial-panel li{padding:14px 0;border-top:1px solid #d1c6b6}.atlas-editorial-panel strong,.atlas-editorial-panel span{display:block}.atlas-editorial-panel span{font-size:14px;margin-top:4px}.atlas-editorial-panel a{color:inherit}.hero-grid{grid-template-columns:1fr!important}.atlas-editorial-panel p{margin-top:0}@media(max-width:760px){.atlas-hero-grid{grid-template-columns:1fr!important}.atlas-editorial-panel{margin-top:20px}}';
  style.textContent += '.atlas-technical-figure{margin:clamp(20px,4vw,56px) auto;width:min(100% - 32px,960px);align-self:center}.atlas-hero-grid .atlas-technical-figure{width:100%;margin:0}.atlas-technical-figure img{display:block;width:100%;height:auto;border:1px solid #cfc5b7}.card .atlas-technical-figure{width:100%;margin:0 0 1rem}.card .atlas-technical-figure figcaption{font-size:.8rem}.atlas-technical-figure figcaption,.atlas-example-note{font-size:.875rem;color:#53493e;margin-top:.7rem}.atlas-training-links{background:#eee8de}.atlas-training-level{margin-block:2.5rem;padding:clamp(16px,3vw,36px);border-top:2px solid #a88768;background:#f2ede5}.atlas-training-level h3{margin-top:0}.atlas-training-comparison{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1rem;margin:1.5rem 0}.atlas-training-comparison article{background:#f7f3ed;border:1px solid #cfc5b7;padding:clamp(16px,3vw,30px)}@media(max-width:660px){.atlas-training-comparison{grid-template-columns:1fr}}';
  document.head.appendChild(style);
  if (route === '/') style.textContent += '.atlas-home-paths{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:1rem;margin-top:2rem}.atlas-home-paths .card{display:flex;flex-direction:column;gap:.75rem}.atlas-home-paths .card img{aspect-ratio:3/2;object-fit:cover}.atlas-home-paths .card>a{margin-top:auto}.atlas-home-reading{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:clamp(1rem,4vw,3rem);align-items:center}.atlas-home-reading .atlas-technical-figure{width:100%;margin:0}.atlas-home-reading li{margin-block:.7rem}@media(max-width:760px){.atlas-home-paths,.atlas-home-reading{grid-template-columns:1fr}}';
  let robots = document.querySelector('meta[name="robots"]');
  if (!robots) { robots = document.createElement('meta'); robots.setAttribute('name', 'robots'); document.head.appendChild(robots); }
  robots.setAttribute('content', 'noindex, nofollow');
  const schema = document.createElement('script');
  schema.type = 'application/ld+json';
  schema.textContent = JSON.stringify({ '@context': 'https://schema.org', '@type': 'WebPage', name: document.title, url: `https://georadar.cl${route}`, inLanguage: 'es', isPartOf: { '@type': 'WebSite', name: 'GeoRadar.cl', alternateName: 'ATLAS GPR', url: 'https://georadar.cl/' } });
  document.head.appendChild(schema);
  for (const node of document.querySelectorAll('link[href], script[src], img[src]')) {
    const value = node.getAttribute('href') || node.getAttribute('src');
    if (value.startsWith('/assets/')) pending.add(value.split(/[?#]/)[0]);
  }
  let html = document.toString().replace(/ATLAS GPR \|/g, 'GeoRadar.cl |')
    .replace(/Georadar en Chile · experiencia desde 1997/g, 'Biblioteca de conocimiento GPR')
    .replace(/Evalúa condiciones antes de cotizar\./g, 'Evalúa las condiciones del terreno.')
    .replace(/casos reales/g, 'conceptos aplicados').replace(/Casos reales/g, 'Conceptos aplicados')
    .replace(/Casos, guías/g, 'Conceptos y guías').replace(/herramientas y casos/g, 'herramientas y conceptos');
  const file = path.join(output, relative);
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, html);
}
while (pending.size) {
  const asset = pending.values().next().value;
  pending.delete(asset);
  if (saved.has(asset)) continue;
  if (!asset.startsWith('/assets/') || asset.includes('..')) throw new Error(`Activo fuera de alcance: ${asset}`);
  const source = path.join(root, asset.slice(1));
  const target = path.join(output, asset.slice(1));
  await mkdir(path.dirname(target), { recursive: true });
  if (/\.(css|js)$/.test(asset)) {
    const text = await readFile(source, 'utf8');
    if (identity.test(text) || /wa\.me|mailto:|tel:/.test(text)) throw new Error(`Revisar activo: ${asset}`);
    await writeFile(target, text);
    if (asset.endsWith('.css')) for (const match of text.matchAll(/url\(['"]?([^)'"\s]+)['"]?\)/g)) {
      const resource = match[1];
      if (!/^(?:data:|https?:)/.test(resource)) pending.add(path.posix.resolve(path.posix.dirname(asset), resource).split(/[?#]/)[0]);
    }
  } else await copyFile(source, target);
  saved.add(asset);
}
await copyFile(path.join(root, 'favicon.png'), path.join(output, 'favicon.png'));
saved.add('/favicon.png');
await writeFile(path.join(output, 'robots.txt'), 'User-agent: *\nDisallow: /\n');
await writeFile(path.join(output, '404.html'), '<!doctype html><html lang="es"><meta charset="utf-8"><meta name="robots" content="noindex,nofollow"><title>Página no disponible | GeoRadar.cl</title><h1>Página no disponible</h1><a href="/">Ir a la biblioteca</a></html>');
await writeFile(path.join(output, '_headers'), '/*\n  X-Robots-Tag: noindex, nofollow\n');
const manifest = { created: new Date().toISOString(), output, routes, assets: [...saved], contact: { address: 'contacto@georadar.cl', enabled: true }, excluded: ['casos', 'validacion', 'fotografías corporativas sin revisión'], published: false };
await writeFile('output/atlas-educativo-manifest.json', JSON.stringify(manifest, null, 2));
await writeFile(path.join(output, 'preview-manifest.json'), JSON.stringify(manifest, null, 2));
console.log(`Borrador privado: ${routes.length} páginas, ${saved.size} activos. Sin publicar.\n${output}`);
