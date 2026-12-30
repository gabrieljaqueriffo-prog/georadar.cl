# ADR-013: Geo Análisis publica los casos completos y vende; ATLAS enseña y deriva

**Estado:** Propuesto. Queda aprobado al fusionar este cambio.
**Fecha:** 2026-12-30
**Reemplaza parcialmente:** ADR-004 (ubicación de los casos completos y sitio de la empresa) y ADR-012 (sitio donde se vende la formación)

## Contexto

Geo Análisis (geoanalisis.cl) es hoy el sitio de la empresa. El 2026-12-30, 36 de las 37 páginas del sitemap de ATLAS tenían una copia casi idéntica en geoanalisis.cl. Ambos sitios ofrecían además capacitación y mentoría, con contactos distintos.

El reparto fue aprobado por la persona responsable el 2026-12-30: ATLAS enseña y Geo Análisis vende.

## Decisión

1. Geo Análisis asume el papel de sitio de la empresa que ADR-004 y ADR-012 asignaban al anterior.
2. Las guías, el glosario y las herramientas tienen su versión original en ATLAS. Geo Análisis lo declara con `rel="canonical"`.
3. Los seis casos completos viven en Geo Análisis. ATLAS conserva las mismas URL con un resumen didáctico, enlace al caso completo y `rel="canonical"` hacia él. Esas URL salen del sitemap.
4. Cada guía, sector y herramienta termina con un solo enlace al servicio equivalente, precedido por una pregunta (regla de ADR-004).
5. `/mentoria/` y `/capacitacion-gpr/` conservan su contenido y derivan la consulta a Geo Análisis. El correo de ATLAS queda como contacto editorial.

## Consecuencias

- No se elimina ni cambia ninguna URL. Los textos originales de los casos permanecen en el repositorio.
- El reparto está en `scripts/geo-analisis.mjs` y se aplica en `npm run build:publish`. Revertir el cambio restaura la versión anterior.
- La canónica entre dominios es una señal. El buscador decide qué página muestra.
- Medición: revisar Search Console de ambos sitios entre 6 y 8 semanas después de publicar.
