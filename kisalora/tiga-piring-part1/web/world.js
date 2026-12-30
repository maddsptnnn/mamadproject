// world.js: interior rumah Arman-Rina malam hari. Ruang makan tengah (meja 3 piring),
// dapur kiri, lemari kanan belakang, kasur/sofa untuk kamar & ruang keluarga.
// Benda bertulisan memuat KISALORA ANIMATION (papan/tanda).
import * as THREE from './lib/three.module.js';
import { alat, muatTekstur } from './world-tools.js';
import { bubut } from './smooth-tools.js';
import { ruangan } from './world-sets.js';
export { muatTekstur };

export function bangun(scene) {
  const A = alat(scene), { S, add, bx, cy, sp, pl, G, gab, papan, cv, tanda, pr, tiap, krom } = A;
  ruangan(A, { x: 0, z: -8, cat: '#e6d7bd' });
  const kayu = S('kayu', '#c99a68', 0.75), kayuTua = S('kayu', '#9a7350', 0.8);

  // meja makan besar + tiga piring kotor + sendok + gelas (properti bernama)
  const piringDi = (g, x, z, sisa) => {
    add(bubut([[0.001, 0], [0.09, 0], [0.17, 0.015], [0.2, 0.04], [0.19, 0.05]]), S('', '#fffaf0', 0.3), x, 0.78, z, g);
    if (sisa) { add(cy(0.13, 0.15, 0.02, 28), S('', '#e8d9b8', 0.6), x, 0.815, z, g);
      add(sp(0.035, 14), S('', '#c97a3a', 0.6), x + 0.05, 0.83, z + 0.03, g); }
    add(bx(0.16, 0.012, 0.03, 1), krom, x + 0.24, 0.79, z + 0.05, g, [0, 0.5, 0]);
    add(cy(0.035, 0.03, 0.11, 18), S('', '#cfe4ee', 0.15, { tr: 0.55 }), x - 0.24, 0.84, z - 0.08, g);
  };
  const mm = pr('mejaMakan');
  add(bx(2.3, 0.07, 1.05, 1.4, 0.015), kayu, 0, 0.75, 0, mm);
  add(bx(2.36, 0.03, 1.11, 1.2), S('plester', '#f2e6ce', 0.9), 0, 0.72, 0, mm);
  for (const a of [-1, 1]) for (const b of [-1, 1]) add(bx(0.08, 0.72, 0.08, 1), kayuTua, a * 1.02, 0.36, b * 0.42, mm);
  piringDi(mm, -0.62, 0.22, 1); piringDi(mm, 0.62, 0.22, 1); piringDi(mm, 0, -0.28, 1);
  add(bubut([[0.001, 0], [0.14, 0], [0.19, 0.04], [0.2, 0.12]]), S('', '#c65a3a', 0.5), 0, 0.79, 0.28, mm);
  add(cy(0.16, 0.16, 0.02, 30), S('', '#f2b83a', 0.3), 0, 0.9, 0.28, mm);
  gab(mm);

  // dapur kiri: counter, kompor, panci, rak piring
  const dp = G(-2.45, 0, -9.6); dp.rotation.y = 0.35;
  add(bx(1.7, 0.85, 0.6, 1.4, 0.02), S('plester', '#7a9a8a', 0.8), 0, 0.43, 0, dp);
  add(bx(1.76, 0.05, 0.66, 1.2), S('', '#f2ead8', 0.5), 0, 0.88, 0, dp);
  add(bx(0.55, 0.04, 0.45, 1), S('', '#2b2e38', 0.5), -0.45, 0.92, 0, dp);
  add(bubut([[0.001, 0], [0.15, 0], [0.19, 0.05], [0.2, 0.16], [0.18, 0.2]]), krom, -0.45, 0.94, 0, dp);
  add(cy(0.17, 0.17, 0.015, 30), S('', '#f2b83a', 0.3), -0.45, 1.13, 0, dp);
  for (let i = 0; i < 4; i++) add(cy(0.14, 0.11, 0.025, 26), S('', '#fffaf0', 0.35), 0.45, 0.92 + i * 0.035, -0.08, dp);
  add(bx(1.5, 0.04, 0.3, 1), kayu, 0, 1.75, -0.18, dp);
  for (let i = 0; i < 5; i++) add(cy(0.05, 0.045, 0.16, 16), S('', ['#d8453a', '#f0c23a', '#3f9f5a', '#e88a3a', '#7a4a9a'][i], 0.4), -0.6 + i * 0.3, 1.85, -0.18, dp);
  gab(dp);

  // lemari foto kanan belakang (pintu bisa terlihat terbuka via properti pintuLemari)
  const lm = G(2.35, 0, -10.1);
  add(bx(1.15, 2.1, 0.45, 1.3, 0.02), kayuTua, 0, 1.05, 0, lm);
  add(bx(1.0, 1.9, 0.04, 1), S('', '#4a3826', 0.9), 0, 1.05, 0.2, lm);
  for (let i = 0; i < 3; i++) add(bx(0.95, 0.04, 0.3, 1), kayu, 0, 0.55 + i * 0.55, 0.18, lm);
  add(bx(0.3, 0.4, 0.06, 1), S('', '#8a6a4a', 0.7), -0.2, 1.32, 0.22, lm, [0, 0.15, 0]);
  add(bx(0.24, 0.32, 0.05, 1), S('', '#d8cbb2', 0.7), -0.2, 1.32, 0.26, lm, [0, 0.15, 0]);
  gab(lm);
  const plm = pr('pintuLemari');
  add(bx(0.55, 1.95, 0.045, 1.2, 0.01), kayu, 0.28, 1.02, 0, plm);
  add(sp(0.03, 12), krom, 0.5, 1.02, 0.05, plm);
  gab(plm);

  // laci kecil (kamera tersembunyi diambil dari sini)
  const lc = pr('laciKecil');
  add(bx(0.85, 0.75, 0.45, 1.3, 0.02), kayu, 0, 0.38, 0, lc);
  add(bx(0.7, 0.22, 0.04, 1), kayuTua, 0, 0.58, 0.24, lc);
  add(bx(0.7, 0.22, 0.04, 1), kayuTua, 0, 0.3, 0.24, lc);
  add(sp(0.028, 12), krom, 0, 0.58, 0.28, lc); add(sp(0.028, 12), krom, 0, 0.3, 0.28, lc);
  gab(lc);

  // laptop di meja kecil: layar rekaman CCTV (dinding meja + kursi + sosok buram)
  const lp = pr('laptop');
  add(bx(0.95, 0.05, 0.65, 1.2, 0.01), kayuTua, 0, 0.62, 0, lp);
  for (const a of [-1, 1]) for (const b of [-1, 1]) add(bx(0.05, 0.6, 0.05, 1), kayuTua, a * 0.4, 0.3, b * 0.26, lp);
  add(bx(0.72, 0.035, 0.5, 1.1, 0.008), S('', '#2b2e38', 0.4), 0, 0.67, 0.02, lp);
  const layar = new THREE.MeshStandardMaterial({ roughness: 0.25, emissive: '#9db8d8', emissiveIntensity: 0.55,
    map: cv(900, 620, (g) => {
      g.fillStyle = '#2c3448'; g.fillRect(0, 0, 900, 620);
      g.fillStyle = '#3d4a66'; g.fillRect(60, 60, 780, 430);
      g.fillStyle = '#e8dcc0'; g.fillRect(240, 350, 420, 34);
      for (const x of [300, 450, 600]) { g.fillStyle = '#fffaf0'; g.beginPath(); g.ellipse(x, 346, 44, 13, 0, 0, 7); g.fill(); }
      g.fillStyle = '#8a6a4a'; g.fillRect(270, 384, 26, 110); g.fillRect(604, 384, 26, 110);
      g.fillStyle = 'rgba(200,190,215,.85)'; g.beginPath(); g.ellipse(450, 250, 46, 56, 0, 0, 7); g.fill();
      g.fillStyle = '#7a5a8a'; g.fillRect(398, 300, 104, 90);
      g.fillStyle = '#ff3a2a'; g.beginPath(); g.arc(96, 96, 17, 0, 7); g.fill();
      g.fillStyle = '#fff3d6'; g.font = '44px Lilita'; g.textAlign = 'left'; g.fillText('REC 23:47', 130, 112);
      tanda(g, 450, 588, 30, '#cfe0f2', 560);
    }) });
  add(pl(0.68, 0.47), layar, 0, 0.92, -0.2, lp, [-0.22, 0, 0]);
  add(bx(0.74, 0.52, 0.03, 1), S('', '#22242c', 0.4), 0, 0.92, -0.225, lp, [-0.22, 0, 0]);
  gab(lp);

  // kamera CCTV kecil di sudut
  const cc = pr('kameraCCTV');
  add(bx(0.16, 0.13, 0.24, 1.2, 0.02), S('', '#22242c', 0.45), 0, 0, 0, cc);
  add(cy(0.045, 0.055, 0.07, 20), S('', '#101820', 0.25), 0, 0, 0.15, cc, [Math.PI / 2, 0, 0]);
  add(sp(0.018, 10), S('', '#ff3a2a', 0.3, { em: '#ff2a1a', ei: 1.2 }), 0.055, 0.045, 0.13, cc);
  gab(cc);

  // foto lama di kursi ketiga (properti bergerak)
  const ft = pr('fotoKursi');
  add(bx(0.34, 0.44, 0.035, 1.2, 0.01), S('', '#8a6a4a', 0.7), 0, 0.22, 0, ft);
  add(pl(0.27, 0.37), new THREE.MeshStandardMaterial({ roughness: 0.8, map: cv(300, 410, (g) => {
    g.fillStyle = '#d8cbb2'; g.fillRect(0, 0, 300, 410);
    g.fillStyle = 'rgba(90,80,95,.55)'; g.beginPath(); g.ellipse(150, 150, 52, 64, 0, 0, 7); g.fill();
    g.fillRect(88, 210, 124, 150);
    g.fillStyle = 'rgba(240,232,214,.5)';
    for (let i = 0; i < 6; i++) g.fillRect(0, 30 + i * 62, 300, 16);
    tanda(g, 150, 388, 24, '#6a5138', 250);
  }) }), 0, 0.22, 0.025, ft);
  gab(ft);

  // jam dinding + kalender keluarga (bertulisan, tanda lisensi)
  add(pl(0.62, 0.8), papan('KELUARGA', 640, 820, '#fffaf0', '#8a4a2c', 92), -1.9, 1.95, -10.48);

  // uap makanan tipis di atas meja
  const uap = [];
  for (let i = 0; i < 4; i++) {
    const m = add(sp(0.07, 16), new THREE.MeshStandardMaterial({ color: '#ffffff', transparent: true, opacity: 0.1, roughness: 1, depthWrite: false }), -0.5 + i * 0.35, 1.05, -8.35);
    m.userData.ndSkip = true; m.castShadow = false; uap.push([m, i]);
  }
  tiap((s) => { const t = s.t || 0;
    uap.forEach(([m, i]) => { const u = ((t * 0.35 + i / 4) % 1);
      m.position.set(-0.5 + i * 0.35 + 0.05 * Math.sin(t * 1.6 + i * 2), 0.95 + u * 0.55, -8.35);
      const sc = 0.3 + u * 0.7; m.scale.set(sc, sc * 1.3, sc);
      m.material.opacity = 0.09 * Math.sin(Math.PI * Math.min(1, u * 1.15)); });
  });
  return A.selesai();
}
