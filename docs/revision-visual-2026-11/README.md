---
type: note
status: complete
tags: [revision-visual, css, espaciado, mymce]
relatedTo: []
---

# Revisión visual, noviembre 2026

Se recorrieron las 133 páginas en computadora (1366 px) y celular (375 px), con mediciones automáticas (desborde horizontal, solapes, imágenes deformadas, huecos en blanco) y capturas de página completa. El bloque "Por qué hacer tus muebles con nosotros" también se revisó a 1550 y 820 px. Todos los arreglos están en `src/styles/correcciones.css`, sección "Revisión visual (nov-2026)". No cambió ningún texto, título, URL ni enlace.

## Qué se arregló

1. **"Por qué hacer tus muebles con nosotros" y "Plazo de entrega y garantía"** (22 páginas): la rejilla de 5 columnas dejaba el sexto punto solo en otra fila. Ahora va en 3 x 2 en computadora, 2 columnas en tableta y 1 en celular; cuando el bloque tiene dos puntos, va en dos columnas. El título ya no va pegado a los puntos y se quitó el relleno doble que dejaba casi 170 px de hueco arriba. Ícono y título quedan alineados arriba.
2. **Fichas de obra** (81 páginas): "Contáctanos Ahora" y "Quiero ... así" iban apilados a la derecha con 50 px entre uno y otro. Ahora van juntos y centrados; en celular, uno bajo otro.
3. **Listas "para quién"** en Cocinas, Closets y vestidores, Puertas y Foil PVC: el ícono salía a la derecha del texto y el texto llevaba una sangría de 58 px. El ícono ahora va a la izquierda, igual que en las demás listas.
4. **Portafolio**: los botones "Cotiza la tuya por WhatsApp" y "Llamar" tomaban la forma de píldora gris de los filtros, y el ícono de WhatsApp quedaba blanco sobre blanco. Ahora se ven como los demás botones del sitio.
5. **Formulario en caja oscura** (página de Servicios y otras): la palomita verde casi no se veía sobre el fondo gris azulado.
6. **Caja con ícono al lado** (WhatsApp en las páginas en inglés, Preguntas frecuentes): en celular el ícono ocupaba una columna y el texto quedaba de cuatro palabras por renglón. Ahora el ícono va arriba y el texto usa todo el ancho. También se corrigió el ícono de WhatsApp del botón, que salía del mismo color que el botón.
7. **Fraccionamientos**: la raya entre modelos salía 15 px por cada lado del texto, y los botones de cierre iban pegados al párrafo de arriba.
8. **Botones de cotizar dentro del texto**: tenían un borde negro que no combinaba con el botón.
9. **Servicios**: entre una fila de servicio y la siguiente quedaban unos 130 px de blanco. Ahora quedan unos 70.
10. **"¿Cómo se paga?" en Carpintería para particulares**: el título iba pegado al párrafo de arriba.

## Capturas antes y después

- `1-por-que-escritorio.webp`: bloque "Por qué" en la portada, 1550 px.
- `2-por-que-celular.webp`: el mismo bloque a 375 px.
- `3-ficha-obra-botones.webp`: botones al final de una ficha de obra.
- `4-portafolio-botones.webp`: botones de cotizar del portafolio.
- `5-lista-iconos-celular.webp`: lista "para quién" en Cocinas, celular.
- `6-blog-ancho.webp`: artículo del blog a 1366 px; los párrafos pasaron de unos 170 a unos 73 caracteres por renglón (`max-width: 68ch`, alineado a la izquierda).

## Pendiente (no se tocó)

- Resuelto después con aprobación del dueño: en Carpintería para particulares se quitó el párrafo de forma de pago repetido (la frase del financiamiento pasó a "¿Cómo se paga?") y el texto del blog, la garantía, la política de privacidad y las guías de servicio con texto largo quedó limitado a unos 73 caracteres por renglón.
