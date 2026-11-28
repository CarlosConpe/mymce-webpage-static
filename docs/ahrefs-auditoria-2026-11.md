---
type: doc
status: active
tags: [seo, ahrefs, site-audit, backlinks]
relatedTo: [specs/redireccion-entre-sitios.md, docs/pendientes-seo-mymce.md, docs/search-console-2026-11-26.md]
---

# Auditoría de Ahrefs de mymce.com.mx (noviembre de 2026)

Fuente: Ahrefs Webmaster Tools, proyecto Mymce. Rastreo del 21 de noviembre de 2026 (137 URL internas). Lo revisé el 28 de noviembre contra el sitio publicado y contra el código de la rama `astro/sitio-residencial`.

Salud: 100 %. AI Score: 83 %. URL internas con errores: 0.

## Errores

Ninguno.

## Advertencias

Ninguna.

## Avisos

| Problema | URL | Decisión |
|---|---|---|
| Página de producto sin schema Product | 78 páginas (fichas del portafolio y servicios) | No se agrega. Product pide precio u oferta, y en mymce no se publican precios (regla 3 del dueño). |
| Página de artículo sin schema Article | 1 página | Ahrefs la clasifica como artículo con IA. Se revisa cuando el dueño lo pida; no es un error. |
| Schema Organization faltante o incompleto | 1 página | Lo que falta (redes, logo, fundación) no se completa sin datos del dueño. |
| Páginas cambiadas sin avisar a IndexNow | 132 | Se resuelve con el siguiente push: `.github/workflows/indexnow.yml` avisa solo. |
| Redirección 3XX y HTTP a HTTPS | `http://mymce.com.mx/`, `http://www.mymce.com.mx/`, `https://mymce.com.mx/` y sus `robots.txt` | Son las del dominio hacia `https://www.mymce.com.mx/`, de un solo salto. Ningún enlace interno apunta a ellas. |
| Sin compresión | 132 | Falso positivo: Cloudflare comprime cuando el navegador lo pide; el rastreador de Ahrefs no lo pide. |
| Título, H1, meta o número de palabras cambiaron | 74 a 104 | Son los cambios de contenido de noviembre. No es un problema. |

## Revisión propia del build del 28 de noviembre

Pasé el mismo filtro por las 133 páginas del build actual (título de más de 60 caracteres, descripción de más de 160, H1 distinto de uno, imágenes sin alt, enlaces internos rotos, títulos o descripciones repetidos, páginas indexables sin enlaces internos).

Corregido en este commit:
- `/corporate/blog/2026/11/09/melamina-o-mdf-para-tu-cocina/`: descripción de 162 a 151 caracteres.

Pendiente, sin cambiar:
- Títulos un poco largos: `/servicios/closets-de-melamina/` (64) y `/servicios/cocinas/` (63). Ahrefs no los marcó y Google corta por ancho en pixeles. Se acortan solo si Search Console muestra que se cortan.

Sin enlaces rotos, sin imágenes sin alt, sin H1 faltantes o repetidos, sin títulos ni descripciones duplicados y sin páginas huérfanas.

## Backlinks que ve Ahrefs

741 dominios de referencia. Casi todos son granjas de spam (`.shop`, `.store`) marcadas como SPAM por el propio Ahrefs. Google los ignora solos; no conviene usar disavow salvo que Search Console muestre una acción manual.

Enlaces reales: attracta.com (DR 69, 3 enlaces) y grupomymce.com.
