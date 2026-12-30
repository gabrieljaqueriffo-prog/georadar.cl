// Guías de sector y de equipos. Textos aprobados el 2026-12-30.
// `cases` se inserta en la etapa de producción, porque el borrador educativo no incluye las rutas de casos.
export const guides = {
  '/mineria/': {
    title: `Georradar en minería: usos y límites`,
    description: `Qué puede detectar el georradar en una faena minera antes de excavar, qué terrenos lo limitan y cómo se prepara un estudio.`,
    h1: `Georradar en minería: qué detecta y cuándo falla`,
    lead: `El georradar (GPR) ayuda a reconocer redes enterradas, rellenos y posibles vacíos en una faena antes de excavar o perforar. No indica por sí solo qué es cada objeto. Su alcance depende sobre todo de la conductividad del terreno.`,
    body: `<h2>Qué puede detectar</h2>
<ul><li><strong>Infraestructura enterrada:</strong> ductos, cables y tuberías que no aparecen en los planos o que figuran en otra posición.</li><li><strong>Rellenos y cambios de material:</strong> zonas donde el terreno fue removido o donde cambia una capa.</li><li><strong>Posibles vacíos:</strong> respuestas compatibles con cavidades o pérdida de apoyo bajo losas y estructuras.</li><li><strong>Fracturas y contactos en roca:</strong> el método se usa para <a href="https://stacks.cdc.gov/view/cdc/235841">estudiar la geología cercana, las fallas y los peligros en minas</a>, dentro de su alcance.</li></ul>
<p>El equipo registra contrastes eléctricos entre materiales. Si el objeto y el terreno se parecen, puede no haber una respuesta visible.</p>
<h2>Qué limita el resultado en una faena</h2>
<ul><li><strong>Arcilla húmeda y agua salina:</strong> atenúan la señal. En los casos más desfavorables, la penetración puede reducirse <a href="https://19january2025snapshot.epa.gov/environmental-geophysics/ground-penetrating-radar-gpr/index.html">a centímetros</a>.</li><li><strong>Suelos con sales:</strong> en sectores del norte de Chile, el caliche salado puede reducir el alcance.</li><li><strong>Metal en superficie:</strong> mallas, planchas y estructuras cercanas pueden ocultar lo que está debajo o agregar reflejos.</li><li><strong>Acceso:</strong> un sector que no se puede recorrer queda sin información. El informe debe indicarlo.</li></ul>
<h2>Cómo se prepara un estudio</h2>
<ol><li>Definir la decisión: excavar, perforar, instalar una fundación o revisar una losa.</li><li>Reunir planos, permisos y antecedentes de intervenciones anteriores.</li><li>Probar la respuesta del terreno en un sector pequeño antes de cubrir toda el área.</li><li>Recorrer el área en líneas cruzadas y registrar la posición de cada perfil.</li><li>Comparar el georradar con un localizador electromagnético cuando se buscan redes.</li><li>Verificar los puntos críticos antes de intervenir, por ejemplo con una excavación controlada.</li></ol>`,
    cases: `<h2>Qué enseñan dos casos</h2>
<p>En <a href="/mineria/casos/liberacion-areas-division-andina/">División Andina</a> no había planos del área. Se compararon tres instrumentos, porque uno solo puede omitir interferencias.</p>
<p>En el <a href="/mineria/casos/socavones-espesador-t5/">Espesador T5</a> se buscaron indicios de vacíos bajo una estructura. El estudio sirvió para priorizar dónde verificar.</p>`,
    faq: `<h2>Preguntas frecuentes</h2>
<h3>¿A qué profundidad llega el georradar en una mina?</h3><p>No hay una cifra única. Depende del terreno, la antena y el tamaño del objeto. Una prueba en el lugar entrega una respuesta más confiable que la ficha del equipo.</p>
<h3>¿Puede confirmar que hay un socavón?</h3><p>Puede mostrar una anomalía compatible con un vacío. Confirmarlo requiere otra evidencia, como una perforación o una inspección.</p>
<h3>¿Un área sin anomalías está libre de interferencias?</h3><p>No necesariamente. Puede haber objetos pequeños, profundos o sin contraste suficiente. Por eso el resultado se usa junto con planos y otros controles.</p>
<h2>Para seguir leyendo</h2><ul><li><a href="/biblioteca/como-el-georradar-reduce-el-riesgo-en-faenas-mineras/">Cómo el georradar reduce el riesgo en faenas mineras</a></li><li><a href="/biblioteca/que-hace-que-un-suelo-sea-dificil-para-el-gpr/">Qué hace difícil un suelo</a></li><li><a href="/equipos-gpr/">Cómo elegir un equipo GPR</a></li><li><a href="/herramientas/calculadora-viabilidad-gpr/">Calculadora de viabilidad</a></li></ul>`,
  },
  '/utilities/': {
    title: `Cómo localizar redes enterradas con GPR`,
    description: `Cómo se localizan tuberías y cables enterrados con georradar y localizador electromagnético, qué detecta cada uno y qué conviene verificar.`,
    h1: `Cómo se localizan redes y tuberías enterradas`,
    lead: `Para localizar redes enterradas se combinan planos, inspección de cámaras, localizador electromagnético y georradar. Ningún instrumento funciona en todos los suelos ni detecta todas las redes. La posición exacta se confirma dejando la red a la vista en los puntos críticos.`,
    body: `<h2>Qué aporta cada método</h2>
<div class="atlas-table" role="region" aria-label="Tabla comparativa" tabindex="0"><table><thead><tr><th scope="col">Método</th><th scope="col">Qué puede mostrar</th><th scope="col">Qué puede omitir</th></tr></thead><tbody><tr><th scope="row">Planos y cámaras</th><td>Recorrido probable y tipo de red</td><td>Redes sin registrar o cambios de trazado</td></tr><tr><th scope="row">Localizador electromagnético</th><td>Cables y tuberías metálicas con una señal rastreable</td><td>Plástico y hormigón sin cable trazador ni sonda</td></tr><tr><th scope="row">Georradar</th><td>Objetos metálicos y no metálicos con contraste suficiente</td><td>Objetos pequeños o profundos, y redes en suelos muy conductivos</td></tr><tr><th scope="row">Excavación controlada</th><td>Posición, profundidad y material en ese punto</td><td>Lo que ocurre fuera del punto abierto</td></tr></tbody></table></div>
<p>El localizador detecta <a href="https://www.radiodetection.com/sites/default/files/Theory-cable-pipe-location.pdf">campos magnéticos, no tuberías</a>. Por eso, la ausencia de señal no demuestra que el terreno esté libre. Un cable energizado y sin carga, por ejemplo, puede no entregar la señal esperada.</p>
<h2>Qué limita la localización</h2>
<p>Las arcillas húmedas reducen el alcance del georradar. Un <a href="https://www.nap.edu/read/22265/chapter/9">informe de las Academias Nacionales de Estados Unidos</a> señala que ninguna herramienta sirve por sí sola en todos los suelos y recomienda combinar métodos.</p>
<p>También influyen el diámetro de la red, su profundidad y las instalaciones cercanas. Dos ductos muy próximos pueden verse como una sola respuesta.</p>
<h2>Cómo se trabaja, paso a paso</h2>
<ol><li>Solicitar planos a los dueños de las redes y marcar las cámaras visibles.</li><li>Rastrear los cables y las tuberías metálicas con el localizador.</li><li>Recorrer el área con georradar en líneas cruzadas.</li><li>Comparar los resultados y marcar por separado lo confirmado, lo probable y lo que sigue en duda.</li><li>Verificar los cruces y puntos críticos con una excavación controlada.</li></ol>
<h2>Qué tan confiable es un plano de redes</h2>
<p>La autoridad vial de Estados Unidos usa <a href="https://www.fhwa.dot.gov/programadmin/sueindex.cfm">cuatro niveles de calidad</a>. Aquí se citan como referencia técnica, no como una exigencia chilena.</p>
<div class="atlas-table" role="region" aria-label="Tabla comparativa" tabindex="0"><table><thead><tr><th scope="col">Nivel</th><th scope="col">En qué se basa</th></tr></thead><tbody><tr><th scope="row">D</th><td>Planos existentes o información verbal</td></tr><tr><th scope="row">C</th><td>Planos comparados con cámaras y elementos visibles</td></tr><tr><th scope="row">B</th><td>Métodos geofísicos de superficie, como el georradar</td></tr><tr><th scope="row">A</th><td>Red expuesta y medida en puntos definidos</td></tr></tbody></table></div>
<p>El georradar aporta información para el nivel B. No reemplaza la verificación del nivel A.</p>`,
    cases: `<h2>Qué enseña un caso</h2>
<p>En los <a href="/utilities/casos/accesos-metro-de-santiago/">accesos de Metro de Santiago</a>, la mayoría de los sectores tenía servicios sin documentar o en otra posición. Los planos fueron el punto de partida, no la respuesta final.</p>`,
    faq: `<h2>Preguntas frecuentes</h2>
<h3>¿El georradar detecta tuberías de plástico?</h3><p>Puede detectarlas si existe contraste con el terreno y si su tamaño y profundidad lo permiten. No está garantizado.</p>
<h3>¿Puede distinguir una tubería de agua de una de gas?</h3><p>No por la señal solamente. El tipo de red se determina con planos, cámaras o verificación directa.</p>
<h3>¿Localiza fibra óptica?</h3><p>A veces detecta el ducto que la contiene. La guía sobre <a href="/biblioteca/localizar-fibra-optica-enterrada-con-georradar/">fibra óptica enterrada</a> explica cada situación.</p>
<h2>Para seguir leyendo</h2><ul><li><a href="/biblioteca/como-tomar-decisiones-antes-de-intervenir-el-subsuelo/">Cómo tomar decisiones antes de intervenir el subsuelo</a></li><li><a href="/herramientas/necesito-gpr/">¿Necesito georradar?</a></li></ul>`,
  },
  '/construccion/': {
    title: `Georradar en construcción y hormigón`,
    description: `Qué puede mostrar el georradar antes de perforar una losa o excavar en una obra: armaduras, ductos, vacíos y límites del método.`,
    h1: `Georradar en construcción: qué revisar antes de perforar o excavar`,
    lead: `El georradar ayuda a ubicar armaduras y ductos en el hormigón, y redes, rellenos o posibles vacíos en el terreno. Conviene usarlo antes de fijar los puntos de corte o excavación. No mide la resistencia del hormigón ni reemplaza una evaluación estructural.`,
    body: `<h2>Qué puede mostrar</h2>
<h3>En losas y muros</h3>
<ul><li>Posición aproximada de barras, mallas y ductos.</li><li>Profundidad estimada de esos elementos.</li><li>Cambios internos y vacíos que contienen aire o agua en cantidad suficiente.</li></ul>
<h3>En el terreno</h3>
<ul><li>Redes enterradas y fundaciones antiguas.</li><li>Rellenos y cambios entre capas.</li><li>Posibles vacíos bajo pavimentos y radieres.</li></ul>
<h2>Qué puede ocultar un objeto</h2>
<ul><li><strong>Doble malla:</strong> la armadura superior puede <a href="https://infotechnology.fhwa.dot.gov/ground-penetrating-radar-locating-reinforcement">ocultar la inferior</a>. Una malla muy cerrada puede bloquear la señal.</li><li><strong>Humedad y cloruros:</strong> atenúan la señal en el hormigón.</li><li><strong>Barras muy juntas:</strong> si están separadas por menos de 3 o 4 cm, pueden verse como una sola respuesta.</li><li><strong>Espesor de un vacío:</strong> es difícil de estimar, porque <a href="https://infotechnology.fhwa.dot.gov/ground-penetrating-radar-defect-detection-concrete">el fondo del vacío muchas veces no se ve</a>.</li></ul>
<h2>Qué antena se usa</h2>
<p>El hormigón se revisa con frecuencias altas, porque los objetos son pequeños y están cerca. El rango habitual va de 600 MHz a 2,3 GHz. Con 600 MHz, la penetración suele ser de 30 a 50 cm.</p>
<p>Para buscar redes o rellenos en el terreno se usan frecuencias más bajas. Ganan profundidad y pierden detalle.</p>
<h2>Cómo se prepara una revisión</h2>
<ol><li>Marcar en terreno los puntos previstos de perforación, corte o excavación.</li><li>Reunir planos estructurales y de instalaciones.</li><li>Confirmar que la superficie esté despejada y accesible.</li><li>Recorrer cada zona en dos direcciones.</li><li>Calibrar la profundidad con un elemento conocido o con una <a href="https://infotechnology.fhwa.dot.gov/ground-penetrating-radar-locating-reinforcement">perforación de control</a>.</li><li>Marcar los hallazgos y ajustar los puntos antes de intervenir.</li></ol>`,
    cases: `<h2>Qué enseña un caso</h2>
<p>En el <a href="/construccion/casos/prospeccion-aeropuerto-chacalluta/">Aeropuerto Chacalluta</a> se usaron antenas de 200 y 600 MHz junto con un localizador electromagnético. Cada frecuencia respondió una pregunta distinta sobre el mismo terreno.</p>`,
    faq: `<h2>Preguntas frecuentes</h2>
<h3>¿El georradar mide el diámetro de una barra?</h3><p>No conviene usarlo para definir el diámetro con exactitud. Su uso principal es ubicar la barra y estimar su profundidad.</p>
<h3>¿Detecta tensores en una losa postensada?</h3><p>Puede ayudar a ubicarlos si no quedan ocultos por otra armadura. Antes de cortar, la posición debe revisarse con los planos y el responsable estructural.</p>
<h3>¿Cuándo conviene hacer el estudio?</h3><p>Antes de fijar los puntos de intervención. Así todavía es posible mover una perforación o cambiar un trazado.</p>
<h2>Para seguir leyendo</h2><ul><li><a href="/biblioteca/como-detecta-el-georradar-objetos-en-el-hormigon/">Cómo detecta el georradar objetos en el hormigón</a></li><li><a href="/herramientas/selector-antena/">Selector de antena</a></li><li><a href="/equipos-gpr/">Cómo elegir un equipo GPR</a></li></ul>`,
  },
  '/forense/': {
    title: `Georradar forense: qué aporta y sus límites`,
    description: `Cómo el georradar orienta una búsqueda forense sin excavar, por qué no identifica restos y qué se debe registrar durante el trabajo.`,
    h1: `Georradar forense: qué aporta a una investigación`,
    lead: `El georradar puede señalar zonas donde el terreno parece alterado, sin excavar. Con esa información, un equipo forense decide dónde buscar primero. El método no identifica restos humanos ni reemplaza la excavación a cargo de especialistas.`,
    body: `<h2>Qué puede señalar</h2>
<ul><li>Cambios compatibles con una excavación antigua y su relleno.</li><li>Interrupciones en las capas del terreno.</li><li>Objetos o estructuras enterradas con contraste suficiente.</li><li>Sectores que conviene priorizar y sectores que quedaron sin cobertura.</li></ul>
<p>La señal suele responder a la <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10459563">alteración del suelo, no a los restos</a>. Una raíz, una piedra o una zanja de servicios también pueden producir una anomalía.</p>
<h2>Qué dificulta una búsqueda</h2>
<ul><li><strong>Tipo de suelo:</strong> el contenido de arcilla y la humedad pueden reducir el alcance.</li><li><strong>Tiempo transcurrido:</strong> el contraste de una alteración puede cambiar con los años.</li><li><strong>Terreno irregular:</strong> raíces, piedras y rellenos aumentan las respuestas ambiguas.</li><li><strong>Resultados de otros lugares:</strong> un <a href="https://nij.ojp.gov/library/publications/detecting-buried-remains-using-ground-penetrating-radar">estudio controlado de 30 meses</a> mostró que el suelo influye en la detección. Sus resultados corresponden a un sitio y no se trasladan sin más a otro.</li></ul>
<h2>Qué se debe registrar</h2>
<ol><li>La pregunta de la investigación y el área autorizada.</li><li>El equipo, la antena y la configuración usada.</li><li>La posición de cada línea y de los sectores inaccesibles.</li><li>Los archivos originales, separados de los archivos procesados.</li><li>Los cambios de procesamiento y el motivo de cada uno.</li><li>Las anomalías, con su ubicación y las explicaciones alternativas.</li></ol>
<p>Este registro permite que otra persona revise el trabajo. El valor del informe como prueba lo determina el tribunal en cada proceso.</p>
<h2>Cómo se comunica una anomalía</h2>
<div class="atlas-table" role="region" aria-label="Tabla comparativa" tabindex="0"><table><thead><tr><th scope="col">Conclusión sin respaldo suficiente</th><th scope="col">Conclusión que se puede sostener</th></tr></thead><tbody><tr><th scope="row">“Se encontró una fosa”</th><td>“Se observa una alteración compatible con una excavación. Se recomienda verificarla”</td></tr><tr><th scope="row">“No hay nada en el sector”</th><td>“No se observaron anomalías en el área cubierta, con las limitaciones indicadas”</td></tr></tbody></table></div>`,
    cases: `<h2>Qué enseñan dos casos</h2>
<p>Los resúmenes de <a href="/forense/casos/cip-san-joaquin-cerro-chena/">CIP San Joaquín y Cerro Chena</a> y del <a href="/forense/casos/sitio-iran-3037-venda-sexy/">Sitio de Memoria Irán 3037</a> explican cómo se prospectó sin alterar el lugar. Los resultados no se publican.</p>`,
    faq: `<h2>Preguntas frecuentes</h2>
<h3>¿El georradar puede encontrar restos humanos?</h3><p>Puede orientar hacia zonas alteradas. No puede confirmar que una anomalía corresponda a restos.</p>
<h3>¿Un resultado sin anomalías descarta un entierro?</h3><p>No. El objetivo puede estar fuera del alcance, sin contraste o en un sector que no se recorrió.</p>
<h3>¿Sirve después de un aluvión?</h3><p>Puede apoyar la búsqueda en algunas condiciones, con límites importantes. Están explicados en la guía sobre <a href="/biblioteca/georradar-en-aluviones-busqueda-de-personas/">búsqueda de personas en aluviones</a>.</p>
<h2>Para seguir leyendo</h2><ul><li><a href="/georadar/">Qué puede detectar el georradar</a></li><li><a href="/biblioteca/que-puede-decirnos-una-senal-gpr-ademas-de-una-imagen/">Qué puede decirnos una señal GPR</a></li></ul>`,
  },
  '/equipos-gpr/': {
    title: `Equipos GPR: cómo elegir antena y sistema`,
    description: `Cómo comparar equipos de georradar según el objetivo, el terreno, la antena y la superficie. Incluye preguntas para revisar una ficha técnica.`,
    h1: `Equipos GPR: cómo elegir antena y sistema`,
    lead: `Para elegir un equipo GPR se parte por el objeto que se busca, su profundidad y el terreno. Después se comparan la antena, el formato y el programa de análisis. Ningún equipo sirve para todos los trabajos.`,
    body: `<h2>La frecuencia: detalle o profundidad</h2>
<p>Una frecuencia baja alcanza más profundidad, pero muestra menos detalle. Una alta entrega más detalle a menor profundidad. La <a href="https://clu-in.org/characterization/technologies/gpr.cfm">agencia ambiental de Estados Unidos</a> publica esta orientación inicial:</p>
<div class="atlas-table" role="region" aria-label="Tabla comparativa" tabindex="0"><table><thead><tr><th scope="col">Profundidad del objetivo</th><th scope="col">Frecuencia de referencia</th></tr></thead><tbody><tr><th scope="row">0,5 m</th><td>1.000 MHz</td></tr><tr><th scope="row">1 m</th><td>500 MHz</td></tr><tr><th scope="row">2 m</th><td>200 MHz</td></tr><tr><th scope="row">5 m</th><td>100 MHz</td></tr><tr><th scope="row">10 m</th><td>50 MHz</td></tr></tbody></table></div>
<p>Son valores orientativos, no profundidades garantizadas. La misma fuente advierte que, en arcillas conductivas, la penetración suele ser menor a 1 m.</p>
<h2>El formato según el trabajo</h2>
<div class="atlas-table" role="region" aria-label="Tabla comparativa" tabindex="0"><table><thead><tr><th scope="col">Formato</th><th scope="col">Dónde puede ser útil</th><th scope="col">Qué revisar</th></tr></thead><tbody><tr><th scope="row">Equipo manual de alta frecuencia</th><td>Losas, muros y zonas pequeñas</td><td>Resolución y acceso a esquinas</td></tr><tr><th scope="row">Carro con una o dos frecuencias</th><td>Veredas, patios y obras</td><td>Terreno, maniobra y posicionamiento</td></tr><tr><th scope="row">Arreglo de varios canales</th><td>Superficies extensas y regulares</td><td>Separación entre canales, traslado y tiempo de análisis</td></tr><tr><th scope="row">Antena de baja frecuencia</th><td>Capas y objetivos profundos o grandes</td><td>Menor detalle, ruido externo y espacio disponible</td></tr></tbody></table></div>
<h2>Siete preguntas antes de comparar fichas</h2>
<ol><li>¿Qué objeto se busca y cuál es su tamaño?</li><li>¿A qué profundidad podría estar?</li><li>¿El terreno es seco, húmedo, arcilloso o salino?</li><li>¿Qué superficie se debe cubrir y cómo es el acceso?</li><li>¿Se necesita posicionamiento GNSS o basta una grilla local?</li><li>¿En qué formato se exportan los datos y con qué programa se abren?</li><li>¿Quién adquirirá, procesará e interpretará los registros?</li></ol>
<h2>Errores comunes al comparar</h2>
<ul><li>Elegir por la profundidad máxima de la ficha, sin considerar el terreno.</li><li>Suponer que más canales resuelven un suelo desfavorable.</li><li>Dejar fuera el tiempo de procesamiento y la capacitación.</li><li>Decidir sin una prueba en un sitio parecido al de trabajo.</li></ul>`,
    cases: ``,
    faq: `<h2>Preguntas frecuentes</h2>
<h3>¿Cuál es el mejor equipo de georradar?</h3><p>Depende del objetivo. Un equipo adecuado para hormigón puede ser poco útil para una tubería profunda.</p>
<h3>¿Conviene un equipo de doble frecuencia?</h3><p>Puede ser útil cuando se necesita detalle cerca de la superficie y mayor alcance en un mismo recorrido. No elimina los límites del suelo.</p>
<h3>¿El equipo identifica los objetos automáticamente?</h3><p>No. El programa puede ayudar a marcar respuestas, pero una persona debe interpretarlas y compararlas con otros antecedentes.</p>
<p>Esta página entrega criterios generales y no constituye una oferta de equipos.</p>
<h2>Para seguir leyendo</h2><ul><li><a href="/biblioteca/como-influye-la-frecuencia-de-antena-gpr/">Cómo influye la frecuencia de antena</a></li><li><a href="/biblioteca/no-existe-configuracion-universal-georradar/">Por qué no existe una configuración universal</a></li><li><a href="/herramientas/selector-antena/">Selector de antena</a></li></ul>`,
  },
};
