import { guides } from './guias-sector.mjs';

// Reparto con Geo Análisis (ADR-013): ATLAS enseña y deriva; Geo Análisis publica los casos completos y vende.
const GEO = 'https://www.geoanalisis.cl';
const metodo = ['/georadar-gpr/', '¿Necesita aplicar esto en un proyecto?', 'Geo Análisis evalúa el sitio, realiza la prospección y entrega los resultados con sus límites.', 'Ver el servicio de georradar'];

// ruta: [destino, pregunta, contexto, texto del enlace]
const services = {
  '/': ['/servicios/', '¿Ya tienes un proyecto definido?', 'Geo Análisis realiza la prospección en terreno y entrega el informe técnico.', 'Ver los servicios de Geo Análisis'],
  '/georadar/': metodo,
  '/equipos-gpr/': metodo,
  '/mineria/': ['/mineria/', '¿Necesita prospectar un área en faena?', 'Geo Análisis realiza prospección GPR en minería antes de intervenir.', 'Ver el servicio para minería'],
  '/utilities/': ['/utilities/', '¿Necesita localizar redes antes de excavar?', 'Geo Análisis combina georradar y localización electromagnética para ubicar redes enterradas.', 'Ver el servicio para redes'],
  '/construccion/': ['/construccion/', '¿Necesita revisar un sector antes de perforar o excavar?', 'Geo Análisis realiza prospección GPR en obras y estructuras.', 'Ver el servicio para construcción'],
  '/forense/': ['/pericias/', '¿Necesita apoyo técnico para una investigación?', 'Geo Análisis realiza prospección no invasiva para peritajes.', 'Ver el servicio de peritajes'],
  '/biblioteca/como-influye-la-frecuencia-de-antena-gpr/': metodo,
  '/biblioteca/que-hace-que-un-suelo-sea-dificil-para-el-gpr/': metodo,
  '/biblioteca/como-tomar-decisiones-antes-de-intervenir-el-subsuelo/': metodo,
  '/biblioteca/por-que-la-profundidad-del-georradar-depende-del-terreno/': metodo,
  '/biblioteca/como-afecta-la-humedad-al-georradar/': metodo,
  '/biblioteca/que-puede-detectar-el-georradar-en-infraestructura-ferroviaria/': metodo,
  '/biblioteca/no-existe-configuracion-universal-georradar/': metodo,
  '/biblioteca/que-puede-decirnos-una-senal-gpr-ademas-de-una-imagen/': ['/informes-tecnicos/', '¿Necesita un informe que respalde una decisión?', 'Geo Análisis entrega informes con hallazgos, evidencia y límites de interpretación.', 'Ver qué incluye un informe técnico'],
  '/biblioteca/como-detecta-el-georradar-objetos-en-el-hormigon/': ['/construccion/', '¿Necesita revisar una losa o un muro antes de perforar?', 'Geo Análisis realiza prospección GPR en estructuras de hormigón.', 'Ver el servicio para construcción'],
  '/biblioteca/como-el-georradar-reduce-el-riesgo-en-faenas-mineras/': ['/mineria/', '¿Necesita prospectar un área en faena?', 'Geo Análisis realiza prospección GPR en minería antes de intervenir.', 'Ver el servicio para minería'],
  '/biblioteca/como-elegir-empresa-de-georradar/': ['/servicios/', '¿Está comparando proveedores?', 'GeoRadar.cl deriva los servicios a Geo Análisis. Evalúelo con los mismos criterios de esta guía.', 'Ver los servicios de Geo Análisis'],
  '/biblioteca/georradar-en-aluviones-busqueda-de-personas/': ['/pericias/', '¿Necesita apoyo técnico para una búsqueda?', 'Geo Análisis realiza prospección no invasiva y comunica sus límites.', 'Ver el servicio de peritajes'],
  '/biblioteca/localizar-fibra-optica-enterrada-con-georradar/': ['/utilities/', '¿Necesita localizar redes antes de excavar?', 'Geo Análisis combina georradar y localización electromagnética para ubicar redes enterradas.', 'Ver el servicio para redes'],
  '/biblioteca/capacitacion-georradar-adquirir-procesar-interpretar/': ['/capacitacion-gpr/', '¿Necesita formar a su equipo?', 'Geo Análisis dicta la capacitación y acuerda el nivel según la experiencia del grupo.', 'Cotizar una capacitación'],
  '/aprender-gpr/': ['/capacitacion-gpr/', '¿Necesita formar a su equipo?', 'Geo Análisis dicta la capacitación y acuerda el nivel según la experiencia del grupo.', 'Cotizar una capacitación'],
  '/herramientas/necesito-gpr/': ['/contacto/', '¿Quiere revisar su caso con un especialista?', 'Lleve a Geo Análisis los antecedentes que reunió con esta herramienta.', 'Consultar un proyecto'],
  '/herramientas/calculadora-viabilidad-gpr/': metodo,
  '/herramientas/selector-antena/': metodo,
};

