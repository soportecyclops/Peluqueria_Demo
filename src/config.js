import { crearTiempo } from './motor/tiempo.js';
import { crearTurnero } from './motor/turnero.js';

export const T = crearTiempo({
  paso: 60, abre: 600, cierra: 1200, abierto: (d) => d >= 2 && d <= 6,
  textoAbierto: 'Atendiendo con turno', verbo: 'cerramos',
  servicios: [
    { id: 'diag', n: 'Diagnóstico capilar (20 min)', m: 60, d: '20 min' },
    { id: 'color', n: 'Color o balayage', m: 240, d: '3 a 5 h' },
    { id: 'corte', n: 'Corte de autor', m: 60, d: '60 min' },
  ],
  equipo: [
    { id: 'rocio', n: 'Rocío Aranda', corto: 'Rocío', rol: 'Rubios y balayage', esp: 'Colorimetría de autor.', libres: [3], desde: 600, tono: '#D9B88F' },
    { id: 'dani', n: 'Dani Ferrero', corto: 'Dani', rol: 'Corrección y recuperación', esp: 'Correcciones complejas, K18 y Olaplex.', libres: [2], desde: 600, tono: '#A6552C' },
    { id: 'maru', n: 'Maru Silva', corto: 'Maru', rol: 'Arquitectura de corte', esp: 'Cortes según visagismo.', libres: [6], desde: 660, tono: '#8C8378' },
  ],
});
export const turnero = crearTurnero({
  T, WA: '5491144556677', negocio: 'Atelier Recoleta', lugar: 'Av. Callao 1500\\, Recoleta\\, CABA',
  equipo: { rotulo: 'Estilista', titulo: 'Elegí con quién trabajar', recomendado: 'Sugerida para tu color', sin: 'El primer lugar libre, con quien esté.' },
  tituloServicio: 'Elegí qué necesitás', prefijoNota: 'Diseño',
  campos: [{ id: 'tel', label: 'Teléfono (WhatsApp)', tipo: 'tel', auto: 'tel', req: true, err: 'Dejanos un teléfono para confirmarte el turno.' }],
  etiquetaNota: 'Contanos de tu pelo', placeholderNota: 'Último tinte o decoloración, tratamientos previos, alergias…',
  mensaje: (est, c) => 'Hola, soy ' + est.nombre + '. Quiero reservar «' + c.servicio.n + '»' + (c.pro ? ' con ' + c.pro.corto : '') + ' el ' + c.cuando + '. Mi teléfono: ' + (est.campos.tel || '-') + '.' + (est.nota ? ' ' + est.nota : ''),
  notaDemo: 'Demo: el turno no queda registrado hasta que lo confirme el estudio. Para balayage y corrección de color se pide una seña del 30%.',
});
