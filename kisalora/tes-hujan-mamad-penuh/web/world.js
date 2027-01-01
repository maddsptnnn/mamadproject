// world.js versi penuh: jalan kota malam hujan + liontin bintang + interior mobil.
import * as THREE from './lib/three.module.js';
import { alat, muatTekstur } from './world-tools.js';
import { jalan, kota, kendaraan, perabotJalan, latarDepan } from './world-sets.js';
export { muatTekstur };
export function bangun(scene) {
  const A = alat(scene);
  jalan(A); kota(A); kendaraan(A); perabotJalan(A); latarDepan(A);
  bintang(A); interior(A); hujan(A);
  return A.selesai();
}
function hujan(A) {
  const { W, tiap, rnd, aspM, pavM } = A, n = 1100, m = new THREE.InstancedMesh(new THREE.BoxGeometry(0.0035, 0.34, 0.0035), new THREE.MeshBasicMaterial({ color: '#e6eef8', transparent: true, opacity: 0.3, depthWrite: false }), n), M = new THREE.Matrix4();
  m.material.onBeforeCompile = (h) => { h.fragmentShader = h.fragmentShader.replace('void main() {', 'void main() { if (gl_FragCoord.w > 0.5) discard;'); };
  m.userData.ndSkip = true; m.frustumCulled = false; m.renderOrder = 8; W.add(m);
  tiap((s) => { const k = s.hujan || 0, t = s.t || 0, c = s.pusat || [0, 0, 0]; m.visible = k > 0.02; m.count = Math.round(n * k); aspM.roughness = 0.88 - 0.6 * k; pavM.roughness = 0.9 - 0.5 * k;
    if (m.visible) { for (let i = 0; i < m.count; i++) { const y = 9 - ((t * (11 + 2 * rnd(i, 4)) + rnd(i, 1) * 9) % 9); M.makeRotationZ(0.06); M.setPosition(c[0] + (rnd(i, 2) - 0.5) * 12 - 0.06 * y, c[1] + y, c[2] + (rnd(i, 3) - 0.5) * 14); m.setMatrixAt(i, M); } m.instanceMatrix.needsUpdate = true; } });
}
/** Liontin bintang emas 3D: bentuk bintang extrude + ring + rantai melengkung. */
function bintang(A) {
  const { S, add, gab, pr, lembutkan } = A;
  const g = pr('bintang'), emas = S('', '#d9a441', 0.28, { gosok: 0.8 });
  const sh = new THREE.Shape();
  for (let i = 0; i < 10; i++) { const a = Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 0.075 : 0.17;
    const x = r * Math.cos(a), y = r * Math.sin(a); i ? sh.lineTo(x, y) : sh.moveTo(x, y); }
  sh.closePath();
  const e = new THREE.ExtrudeGeometry(sh, { depth: 0.035, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 3 });
  e.translate(0, 0, -0.017); add(lembutkan(e), emas, 0, 0, 0, g);
  add(new THREE.TorusGeometry(0.04, 0.012, 10, 24), emas, 0, 0.21, 0, g);
  const pts = []; for (let i = 0; i <= 16; i++) { const t = i / 16;
    pts.push(new THREE.Vector3(-0.34 + 0.68 * t, 0.24 + 0.3 * Math.sin(Math.PI * t) ** 1.4, 0)); }
  add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 48, 0.011, 8), emas, 0, 0, 0, g);
  gab(g);
}
/** Interior mobil sederhana: dasbor, spion tengah, jam digital, setir. */
function interior(A) {
  const { S, add, bx, cy, gab, pr, papan } = A;
  const g = pr('interior'), gelap = S('', '#1c1f2b', 0.85), gelap2 = S('', '#262b3d', 0.8);
  add(bx(2.4, 0.34, 0.7, 1.2, 0.06), gelap, 0, 0.82, 0, g, [0.1, 0, 0]);
  add(bx(2.4, 0.5, 0.18, 1.2, 0.04), gelap2, 0, 0.45, 0.28, g);
  add(bx(0.62, 0.2, 0.05, 1.2, 0.02), gelap, 0, 1.62, -0.1, g);
  add(bx(0.54, 0.13, 0.02, 1.2, 0.008), S('', '#9db8cc', 0.15, { m: 0.7 }), 0, 1.62, -0.06, g);
  add(cy(0.016, 0.016, 0.22, 8), gelap, 0, 1.82, -0.1, g);
  const jam = papan('22.58', 360, 130, '#0d1410', '#4dff9d', 92);
  const jb = add(new THREE.BoxGeometry(0.44, 0.16, 0.03), gelap, 0.42, 0.98, 0.3, g, [-0.15, 0, 0]);
  jb.material = [gelap, gelap, gelap, gelap, jam, gelap];
  add(new THREE.TorusGeometry(0.27, 0.035, 12, 40), gelap, -0.62, 0.78, 0.34, g, [0.35, 0, 0]);
  add(bx(0.5, 0.05, 0.04, 1.2, 0.015), gelap2, -0.62, 0.78, 0.34, g, [0.35, 0, 0]);
  gab(g);
}