// Resumen didáctico. El caso completo vive en la misma ruta de Geo Análisis.
export const cases = {
  '/construccion/casos/prospeccion-aeropuerto-chacalluta/': {
    title: 'Aeropuerto Chacalluta: redes bajo un terminal en operación', sector: 'Construcción',
    problem: 'Se preparaban excavaciones en el edificio de embarque y zonas de calle. El subsuelo concentraba redes con planos imprecisos o desactualizados.',
    method: 'Se combinaron antenas de 200 y 600 MHz con un localizador electromagnético. Los perfiles se georreferenciaron para llevar los hallazgos a los planos de obra.',
    lesson: 'Dos frecuencias responden preguntas distintas: una alcanza más profundidad y la otra entrega más detalle.',
    guide: ['/biblioteca/como-influye-la-frecuencia-de-antena-gpr/', 'Cómo influye la frecuencia de la antena'] },
  '/forense/casos/cip-san-joaquin-cerro-chena/': {
    title: 'CIP San Joaquín y Cerro Chena: prospectar sin alterar el sitio', sector: 'Forense',
    problem: 'Una investigación judicial necesitaba antecedentes del subsuelo sin excavar ni comprometer la evidencia.',
    method: 'Se realizaron barridos en grillas georreferenciadas, con registro trazable y sin remover terreno. Los resultados corresponden al proceso judicial y no se publican.',
    lesson: 'El georradar orienta a un equipo forense. No confirma por sí solo la presencia de restos.',
    guide: ['/forense/', 'Qué aporta el GPR a una investigación'] },
  '/forense/casos/sitio-iran-3037-venda-sexy/': {
    title: 'Sitio de Memoria Irán 3037: estudiar un lugar protegido', sector: 'Forense',
    problem: 'Un sitio de memoria requería un estudio del subsuelo que preservara el lugar y su valor como posible fuente de evidencia.',
    method: 'Se realizaron barridos en grillas georreferenciadas, sin excavar. Los resultados corresponden a la organización solicitante y no se publican.',
    lesson: 'Cuando preservar el sitio es la prioridad, un método no invasivo permite reunir antecedentes antes de decidir una intervención.',
    guide: ['/forense/', 'Qué aporta el GPR a una investigación'] },
  '/mineria/casos/liberacion-areas-division-andina/': {
    title: 'División Andina: revisar un área sin planos previos', sector: 'Minería',
    problem: 'Se requería excavar en un sector del Tranque Ovejería sin planos, esquemas ni fotografías de referencia.',
    method: 'Se usaron un localizador electromagnético, un detector de objetos metálicos y georradar en 8 grillas, con pasadas longitudinales y transversales.',
    lesson: 'Un solo instrumento puede omitir interferencias. Comparar métodos ayuda a reconocer qué limita a cada uno.',
    guide: ['/biblioteca/que-hace-que-un-suelo-sea-dificil-para-el-gpr/', 'Qué hace difícil un suelo para el GPR'] },
  '/mineria/casos/socavones-espesador-t5/': {
    title: 'Espesador T5: evaluar posibles vacíos bajo una estructura', sector: 'Minería',
    problem: 'Antes de intervenir el Espesador T5 de Codelco Chuquicamata, se necesitaba saber si había indicios de vacíos o socavones bajo la estructura.',
    method: 'La campaña de noviembre de 2024 cubrió 4.630 m² con 24 grillas. Los registros se analizaron en conjunto con los antecedentes del sitio.',
    lesson: 'Una anomalía aislada no equivale a una conclusión. El estudio sirvió para priorizar dónde verificar.',
    guide: ['/biblioteca/como-tomar-decisiones-antes-de-intervenir-el-subsuelo/', 'Cómo decidir antes de intervenir el subsuelo'] },
  '/utilities/casos/accesos-metro-de-santiago/': {
    title: 'Metro de Santiago: ubicar redes antes de excavar accesos', sector: 'Redes',
    problem: 'Los accesos de más de 13 estaciones requerían excavar en zonas urbanas con redes de agua, gas, electricidad y telecomunicaciones.',
    method: 'Entre 2017 y 2018 se repitió un mismo protocolo en cada acceso: georradar, localizador electromagnético y grillas georreferenciadas.',
    lesson: 'Los planos disponibles pueden estar incompletos. En la mayoría de los accesos había servicios sin documentar o en otra posición.',
    guide: ['/biblioteca/localizar-fibra-optica-enterrada-con-georradar/', 'Cómo se localizan redes enterradas'] },
};
export const externalCanonical = route => cases[route] ? GEO + route : null;

