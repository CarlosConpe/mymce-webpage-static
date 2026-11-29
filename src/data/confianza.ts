// Lo que se agrega a las páginas de venta para que pedir la cotización quede a la mano:
// una franja corta con datos confirmados debajo de los botones de arriba, y un bloque de cierre
// con WhatsApp después de las preguntas frecuentes (docs/auditoria-ventas-paginas-2026-11.md).
// El botón de cierre usa el mismo mensaje de WhatsApp que la página tiene en paginas.json.
import { WA, TEL } from './sitio';

// Franja: solo datos confirmados por el dueño. Sin visita gratis ni formas de pago.
const FAMILIA = ['Cotización gratis', 'Medimos en tu casa sin costo', 'Normalmente 3 semanas hábiles', '<a href="/corporate/garantia/">Garantía de 1 año (no cubre mal uso)</a>'];
// Para constructoras y arquitectos no aplica medir en casa, y la fecha de entrega va en la cotización.
const EMPRESA = ['Cotización gratis', '<a href="/corporate/garantia/">Garantía de 1 año (no cubre mal uso)</a>'];
// Piezas para otros talleres: la garantía depende del trabajo (normalmente unos 3 meses) y se confirma en la cotización.
const TALLER = ['Cotización gratis', '<a href="/corporate/garantia/">Garantía según el trabajo (no cubre mal uso)</a>'];

const FRANJA: Record<string, string[]> = {
  '/servicios/': FAMILIA,
  '/servicios/cocinas/': FAMILIA,
  '/servicios/cocinas-integrales-modernas/': FAMILIA,
  '/servicios/fabricantes-de-cocinas-integrales-san-luis-potosi/': FAMILIA,
  '/servicios/cocinas-integrales-economicas-san-luis-potosi/': FAMILIA,
  '/servicios/closets-vestidores/': FAMILIA,
  '/servicios/closets-de-melamina/': FAMILIA,
  '/servicios/vestidores/': FAMILIA,
  '/servicios/diseno-y-fabricacion-de-puertas/': FAMILIA,
  '/servicios/puertas-y-piezas-recubiertas-con-foil-pvc/': FAMILIA,
  '/servicios/diseno-y-fabricacion-de-muebles-de-bano/': FAMILIA,
  '/servicios/diseno-y-fabricacion-de-escritorios/': FAMILIA,
  '/servicios/muebles-a-medida/': FAMILIA,
  '/servicios/cocinas-y-closets-villa-de-pozos/': FAMILIA,
  '/servicios/cocinas-y-closets-soledad-de-graciano-sanchez/': FAMILIA,
  '/servicios/cocinas-y-closets-catara/': FAMILIA,
  '/servicios/cocinas-y-closets-sirenia/': FAMILIA,
  '/servicios/cocinas-y-closets-valle-real/': FAMILIA,
  '/soluciones/carpinteria-para-particulares/': FAMILIA,
  '/portafolio/': FAMILIA,
  '/servicios/maquila-de-partes/': TALLER,
  '/servicios/puertas-frentes-de-cajon-en-mdf-forrados-con-foil-pvc/': TALLER,
  '/soluciones/carpinteria-para-cocinistas/': TALLER,
  '/soluciones/carpinteria-para-arquitectos/': EMPRESA,
  '/soluciones/carpinteria-para-constructoras/': EMPRESA,
};

