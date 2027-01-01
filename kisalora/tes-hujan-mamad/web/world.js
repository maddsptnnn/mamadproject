// world.js: lokasi dan properti film ini. Panggil set yang perlu saja, lalu tambahkan benda khusus cerita di bawahnya.
// Set lain di world-sets.js: kampung(A, { x: 60 }) gang kampung, ruangan(A, { x: 120 }) ruang tamu, lubangGalian(A), alatProyek(A).
import * as THREE from './lib/three.module.js';
import { alat, muatTekstur } from './world-tools.js';
import { jalan, kota, kendaraan, perabotJalan, latarDepan } from './world-sets.js';
export { muatTekstur };
export function bangun(scene) {
  const A = alat(scene);
  jalan(A); kota(A); kendaraan(A); perabotJalan(A); latarDepan(A);
  properti(A); kunciTua(A); hujan(A);
  return A.selesai();
}
/** Contoh properti baru: bangku taman beton. Bentuk dari kotak bersudut bulat, bahan bertekstur, alas tepat di y = 0. Tampilkan lewat world.p: { bangkuB: { p, r } } */
function properti(A) {
  const { S, add, bx, gab, pr } = A;
  const g = pr('bangkuB');
  add(bx(1.5, 0.09, 0.44, 1.2, 0.02), S('beton', '#f0e8da', 0.8), 0, 0.45, 0, g);
  for (const s of [-1, 1]) add(bx(0.16, 0.42, 0.36, 1.2, 0.02), S('beton', '#d8cfc0', 0.9), s * 0.52, 0.21, 0, g);
  for (let i = 0; i < 3; i++) add(bx(1.5, 0.09, 0.05, 1.2, 0.012), S('kayu', '#f0d0a8'), 0, 0.66 + i * 0.13, -0.2, g, [-0.12, 0, 0]);
  gab(g); // gabungkan semua bagian diam supaya cepat
}
/** Contoh cuaca: world.hujan 0..1. Aspal dan trotoar ikut basah. Benda tembus pandang diberi userData.ndSkip supaya tidak ikut lintasan kedalaman */
function hujan(A) {
  const { W, tiap, rnd, aspM, pavM } = A, n = 1100, m = new THREE.InstancedMesh(new THREE.BoxGeometry(0.0035, 0.34, 0.0035), new THREE.MeshBasicMaterial({ color: '#e6eef8', transparent: true, opacity: 0.3, depthWrite: false }), n), M = new THREE.Matrix4();
  m.material.onBeforeCompile = (h) => { h.fragmentShader = h.fragmentShader.replace('void main() {', 'void main() { if (gl_FragCoord.w > 0.5) discard;'); }; // tetes yang lebih dekat dari 2 m ke kamera tidak digambar
  m.userData.ndSkip = true; m.frustumCulled = false; m.renderOrder = 8; W.add(m);
  tiap((s) => { const k = s.hujan || 0, t = s.t || 0, c = s.pusat || [0, 0, 0]; m.visible = k > 0.02; m.count = Math.round(n * k); aspM.roughness = 0.88 - 0.6 * k; pavM.roughness = 0.9 - 0.5 * k;
    if (m.visible) { for (let i = 0; i < m.count; i++) { const y = 9 - ((t * (11 + 2 * rnd(i, 4)) + rnd(i, 1) * 9) % 9); M.makeRotationZ(0.06); M.setPosition(c[0] + (rnd(i, 2) - 0.5) * 12 - 0.06 * y, c[1] + y, c[2] + (rnd(i, 3) - 0.5) * 14); m.setMatrixAt(i, M); } m.instanceMatrix.needsUpdate = true; } });
}

/** Kunci motor tua 3D di genangan: ring torus + batang + gigi, emas kusam mengilap. */
function kunciTua(A) {
  const { S, add, bx, gab, pr } = A;
  const g = pr('kunciTua'), emas = S('', '#c9962e', 0.32, { gosok: 0.7 });
  add(new THREE.TorusGeometry(0.055, 0.016, 12, 28), emas, 0, 0.1, 0, g);
  add(bx(0.035, 0.2, 0.018, 1.2, 0.006), emas, 0, -0.06, 0, g);
  add(bx(0.07, 0.03, 0.018, 1.2, 0.006), emas, 0.045, -0.11, 0, g);
  add(bx(0.06, 0.03, 0.018, 1.2, 0.006), emas, 0.04, -0.155, 0, g);
  gab(g);
}
