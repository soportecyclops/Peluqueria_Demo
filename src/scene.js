/* Atelier Recoleta: una mecha de pelo hecha de miles de fibras. Cada fibra es una curva calculada en GPU;
   el color va de la raíz a la punta (balayage) y cambia de tono con el relato. */
import { EscenaBase, THREE, brillo, particulas, rnd } from './motor/base3d.js';

const VERT = `
attribute vec4 aD;            // t, semilla, x0, z0
uniform float uT, uOnda, uRizo, uAbre, uLargo;
varying float vT; varying float vS;
void main(){
  float t = aD.x, s = aD.y;
  vec3 p;
  float caida = t * uLargo;
  float onda = sin(t * 3.2 + s * 6.283 + uT * 0.55) * (0.18 + uOnda * 0.55) * t;
  float onda2 = cos(t * 2.1 + s * 9.0 + uT * 0.4) * (0.12 + uOnda * 0.4) * t;
  float rizo = sin(t * 14.0 + s * 40.0) * 0.055 * uRizo * t;
  p.x = aD.z * (1.0 + t * uAbre) + onda + rizo;
  p.z = aD.w * (1.0 + t * uAbre) + onda2 + cos(t * 14.0 + s * 33.0) * 0.055 * uRizo * t;
  p.y = 4.2 - caida + sin(t * 3.0 + s * 4.0) * 0.1;
  vT = t; vS = s;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}`;
const FRAG = `
uniform vec3 uRaiz, uPunta; uniform float uMezcla, uAlfa, uBrillo;
varying float vT; varying float vS;
void main(){
  float k = smoothstep(0.25, 0.95, vT);
  vec3 c = mix(uRaiz, uPunta, k * uMezcla);
  c *= 0.88 + vS * 0.26;
  c += pow(max(0.0, sin(vT * 22.0 + vS * 40.0)), 24.0) * 0.35 * uBrillo;
  float a = uAlfa * (0.3 + 0.7 * smoothstep(0.0, 0.12, vT)) * (1.0 - smoothstep(0.93, 1.0, vT) * 0.6);
  gl_FragColor = vec4(c * uBrillo, a);
}`;

export class Escena extends EscenaBase {
  constructor(canvas, o = {}) {
    super(canvas, { ...o, fondo: 0x0c0a09, bloomBase: 0.3, bloomUmbral: 0.9, exposicion: 1.0, fov: 30, envInt: 0.2,
      extraS: { rr: 0.2, rg: 0.12, rb: 0.08, pr: 0.78, pg: 0.6, pb: 0.36, mezcla: 1, onda: 0.2, rizo: 0, abre: 0.35, largo: 8, brillo: 1, glow: 0.4, gira: 0 } });
  }
  construir(scene, grupo) {
    const N = this.movil ? 380 : 900, SEG = 40, pos = new Float32Array(N * SEG * 2 * 3), d = new Float32Array(N * SEG * 2 * 4);
    let k = 0;
    for (let i = 0; i < N; i++) {
      const s = rnd(), a = rnd() * Math.PI * 2, r = Math.sqrt(rnd()) * 0.85, x0 = Math.cos(a) * r, z0 = Math.sin(a) * r * 0.55;
      for (let j = 0; j < SEG; j++) for (const t of [j / SEG, (j + 1) / SEG]) { d[k * 4] = t; d[k * 4 + 1] = s; d[k * 4 + 2] = x0; d[k * 4 + 3] = z0; k++; }
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('aD', new THREE.BufferAttribute(d, 4));
    this.mat = new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      uniforms: { uT: { value: 0 }, uOnda: { value: 0.2 }, uRizo: { value: 0 }, uAbre: { value: 0.3 }, uLargo: { value: 8 }, uRaiz: { value: new THREE.Vector3() }, uPunta: { value: new THREE.Vector3() }, uMezcla: { value: 1 }, uAlfa: { value: 0.5 }, uBrillo: { value: 1 } } });
    this.mecha = new THREE.LineSegments(g, this.mat); this.mecha.frustumCulled = false; grupo.add(this.mecha);
    // pinza / ancla en la raíz
    const oro = new THREE.MeshStandardMaterial({ color: 0xd9b88f, metalness: 1, roughness: 0.25, envMapIntensity: 1.4 });
    const ancla = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 0.9, 0.35, 48), oro); ancla.position.y = 4.35; grupo.add(ancla);
    const anillo = new THREE.Mesh(new THREE.TorusGeometry(1.0, 0.04, 12, 64), oro); anillo.rotation.x = Math.PI / 2; anillo.position.y = 4.55; grupo.add(anillo);
    scene.add(new THREE.AmbientLight(0x887766, 0.5)); const key = new THREE.DirectionalLight(0xfff0dd, 1.2); key.position.set(-4, 6, 6); scene.add(key);
    this.halo = brillo(scene, '217,184,143', 0, -1, -5, 22, 0);
    this.polvo = particulas({ n: this.movil ? 50 : 120, caja: [14, 12, 8], color: [1, 0.9, 0.75], alfa: 0.3, sube: 0.04, tam: [1.2, 2.4], px: this.renderer.getPixelRatio() });
    scene.add(this.polvo);
  }
  puntosPx() { return [this.polvo]; }
  actualizar(u, dt, S) {
    const U = this.mat.uniforms, ig = S.ignite;
    U.uT.value = u; U.uOnda.value = S.onda; U.uRizo.value = S.rizo; U.uAbre.value = S.abre; U.uLargo.value = S.largo;
    U.uRaiz.value.set(S.rr, S.rg, S.rb); U.uPunta.value.set(S.pr, S.pg, S.pb); U.uMezcla.value = S.mezcla; U.uAlfa.value = 0.15 * ig; U.uBrillo.value = S.brillo * 0.85 * (0.4 + 0.6 * ig);
    this.halo.opacity = (0.05 + S.glow * 0.14) * ig;
    this.polvo.material.uniforms.uT.value = u;
    this.grupo.rotation.y = S.gira + Math.sin(u * 0.15) * 0.1;
  }
}
