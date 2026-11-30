/* "Armá tu color": tono + forma + estado actual → mecha SVG, sesiones, tiempo, seña y estilista sugerida. Estimación orientativa. */
const TONO = {
  platino: { n: 'Platino', nivel: 10, c: '#DED3C4', rgb: [0.88, 0.83, 0.75], pro: 'rocio' },
  rubio: { n: 'Rubio miel', nivel: 8, c: '#C79A5B', rgb: [0.78, 0.6, 0.36], pro: 'rocio' },
  cobrizo: { n: 'Cobrizo', nivel: 6.4, c: '#A6552C', rgb: [0.65, 0.33, 0.17], pro: 'rocio' },
  ceniza: { n: 'Ceniza', nivel: 7.1, c: '#8C8378', rgb: [0.55, 0.52, 0.48], pro: 'rocio' },
  chocolate: { n: 'Chocolate', nivel: 4, c: '#4A3022', rgb: [0.29, 0.19, 0.13], pro: 'rocio' },
  negro: { n: 'Negro azulado', nivel: 1.1, c: '#1C1A18', rgb: [0.08, 0.09, 0.13], pro: 'rocio' },
};
const HOY = { oscuro: { n: 'castaño o negro natural', nivel: 3 }, claro: { n: 'rubio natural', nivel: 7 }, tenido: { n: 'teñido previo', nivel: 3, quimico: true }, deco: { n: 'ya decolorado', nivel: 8, quimico: true } };
const RAIZ = [0.2, 0.12, 0.08];
const SVG = `
<svg class="mecha-svg" viewBox="0 0 520 300" role="img" aria-labelledby="mc-t" focusable="false">
  <title id="mc-t">Mecha con el tono elegido, de raíz a punta</title>
  <defs><linearGradient id="gm" x1="0" y1="0" x2="0" y2="1"><stop id="gm0" offset="0" stop-color="#33200f"/><stop id="gm1" offset=".35" stop-color="#33200f"/><stop id="gm2" offset="1" stop-color="#c79a5b"/></linearGradient></defs>
  <rect x="190" y="14" width="140" height="22" rx="6" fill="#d9b88f"/>
  <g id="hebras"></g>
  <text id="mc-n" x="260" y="290" text-anchor="middle" class="m-v"></text>
</svg>`;
const NS = 'http://www.w3.org/2000/svg';

export function iniciarColor({ gsap: g, turnero, irA, quieto }) {
  const raiz = document.getElementById('armar'); if (!raiz) return;
  raiz.querySelector('.armar__escena').insertAdjacentHTML('afterbegin', SVG);
  const $ = (s) => raiz.querySelector(s);
  const sel = { tono: 'rubio', forma: 'degrade', hoy: 'oscuro' };
  const hb = $('#hebras'); const hex = (r) => '#' + r.map((v) => ('0' + Math.round(v * 255).toString(16)).slice(-2)).join('');
  (() => { for (let i = 0; i < 26; i++) { const x = 200 + i * 5.2, p = document.createElementNS(NS, 'path'); const o = Math.sin(i * 1.7) * 9; p.setAttribute('d', `M${x} 36 C ${x - 10 + o} 110, ${x + 12 - o} 190, ${x + (i - 13) * 1.8 + o} 268`); p.setAttribute('stroke', 'url(#gm)'); p.setAttribute('stroke-width', 4.2); p.setAttribute('fill', 'none'); p.setAttribute('stroke-linecap', 'round'); p.setAttribute('opacity', .9); hb.appendChild(p); } })();
  function pintar() {
    const t = TONO[sel.tono], h = HOY[sel.hoy], deg = sel.forma === 'degrade';
    $('#gm0').setAttribute('stop-color', deg ? '#33200f' : t.c); $('#gm1').setAttribute('stop-color', deg ? '#33200f' : t.c); $('#gm2').setAttribute('stop-color', t.c);
    $('#mc-n').textContent = t.n + ' · nivel ' + String(t.nivel).replace('.', ',') + (deg ? ' · degradé' : '');
    if (!quieto) g.fromTo('#hebras', { opacity: 0.45 }, { opacity: 1, duration: 0.5 });
    const aclara = t.nivel > h.nivel, dif = Math.max(0, t.nivel - h.nivel);
    let ses = 1, horas = deg ? '3 a 5 h' : '2 a 4 h', pro = t.pro, seña = deg || h.quimico;
    if (aclara) { ses = dif <= 3 ? 1 : dif <= 5 ? 2 : 3; }
    if (h.quimico && aclara) { ses = Math.max(ses, 2); pro = 'dani'; }
    if (t.nivel >= 10 && !h.quimico) ses = Math.max(ses, 2);
    const recup = h.quimico && aclara;
    $('#armar-lectura').innerHTML =
      '<li><b>Diseño</b><span>' + t.n + ' (nivel ' + String(t.nivel).replace('.', ',') + '), ' + (deg ? 'degradé de raíz a punta' : 'color parejo') + '. <em>desde ' + h.n + '</em></span></li>' +
      '<li><b>Sesiones</b><span>' + (aclara ? ses + (ses > 1 ? ' sesiones' : ' sesión') + ' estimadas <em>' + horas + ' cada una</em>' : '1 sesión <em>' + (deg ? horas : '2 a 3 h') + '</em>') + '</span></li>' +
      (recup ? '<li><b>Antes</b><span>Con químicos previos, conviene empezar con un plan de recuperación de 1 a 3 meses si el test de mecha lo indica.</span></li>' : '') +
      '<li><b>Seña</b><span>' + (seña ? 'Seña del 30% para reservar el lugar.' : 'Sin seña para este servicio.') + ' <em>El diagnóstico de 20 minutos es obligatorio.</em></span></li>' +
      '<li><b>Ojo</b><span>Es una estimación orientativa. El plan real sale del diagnóstico: porosidad, historial químico y test de elasticidad.</span></li>';
    const b = $('#armar-reservar'); b.dataset.pro = pro; b.dataset.rgb = JSON.stringify([t.rgb, deg]);
    b.dataset.nota = 'Diseño: ' + t.n + ' nivel ' + t.nivel + ', ' + (deg ? 'degradé' : 'parejo') + ', desde ' + h.n + ' (' + ses + ' ses. est.)';
  }
  raiz.querySelectorAll('input[type=radio]').forEach((i) => i.addEventListener('change', () => { sel[i.name] = i.value; pintar(); }));
  $('#armar-reservar').addEventListener('click', (e) => { turnero.preparar('diag', e.currentTarget.dataset.nota, e.currentTarget.dataset.pro); irA('#turnero'); });
  pintar();
}
