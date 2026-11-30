import { gsap } from 'gsap';
import './motor/motor.css';
import './tema.css';
import { iniciar } from './motor/motor.js';
import { crearSonido } from './motor/sonido.js';
import { T, turnero } from './config.js';
import { iniciarColor } from './extra.js';

const N = { rr: 0.2, rg: 0.12, rb: 0.08 };
const MIEL = { pr: 0.78, pg: 0.6, pb: 0.36 }, PLAT = { pr: 0.88, pg: 0.83, pb: 0.75 }, COB = { pr: 0.65, pg: 0.33, pb: 0.17 }, CEN = { pr: 0.55, pg: 0.52, pb: 0.48 };
const PRE = {
  hero:  { camZ: 17, camY: 0.2, orbita: 0.0, lookY: -0.2, offX: -0.2, offY: 0, tilt: 0, ...N, ...MIEL, mezcla: 1, onda: 0.3, rizo: 0, abre: 0.4, largo: 8, brillo: 1, glow: 0.5, gira: 0, bloom: 1 },
  t1:    { camZ: 14, camY: 0.5, orbita: 0.1, lookY: 0.2, offX: -0.2, offY: 0, tilt: 0, ...N, ...N.rr && { pr: 0.26, pg: 0.16, pb: 0.1 }, mezcla: 1, onda: 0.1, rizo: 0.5, abre: 0.25, largo: 7, brillo: 0.9, glow: 0.3, gira: 0.4, bloom: 1 },
  t2:    { camZ: 15, camY: 0, orbita: -0.2, lookY: -0.4, offX: -0.22, offY: 0, tilt: 0, ...N, ...PLAT, mezcla: 1, onda: 0.5, rizo: 0, abre: 0.5, largo: 8.5, brillo: 1.15, glow: 0.7, gira: 0.9, bloom: 1.1 },
  t3:    { camZ: 13, camY: 0.3, orbita: 0.2, lookY: 0.3, offX: -0.22, offY: 0, tilt: 0, rr: 0.5, rg: 0.35, rb: 0.2, ...COB, mezcla: 0.8, onda: 0.15, rizo: 0, abre: 0.3, largo: 7.2, brillo: 1.2, glow: 0.8, gira: 1.4, bloom: 1.1 },
  t4:    { camZ: 17, camY: 0.1, orbita: 0.3, lookY: -0.3, offX: -0.22, offY: 0, tilt: 0, ...N, ...CEN, mezcla: 1, onda: 0.4, rizo: 0.2, abre: 0.55, largo: 6, brillo: 1, glow: 0.5, gira: 2.0, bloom: 1 },
  fuera: { camZ: 22, camY: 0, orbita: 0.4, lookY: -0.4, offX: -0.3, offY: 0, tilt: 0, ...N, ...MIEL, mezcla: 1, onda: 0.3, rizo: 0, abre: 0.4, largo: 8, brillo: 0.8, glow: 0.3, gira: 2.2, bloom: 0.8 },
};
const sonido = crearSonido({});
iniciar({
  clave: 'atelier', T, turnero, PRE, sonido,
  escena: () => import('./scene.js'),
  camEntrada: 30, volverA: 't4', apagarEn: '#oficio',
  fases: [['Diagnóstico', '20 min'], ['Color', 'tono exacto'], ['Recuperación', 'K18 · Olaplex'], ['Corte', 'visagismo']],
  duraciones: [2.2, 2.0, 2.0, 2.2],
  encender(escena, g, quieto) {
    const S = escena.S;
    if (quieto) { S.ignite = 1; escena.dibujar(0); return g.timeline(); }
    return g.timeline().to(S, { ignite: 1, duration: 2.0, ease: 'power2.inOut' });
  },
  intro: {
    colores: ['#D9B88F', '#A6552C'],
    html: `<div class="intro__caja">
      <svg class="intro__dibujo" viewBox="0 0 320 120" aria-hidden="true" focusable="false">
        <path class="d" d="M60 20H260"/>
        <path class="d s r" d="M100 20C90 50 110 80 100 108M130 20C120 50 140 80 130 108M160 20C150 50 170 80 160 108"/><path class="d s b" d="M190 20C180 50 200 80 190 108M220 20C210 50 230 80 220 108"/>
      </svg>
      <p class="intro__marca">Atelier<small>Recoleta</small></p>
      <p class="intro__cuenta"><span id="intro-n">0</span>%</p>
      <button type="button" class="golpe intro__entrar" disabled>Entrar al atelier</button>
    </div>`,
  },
  modulos: [iniciarColor],
});