function setMeta(document, title, description, canonical) {
  document.title = title;
  for (const node of document.querySelectorAll('meta[name="description"], meta[property^="og:"], meta[name^="twitter:"], link[rel="canonical"]')) node.remove();
  document.head.insertAdjacentHTML('beforeend', `<meta name="description" content="${description}"><link rel="canonical" href="${canonical}"><meta property="og:title" content="${title}"><meta property="og:description" content="${description}"><meta property="og:url" content="${canonical}">`);
}

function replaceContent(document, main) {
  for (const node of [...document.body.children]) if (!['NAV', 'FOOTER', 'SCRIPT'].includes(node.tagName)) node.remove();
  document.querySelector('nav.nav').insertAdjacentHTML('afterend', main);
}

export function connect(document, route) {
  const item = cases[route];
  if (item) {
    setMeta(document, `${item.title} | GeoRadar.cl`, item.problem, GEO + route);
    replaceContent(document, `<main><header class="hero"><div class="container hero-content"><p class="eyebrow">Caso de aplicación · ${item.sector}</p><h1>${item.title}</h1><p class="lead">${item.problem}</p></div></header><section><div class="container"><h2>Cómo se abordó</h2><p>${item.method}</p><h2>Qué enseña este caso</h2><p>${item.lesson}</p><p><a href="${item.guide[0]}">${item.guide[1]} →</a></p><div class="card atlas-service"><h2>Caso completo</h2><p>Geo Análisis publica el contexto, el método y el alcance del trabajo.</p><a class="btn btn-primary" href="${GEO + route}">Ver el caso completo en Geo Análisis ↗</a></div><p>Caso histórico de la trayectoria profesional del equipo. Sus resultados no garantizan resultados equivalentes en otros sitios.</p><p><a href="/casos/">Ver todos los casos</a></p></div></section></main>`);
  } else if (route === '/casos/') {
    document.body.classList.add('page-atlas');
    const cards = Object.entries(cases).map(([url, c]) => `<article class="card"><p class="eyebrow">${c.sector}</p><h2><a href="${url}">${c.title}</a></h2><p>${c.lesson}</p></article>`).join('');
    replaceContent(document, `<main><header class="hero"><div class="container hero-content"><p class="eyebrow">Casos de aplicación</p><h1>Casos de aplicación GPR</h1><p class="lead">Qué se necesitaba resolver en cada trabajo y qué enseña sobre el método.</p></div></header><section><div class="container"><div class="atlas-case-list">${cards}</div><p><a href="${GEO}/casos-de-exito/">Ver los casos completos en Geo Análisis ↗</a></p></div></section></main>`);
  } else if (services[route]) {
    const slot = document.getElementById('casos-aplicados');
    if (slot) slot.outerHTML = guides[route].cases;
    const [target, question, context, label] = services[route];
    const block = `<section class="atlas-service-section"><div class="container"><div class="card atlas-service"><h2>${question}</h2><p>${context}</p><a class="btn btn-outline" href="${GEO + target}">${label} ↗</a></div></div></section>`;
    document.querySelector('footer').insertAdjacentHTML('beforebegin', block);
  } else return;
  document.head.insertAdjacentHTML('beforeend', '<style>.atlas-service{margin-block:1.5rem;max-width:760px}.atlas-service h2{font-size:1.35rem;margin-top:0}.atlas-service-section{padding-block:1.5rem}.atlas-case-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1.5rem;margin-bottom:1.5rem}.atlas-case-list h2{font-size:1.25rem;margin:.3rem 0}@media(max-width:700px){.atlas-case-list{grid-template-columns:minmax(0,1fr)}}</style>');
}