// Cierre: qué mandar por WhatsApp para cotizar, en las páginas que no terminaban con un botón.
const CIERRE: Record<string, string> = {
  '/servicios/': 'Cuéntanos por WhatsApp qué quieres hacer: cocina, closet, vestidor, mueble de baño o puertas. Con una foto de tu espacio y unas medidas aproximadas te damos una primera idea. La cotización es gratis.',
  '/servicios/cocinas/': '¿Ya viste una cocina que te gustó? Mándanos por WhatsApp el nombre del modelo o una foto de tu espacio y el ancho de los muros. La cotización es gratis y te contestamos de lunes a viernes, de 9:00 a 18:00.',
  '/servicios/cocinas-integrales-modernas/': '¿Te gustó alguna de estas cocinas? Mándanos por WhatsApp el nombre del modelo y una foto de tu espacio. La cotización es gratis y medimos tu cocina antes de diseñar.',
  '/servicios/closets-vestidores/': 'Cuéntanos por WhatsApp cuántas recámaras son y mándanos una foto de frente de cada muro. La cotización es gratis y vamos a medir a tu casa antes de fabricar.',
  '/servicios/closets-de-melamina/': 'Mándanos el ancho y el alto del muro, o una foto de frente, y te decimos cómo quedaría tu closet. La cotización es gratis y vamos a medir a tu casa antes de fabricar.',
  '/servicios/vestidores/': 'Mándanos por WhatsApp las medidas de tu recámara o una foto del espacio y te decimos cómo quedaría tu vestidor. La cotización es gratis.',
  '/servicios/cocinas-y-closets-villa-de-pozos/': 'Mándanos por WhatsApp el fraccionamiento y el modelo de tu casa. Si ya hicimos esa casa, la usamos de punto de partida. La cotización es gratis.',
  '/servicios/cocinas-y-closets-soledad-de-graciano-sanchez/': 'Mándanos por WhatsApp el fraccionamiento y el modelo de tu casa. Si ya hicimos esa casa, la usamos de punto de partida. La cotización es gratis.',
  '/servicios/diseno-y-fabricacion-de-puertas/': 'Cuéntanos por WhatsApp cuántas puertas necesitas y de qué material las quieres. La cotización es gratis y vamos a medir a tu casa antes de fabricar.',
  '/servicios/puertas-y-piezas-recubiertas-con-foil-pvc/': 'Mándanos por WhatsApp qué muebles quieres con foil PVC y una foto de tu cocina o closet. La cotización es gratis.',
  '/servicios/diseno-y-fabricacion-de-muebles-de-bano/': 'Mándanos por WhatsApp una foto del muro donde va el mueble y cuánto mide de ancho. La cotización es gratis y vamos a medir a tu casa antes de fabricar.',
  '/servicios/diseno-y-fabricacion-de-escritorios/': 'Mándanos una foto del rincón donde va el escritorio y cuánto mide de largo. Con eso te damos una primera idea y agendamos la visita. La cotización es gratis.',
  '/servicios/muebles-a-medida/': 'Cuéntanos por WhatsApp qué mueble necesitas y mándanos una foto del espacio con medidas aproximadas. La cotización es gratis y vamos a medir a tu casa antes de fabricar.',
  '/soluciones/carpinteria-para-particulares/': 'Mándanos por WhatsApp una foto del espacio y qué mueble tienes en mente. La cotización es gratis y te contestamos de lunes a viernes, de 9:00 a 18:00.',
  '/portafolio/': '¿Encontraste tu modelo de casa? Mándanos su nombre por WhatsApp y lo usamos de punto de partida. La cotización es gratis y vamos a medir tu casa antes de fabricar.',
  '/servicios/maquila-de-partes/': 'Mándanos por WhatsApp tu lista de piezas con medidas, material y cantidad. La cotización es gratis.',
  '/servicios/puertas-frentes-de-cajon-en-mdf-forrados-con-foil-pvc/': 'Mándanos por WhatsApp tu lista de puertas y frentes de cajón con medidas y cantidades. Te mandamos la cotización desde unas horas hasta una semana después, según el tamaño del pedido.',
  '/soluciones/carpinteria-para-cocinistas/': 'Mándanos el plano de tu cliente o la lista de piezas por WhatsApp y te cotizamos sin costo.',
  '/soluciones/carpinteria-para-arquitectos/': 'Mándanos por WhatsApp el plano del proyecto. Te mandamos la cotización sin costo, desde unas horas hasta una semana después, según el tamaño.',
  '/soluciones/carpinteria-para-constructoras/': 'Mándanos por WhatsApp los planos o los modelos de casa del desarrollo y cuántas viviendas son. La cotización es gratis y la fecha de entrega va en ella.',
};
const CIERRE_EN: Record<string, string> = {
  '/servicios/pvc-foil-covered-cabinet-doors-drawer-fronts/': 'Send us your list of doors and drawer fronts with sizes and quantities on WhatsApp. The quote is free, and we reply within a few hours to a week, depending on the order size.',
};

const franja = (puntos: string[]) => `<ul class="franja-confianza">${puntos.map((x) => `<li>${x}</li>`).join('')}</ul>`;

const cierre = (texto: string, wa: string, en: boolean) =>
  '<div class="section-item section-empty cierre-whatsapp">\n<div class="content container">\n<div class="row">\n'
  + '<div class="col-md-12 bloque-caja">\n<div class="advs-box advs-box-side-icon boxed-inverse">\n'
  + '<div class="icon-box"><i class="icon fa fa-whatsapp"></i></div>\n<div class="caption-box">\n'
  + `<p class="big-text">${texto}</p>\n`
  + `<a class="btn btn-lg btn-icon" href="${wa}" rel="noopener" target="_blank" data-whatsapp="cierre"><i class="fa fa-whatsapp"></i>${en ? 'Message us on WhatsApp' : 'Cotiza por WhatsApp'}</a> `
  + `<a class="btn btn-lg btn-border" href="${TEL.href}">${en ? `Call ${TEL.intl}` : `Llamar al ${TEL.texto}`}</a>\n`
  + '</div>\n</div>\n</div>\n</div>\n</div>\n</div>\n';

export function conConfianza(html: string, ruta: string, wa?: string | null): string {
  let out = html;
  // La franja va debajo de los primeros botones de cotizar, solo si están arriba (antes del primer bloque) o en el portafolio.
  const puntos = FRANJA[ruta];
  const m = puntos && out.match(/<div class="botones-cotizar">[\s\S]*?<\/div>/);
  if (puntos && m && m.index !== undefined) {
    const primerBloque = out.indexOf('<div class="section-item');
    if (ruta === '/portafolio/' || primerBloque < 0 || m.index < primerBloque) {
      const fin = m.index + m[0].length;
      out = out.slice(0, fin) + franja(puntos) + out.slice(fin);
    }
  }
  const en = ruta in CIERRE_EN;
  const texto = CIERRE[ruta] ?? CIERRE_EN[ruta];
  if (texto) out += cierre(texto, wa ?? WA.href, en);
  return out;
}
