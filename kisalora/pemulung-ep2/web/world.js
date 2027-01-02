// world.js Pemulung Ep1: gang kampung (x~-10), warung (x~-2), pinggir desa
// sore (x~6), pasar pagi (x~14), lapak pengepul (x~22). Tanpa tanda pada benda bertulisan.
import * as THREE from './lib/three.module.js';
import { alat, muatTekstur } from './world-tools.js';
import { bubut } from './smooth-tools.js';
export { muatTekstur };

export function bangun(scene) {
  const A = alat(scene), { S, add, bx, cy, sp, pl, tor, G, gab, papan, cv, pr, tiap, krom, cat, baja, karet, hitam, kaca: kacaM, lantai, semak, tiang } = A;
  const kayu = S('kayu', '#a97c50', 0.75), kayuTua = S('kayu', '#7d5a38', 0.8);
  const daun = S('plester', '#4f8a4c', 0.95), daun2 = S('plester', '#3f7a44', 0.95);

  lantai(-16, -5.4, -11.5, -3.2, S('plester', '#9a948c', 0.95), 1.0, 0);
  const rumah = (x, z, w, h, c, atap) => { const g = G(x, 0, z);
    add(bx(w, h, 0.18, 2), S('plester', c, 0.92), 0, h / 2, 0, g);
    add(bx(w + 0.5, 0.14, 1.1, 1.4), S('', atap, 0.8), 0, h + 0.18, 0.25, g, [0.32, 0, 0]);
    add(bx(0.62, 1.5, 0.06, 1.2), kayuTua, -w / 4, 0.75, 0.12, g);
    add(bx(0.7, 0.8, 0.06, 1.2), S('', '#bfe0ee', 0.25), w / 4, h * 0.58, 0.12, g);
    add(bx(0.76, 0.06, 0.08, 1), kayuTua, w / 4, h * 0.58 + 0.43, 0.13, g);
    gab(g); };
  rumah(-13.6, -10.4, 3.0, 2.7, '#cdb894', '#8a5a4a');
  rumah(-10.2, -10.5, 3.4, 3.0, '#b9c4b0', '#6a7a8a');
  rumah(-6.9, -10.4, 3.0, 2.6, '#d8b8a0', '#8a5a4a');
  for (let i = 0; i < 12; i++) add(cy(0.025, 0.025, 0.85, 8), S('', '#5a5e66', 0.5), -13.8 + i * 0.62, 0.42, -9.55);
  add(bx(7.2, 0.05, 0.05, 1), S('', '#5a5e66', 0.5), -10.4, 0.82, -9.55);
  for (const [x, z] of [[-12.6, -9.2], [-8.2, -9.25], [-6.2, -9.15]]) { const g = G(x, 0, z);
    add(cy(0.2, 0.14, 0.32, 16), S('', '#b85a3a', 0.75), 0, 0.16, 0, g);
    for (let i = 0; i < 6; i++) add(sp(0.15, 12), i % 2 ? daun : daun2, Math.cos(i) * 0.15, 0.5 + (i % 3) * 0.13, Math.sin(i) * 0.15, g);
    gab(g); }
  for (const [x, z, r] of [[-12.9, -8.6, 0.3], [-7.4, -8.8, -0.2]]) { const g = G(x, 0, z); g.rotation.y = r;
    add(bx(0.55, 0.4, 0.45, 1.2, 0.01), S('plester', '#c8a878', 0.95), 0, 0.2, 0, g);
    add(bx(0.45, 0.3, 0.4, 1.2, 0.01), S('plester', '#b89868', 0.95), 0.05, 0.55, 0, g, [0, 0.4, 0]); gab(g); }
  try { tiang(-13.2, -9.9); tiang(-7.6, -9.9); } catch (e) {}
  for (const [x, z, r] of [[-11.5, -7.6, 0.4], [-9.3, -8.3, -0.3], [-7.8, -7.2, 0.9]])
    add(bx(0.9, 0.012, 0.05, 1), S('', '#6e6a64', 1), x, 0.008, z, undefined, [0, r, 0]);

  // WARUNG
  lantai(-5.2, 1.6, -11.5, -3.2, S('plester', '#a89a88', 0.95), 1.0, 0);
  { const g = G(-1.9, 0, -10.2);
    add(bx(4.6, 2.6, 0.18, 2), S('kayu', '#b08a5e', 0.85), 0, 1.3, 0, g);
    add(bx(5.2, 0.12, 2.2, 1.4), S('', '#7a8894', 0.7), 0, 2.85, 0.7, g, [0.28, 0, 0]);
    for (const s of [-1, 1]) add(cy(0.05, 0.05, 2.5, 10), kayuTua, s * 2.2, 1.25, 1.55, g);
    add(pl(2.6, 0.55), papan('WARUNG MAKAN', 900, 200, '#fff3d6', '#8a4a2c', 110), 0, 2.35, 0.12, g);
    gab(g); }
  { const g = G(-1.9, 0, -8.9);
    add(bx(2.6, 0.85, 0.7, 1.3, 0.02), kayu, 0, 0.42, 0, g);
    add(bx(2.6, 0.06, 0.75, 1.2), kayuTua, 0, 0.88, 0, g);
    const kaca = new THREE.MeshStandardMaterial({ color: '#cfe8f2', transparent: true, opacity: 0.28, roughness: 0.12 });
    const km = add(bx(2.5, 0.85, 0.62, 1), kaca, 0, 1.34, 0, g); km.castShadow = false;
    for (const s of [-1, 1]) add(bx(0.06, 0.9, 0.66, 1), kayuTua, s * 1.27, 1.34, 0, g);
    add(bx(2.6, 0.06, 0.7, 1.2), kayuTua, 0, 1.8, 0, g);
    const lauk = (x, c) => { add(cy(0.3, 0.24, 0.07, 24), S('', '#e8e2d2', 0.4), x, 1.02, 0, g);
      for (let i = 0; i < 6; i++) add(sp(0.085, 14), S('', c, 0.55), x - 0.14 + (i % 3) * 0.14, 1.1, -0.08 + Math.floor(i / 3) * 0.16, g); };
    lauk(-0.85, '#ffffff'); lauk(-0.28, '#f5a623'); lauk(0.3, '#c97a3a'); lauk(0.88, '#7bab4c');
    add(cy(0.16, 0.13, 0.34, 20), S('', '#d8dde2', 0.3), 1.05, 1.08, 0.18, g);
    gab(g); }
  const mejaWarung = (x, z) => { const g = G(x, 0, z);
    add(bx(1.15, 0.06, 0.75, 1.3, 0.015), kayu, 0, 0.72, 0, g);
    for (const a of [-1, 1]) for (const b of [-1, 1]) add(bx(0.07, 0.72, 0.07, 1), kayuTua, a * 0.48, 0.36, b * 0.28, g);
    add(cy(0.17, 0.13, 0.05, 24), S('', '#fffaf0', 0.35), -0.25, 0.78, 0, g);
    add(sp(0.09, 14), S('', '#ffffff', 0.6), -0.25, 0.83, 0, g);
    add(cy(0.05, 0.04, 0.12, 16), S('', '#cfe4ee', 0.2), 0.3, 0.81, 0.1, g);
    gab(g); };
  mejaWarung(-3.9, -7.6); mejaWarung(0.35, -7.7);
  const kursiPlastik = (x, z, r, c) => { const g = G(x, 0, z); g.rotation.y = r;
    add(bx(0.44, 0.05, 0.42, 1.2, 0.02), S('', c, 0.55), 0, 0.45, 0, g);
    add(bx(0.44, 0.5, 0.05, 1.2, 0.02), S('', c, 0.55), 0, 0.72, -0.2, g, [-0.1, 0, 0]);
    for (const a of [-1, 1]) for (const b of [-1, 1]) add(cy(0.025, 0.025, 0.45, 8), S('', c, 0.55), a * 0.18, 0.22, b * 0.17, g);
    gab(g); };
  kursiPlastik(-4.35, -7.0, 0.4, '#3a7ab8'); kursiPlastik(-3.45, -8.15, Math.PI - 0.3, '#c94a3a');
  kursiPlastik(0.8, -7.1, -0.4, '#3a9a5a'); kursiPlastik(-0.05, -8.25, Math.PI + 0.3, '#e8a83a');

  // PINGGIR DESA SORE
  lantai(1.8, 10.6, -11.5, -3.2, S('plester', '#8a9a68', 0.98), 1.2, 0);
  lantai(2.2, 10.2, -8.6, -6.4, S('plester', '#a89078', 0.98), 1.0, 0);
  lantai(6.8, 10.6, -11.5, -9.0, S('plester', '#6a9a4a', 0.95), 0.8, 0);
  for (let i = 0; i < 5; i++) add(bx(3.8, 0.05, 0.09, 1), S('plester', '#7ab85a', 0.95), 8.7, 0.03, -11.2 + i * 0.55);
  rumah(9.6, -10.6, 2.2, 2.2, '#d8c8a8', '#8a5a4a');
  const pohonBesar = (x, z, s) => { const g = G(x, 0, z);
    add(cy(0.16 * s, 0.26 * s, 2.2 * s, 14), S('kayu', '#6a4a30', 0.9), 0, 1.1 * s, 0, g);
    for (let i = 0; i < 8; i++) add(sp((0.75 - (i % 3) * 0.13) * s, 16), i % 2 ? daun : daun2,
      Math.cos(i * 0.8) * 0.65 * s, (2.5 + (i % 3) * 0.4) * s, Math.sin(i * 0.8) * 0.5 * s, g);
    gab(g); };
  pohonBesar(3.4, -9.6, 1.15); pohonBesar(5.6, -10.1, 0.95); pohonBesar(8.6, -9.4, 1.05);
  for (const [x, z] of [[2.8, -8.9], [4.6, -9.2], [6.4, -8.95], [7.8, -9.3], [3.9, -6.1], [7.2, -6.05]])
    add(sp(0.34, 14), daun2, x, 0.3, z);
  for (let i = 0; i < 26; i++) { const x = 2.6 + (i * 0.83) % 7.4, z = -9.3 + (i % 4) * 0.35;
    add(cy(0.012, 0.03, 0.42, 6), daun, x, 0.2, z, undefined, [(i % 3 - 1) * 0.22, 0, (i % 5 - 2) * 0.14]); }
  { const g = G(6.15, 0, -8.75);
    add(sp(0.62, 20), S('plester', '#8d8d94', 0.95), 0, 0.3, 0, g).scale.set(1.25, 0.72, 1);
    add(sp(0.34, 16), S('plester', '#7d7d84', 0.95), 0.55, 0.18, 0.3, g).scale.set(1.1, 0.7, 1);
    gab(g); }

  // PASAR PAGI
  lantai(10.8, 19.5, -11.5, -3.2, S('plester', '#9a8468', 0.97), 1.0, 0);
  const kios = (x, label, warna) => { const g = G(x, 0, -9.6);
    add(bx(2.5, 0.85, 0.95, 1.3, 0.02), kayu, 0, 0.42, 0, g);
    add(bx(2.6, 0.07, 1.05, 1.2), kayuTua, 0, 0.88, 0, g);
    for (const s of [-1, 1]) { add(cy(0.05, 0.05, 2.6, 10), kayuTua, s * 1.2, 1.3, -0.4, g);
      add(cy(0.05, 0.05, 2.3, 10), kayuTua, s * 1.2, 1.15, 0.55, g); }
    add(bx(2.9, 0.1, 1.7, 1.4), S('', warna, 0.75), 0, 2.62, 0.05, g, [0.22, 0, 0]);
    add(pl(1.9, 0.42), papan(label, 800, 190, '#fff3d6', '#7a4a2c', 96), 0, 2.28, 0.62, g);
    gab(g); };
  kios(12.3, 'KIOS BERAS', '#8a9aa8'); kios(15.1, 'KIOS TELUR', '#a88a6a'); kios(17.9, 'KIOS MINYAK', '#7a9a8a');
  for (const [x, z] of [[11.5, -9.0], [12.15, -8.95], [13.0, -9.05]]) { const g = G(x, 0, z);
    add(sp(0.34, 18), S('plester', '#e8dcc0', 0.95), 0, 0.3, 0, g).scale.set(1, 1.15, 0.85);
    add(cy(0.2, 0.26, 0.16, 16), S('plester', '#d8c8a8', 0.95), 0, 0.68, 0, g); gab(g); }
  for (let r = 0; r < 3; r++) for (let i = 0; i < 6 - r; i++)
    add(sp(0.075, 14), S('', '#f2d8b8', 0.5), 14.55 + i * 0.17 + r * 0.085, 1.0 + r * 0.13, -9.35);
  for (let i = 0; i < 5; i++) { const g = G(17.25 + i * 0.34, 0.92, -9.4);
    add(cy(0.09, 0.1, 0.42, 16), S('', '#e8b83a', 0.3), 0, 0.21, 0, g);
    add(cy(0.035, 0.05, 0.12, 12), S('', '#c94a3a', 0.5), 0, 0.48, 0, g); gab(g); }
  for (const [x, c] of [[18.7, '#7bab4c'], [19.05, '#c94a3a']])
    for (let i = 0; i < 5; i++) add(sp(0.1, 14), S('', c, 0.55), x - 0.16 + (i % 3) * 0.16, 1.0 + Math.floor(i / 3) * 0.15, -9.35);
  const papanHarga = (x, teks) => { const g = G(x, 0, -8.78);
    add(cy(0.03, 0.03, 1.05, 8), kayuTua, 0, 0.52, 0, g);
    add(pl(1.05, 0.62), papan(teks, 760, 450, '#fffaf0', '#c9342c', 118), 0, 1.32, 0.03, g);
    gab(g); };
  papanHarga(15.1, 'TELUR\n2 PERAK');
  papanHarga(17.9, 'MINYAK GORENG\n1 PERAK');
  papanHarga(19.0, 'DAGING\n3 PERAK');

  // PROPERTI BERGERAK: gerobak
  const gr = pr('gerobak');
  add(bx(1.15, 0.09, 0.85, 2.8, 0.015), kayu, 0, 0.62, 0, gr);
  for (const s of [-1, 1]) { add(bx(1.15, 0.5, 0.06, 2.8), kayu, 0, 0.92, s * 0.42, gr);
    add(bx(0.06, 0.5, 0.85, 2.8), kayu, s * 0.56, 0.92, 0, gr);
    for (const bx_ of [-0.38, 0, 0.38]) add(bx(0.07, 0.52, 0.03, 2), kayuTua, bx_, 0.92, s * 0.465, gr); }
  add(bx(0.62, 0.42, 0.5, 1.2, 0.01), S('plester', '#c8a878', 0.95), -0.18, 1.12, 0, gr, [0, 0.25, 0]);
  add(bx(0.5, 0.34, 0.44, 1.2, 0.01), S('plester', '#b89868', 0.95), 0.28, 1.05, 0.1, gr, [0, -0.35, 0]);
  add(sp(0.3, 16), S('plester', '#a89878', 0.98), 0.05, 1.18, -0.18, gr).scale.set(1.15, 0.8, 0.9);
  for (let i = 0; i < 4; i++) add(cy(0.045, 0.05, 0.3, 12), S('', ['#bfe0ee', '#c8e8c8', '#f2e2b8', '#e8c8d8'][i], 0.3),
    -0.4 + i * 0.16, 1.22, 0.28, gr, [0.3, 0, (i - 1.5) * 0.18]);
  for (const s of [-1, 1]) add(cy(0.035, 0.035, 0.85, 10), kayuTua, 0.88, 0.74, s * 0.3, gr, [0, 0, Math.PI / 2 - 0.18]);
  for (const s of [-1, 1]) add(cy(0.03, 0.03, 0.62, 8), kayuTua, -0.45, 0.3, s * 0.32, gr, [0, 0, 0.15]);
  gab(gr);
  const rodaG = [];
  for (const s of [-1, 1]) { const w = pr(s < 0 ? 'rodaKiri' : 'rodaKanan');
    add(new THREE.TorusGeometry(0.34, 0.045, 12, 36), S('', '#4a3a2c', 0.7), 0, 0.36, 0, w);
    for (let i = 0; i < 6; i++) add(bx(0.045, 0.64, 0.045, 1), kayuTua, 0, 0.36, 0, w, [0, 0, i * Math.PI / 3]);
    add(cy(0.07, 0.07, 0.09, 14), kayuTua, 0, 0.36, 0, w, [Math.PI / 2, 0, 0]);
    w.traverse((o) => { o.userData.lepas = true; }); rodaG.push(w); }

  const ba = pr('botolAjaib');
  const cairan = new THREE.MeshStandardMaterial({ color: '#2a8aff', emissive: '#1c6aff', emissiveIntensity: 1.4, roughness: 0.25 });
  add(bubut([[0.001, 0], [0.085, 0], [0.095, 0.05], [0.095, 0.24], [0.05, 0.32], [0.045, 0.38]]), cairan, 0, 0, 0, ba);
  const kacaB = new THREE.MeshStandardMaterial({ color: '#d8f0ff', transparent: true, opacity: 0.35, roughness: 0.1 });
  const kb = add(bubut([[0.001, 0], [0.1, 0], [0.11, 0.05], [0.11, 0.26], [0.058, 0.35], [0.052, 0.42]]), kacaB, 0, 0, 0, ba);
  kb.castShadow = false;
  add(cy(0.055, 0.055, 0.07, 18), krom, 0, 0.45, 0, ba);
  add(pl(0.17, 0.15), new THREE.MeshStandardMaterial({ roughness: 0.85, map: cv(340, 300, (c) => {
      c.fillStyle = '#fff6e0'; c.fillRect(0, 0, 340, 300); c.fillStyle = '#1c4a7a'; c.textAlign = 'center';
      c.font = 'bold 42px sans-serif'; c.fillText('AIR PENGABUL', 170, 82); c.fillText('SATU', 170, 134);
      c.fillText('KEINGINAN', 170, 186); c.fillStyle = '#8a2c1c'; c.font = 'bold 34px sans-serif';
      c.fillText('SATU KEINGINAN,', 170, 238); c.fillText('SATU HARI', 170, 280); }) }), 0, 0.17, 0.115, ba);
  gab(ba);
  const bp = pr('botolPlastik');
  add(cy(0.05, 0.055, 0.3, 14), S('', '#bfe0ee', 0.3), 0, 0.06, 0, bp, [0, 0, Math.PI / 2 - 0.12]);
  add(cy(0.028, 0.028, 0.05, 12), S('', '#3a7ab8', 0.5), 0.18, 0.045, 0, bp, [0, 0, Math.PI / 2]);
  gab(bp);
  const bk = pr('batuKecil');
  add(sp(0.14, 14), S('plester', '#7d7d84', 0.95), 0, 0.08, 0, bk).scale.set(1.2, 0.75, 1);
  gab(bk);
  const pb = pr('papanBeras');
  add(cy(0.03, 0.03, 1.05, 8), kayuTua, 0, 0.52, 0, pb);
  add(pl(1.05, 0.62), papan('BERAS\n1 PERAK', 760, 450, '#fffaf0', '#c9342c', 128), 0, 1.32, 0.03, pb);
  gab(pb);


  pohonBesar(10.9, -10.2, 1.0); pohonBesar(19.6, -10.0, 1.05);
  // ===== EPISODE 2: rak pasar, meja bangku, lapak pengepul, mobil bak =====
  const kainGoyang = [], uapNaik = [];
  const rakPasar = (x) => { const g = G(x, 0, -9.05);
    for (const s of [-1, 1]) add(cy(0.04, 0.04, 1.7, 10), kayuTua, s * 1.05, 0.85, 0, g);
    for (const y of [0.45, 0.95, 1.45]) add(bx(2.2, 0.06, 0.55, 2), kayu, 0, y, 0, g);
    gab(g); };
  rakPasar(13.9); rakPasar(16.5);
  // sisa stok tipis di rak (mulai kosong): beberapa karung/dus kecil di ujung rak
  for (const [x, y] of [[12.95, 0.62], [13.35, 0.62], [15.6, 1.12]]) { const g = G(x, y, -9.05);
    add(sp(0.24, 16), S('plester', '#e8dcc0', 0.95), 0, 0, 0, g).scale.set(1.15, 0.85, 0.8); gab(g); }
  for (const [x, y] of [[17.35, 0.66], [17.35, 1.16]]) { const g = G(x, y, -9.05);
    add(bx(0.5, 0.36, 0.42, 1.4, 0.015), S('plester', '#c8a878', 0.95), 0, 0, 0, g); gab(g); }
  // meja + bangku makan di pasar (Raka makan pagi itu)
  { const g = G(14.55, 0, -7.85);
    add(bx(1.2, 0.06, 0.7, 2), kayu, 0, 0.72, 0, g);
    for (const a of [-1, 1]) for (const b of [-1, 1]) add(bx(0.07, 0.72, 0.07, 1), kayuTua, a * 0.5, 0.36, b * 0.26, g);
    add(bx(1.1, 0.07, 0.34, 2), kayu, 0, 0.46, 0.62, g);
    for (const a of [-1, 1]) add(bx(0.07, 0.46, 0.3, 1), kayuTua, a * 0.46, 0.23, 0.62, g);
    add(cy(0.05, 0.04, 0.12, 14), S('', '#cfe4ee', 0.25), 0.38, 0.81, 0.08, g);
    gab(g); }
  // kain lapak tertiup angin (idle) di kios beras + telur
  for (const [x, c] of [[11.25, '#c94a3a'], [16.15, '#3a7ab8']]) {
    const m = add(pl(0.62, 0.85), S('', c, 0.85, { ds: true }), x, 1.95, -8.95);
    m.castShadow = false; kainGoyang.push(m); }
  // uap makanan di atas meja pasar + etalase warung
  for (const [x, z] of [[14.35, -7.85], [14.6, -7.8], [-2.2, -8.9]]) for (let i = 0; i < 3; i++) {
    const m = add(sp(0.07, 12), new THREE.MeshStandardMaterial({ color: '#ffffff', transparent: true, opacity: 0.16, roughness: 1 }), x, 1.0, z);
    m.castShadow = false; uapNaik.push([m, x, z, i]); }
  // LAPAK PENGEPUL (x~22): tumpukan karung botol, timbangan, papan harga botol
  lantai(20.2, 25.2, -11.5, -3.2, S('plester', '#a89a84', 0.97), 1.0, 0);
  { const g = G(22.6, 0, -10.1);
    add(bx(3.6, 2.5, 0.18, 2), S('kayu', '#9a7a54', 0.88), 0, 1.25, 0, g);
    add(bx(4.1, 0.12, 2.0, 1.4), S('', '#6a7a84', 0.72), 0, 2.72, 0.6, g, [0.26, 0, 0]);
    for (const s of [-1, 1]) add(cy(0.05, 0.05, 2.4, 10), kayuTua, s * 1.75, 1.2, 1.35, g);
    add(pl(2.7, 0.52), papan('PENGEPUL BOTOL', 900, 190, '#fff3d6', '#5a4a2c', 104), 0, 2.28, 0.12, g);
    gab(g); }
  for (const [x, z, y] of [[21.2, -9.2, 0.34], [21.95, -9.35, 0.34], [21.55, -9.25, 0.92], [24.1, -9.2, 0.34], [24.75, -9.35, 0.34]]) {
    const g = G(x, 0, z);
    add(sp(0.42, 16), S('plester', '#a89878', 0.98), 0, y, 0, g).scale.set(1.1, 0.82, 0.9);
    for (let i = 0; i < 3; i++) add(cy(0.045, 0.05, 0.3, 12), S('', ['#bfe0ee', '#c8e8c8', '#f2e2b8'][i], 0.3),
      -0.18 + i * 0.18, y + 0.38, 0.08, g, [0.35, 0, (i - 1) * 0.3]);
    gab(g); }
  { const g = G(23.35, 0, -8.75); // timbangan gantung
    add(cy(0.04, 0.04, 1.9, 10), kayuTua, 0, 0.95, 0, g);
    add(bx(1.1, 0.06, 0.06, 1), kayuTua, 0, 1.86, 0, g);
    add(cy(0.012, 0.012, 0.55, 6), hitam, -0.45, 1.56, 0, g);
    add(cy(0.3, 0.22, 0.08, 20), baja('#8a929c', 0.45), -0.45, 1.26, 0, g);
    add(cy(0.14, 0.14, 0.2, 16), hitam, 0.45, 1.7, 0, g);
    gab(g); }
  { const g = G(22.6, 0, -8.55); // papan BOTOL BEKAS 1 PERAK PER KARUNG
    add(cy(0.035, 0.035, 1.15, 8), kayuTua, 0, 0.57, 0, g);
    add(pl(1.5, 0.92), papan('BOTOL BEKAS\n1 PERAK\nPER KARUNG', 820, 520, '#fffaf0', '#c9342c', 118), 0, 1.55, 0.03, g);
    gab(g); }
  // MOBIL BAK (properti bergerak): kabin di +x, bak terbuka penuh karung beras + dus minyak
  const mb = pr('mobilBak'); { const bodi = cat('#e8e6e0', 0.35), aksen = cat('#2e5a8a', 0.4);
    add(bx(3.9, 0.32, 1.72, 2, 0.06), bodi, 0, 0.62, 0, mb);                    // sasis/bak bawah
    add(bx(1.35, 0.95, 1.66, 2, 0.12), bodi, 1.28, 1.24, 0, mb);               // kabin
    add(bx(0.72, 0.5, 1.5, 2, 0.1), bodi, 1.86, 0.92, 0, mb);                  // kap mesin
    add(bx(1.16, 0.52, 1.52, 2, 0.08), kacaM, 1.3, 1.52, 0, mb);              // kaca kabin
    add(bx(1.42, 0.1, 1.74, 2, 0.04), aksen, 1.28, 1.82, 0, mb);               // atap
    for (const s of [-1, 1]) { add(bx(2.25, 0.62, 0.07, 2, 0.03), aksen, -0.78, 1.08, s * 0.83, mb);  // dinding bak
      add(bx(0.07, 0.62, 1.72, 2, 0.03), aksen, -1.92, 1.08, 0, mb); }
    add(bx(0.07, 0.62, 1.72, 2, 0.03), aksen, 0.36, 1.08, 0, mb);              // dinding bak depan
    for (const [x, z] of [[1.35, 0.82], [1.35, -0.82], [-1.25, 0.82], [-1.25, -0.82]]) {
      add(cy(0.37, 0.37, 0.24, 28), karet, x, 0.37, z, mb, [Math.PI / 2, 0, 0]);
      add(cy(0.19, 0.19, 0.26, 20), baja('#c9ced6', 0.35), x, 0.37, z, mb, [Math.PI / 2, 0, 0]); }
    for (const s of [-1, 1]) { add(bx(0.08, 0.2, 0.42, 1, 0.03), S('', '#ffe9a8', 0.25, { em: '#ffdf8a', ei: 0.7 }), 2.22, 0.95, s * 0.55, mb);
      add(bx(0.5, 0.07, 0.07, 1), hitam, 1.72, 1.62, s * 0.92, mb);            // spion
      add(bx(0.16, 0.24, 0.05, 1, 0.02), hitam, 1.95, 1.58, s * 0.95, mb); }
    add(bx(0.14, 0.3, 1.5, 1, 0.04), hitam, 2.24, 0.62, 0, mb);                // bemper
    // muatan bak: karung beras bertumpuk + dus minyak
    for (const [x, y, z] of [[-1.55, 1.18, -0.4], [-1.5, 1.18, 0.42], [-0.85, 1.18, -0.42], [-0.8, 1.18, 0.4], [-1.2, 1.62, 0], [-0.45, 1.6, -0.2]]) {
      const q = add(sp(0.36, 16), S('plester', '#e8dcc0', 0.95), x, y, z, mb); q.scale.set(1.2, 0.78, 0.95); }
    for (const [x, y, z, r] of [[-0.15, 1.22, 0.42, 0.15], [-0.1, 1.22, -0.45, -0.1], [-0.55, 1.66, 0.38, 0.3]])
      add(bx(0.58, 0.44, 0.5, 1.4, 0.02), S('plester', '#c8a878', 0.95), x, y, z, mb, [0, r, 0]);
    gab(mb); }
  // muatan yang diangkut kuli (bergerak): karung + dus
  const buatKarung = (n) => { const g = pr(n);
    const q = add(sp(0.36, 16), S('plester', '#e8dcc0', 0.95), 0, 0, 0, g); q.scale.set(1.2, 0.8, 0.95);
    add(cy(0.16, 0.22, 0.18, 14), S('plester', '#d8c8a8', 0.95), 0, 0.3, 0, g); gab(g); };
  const buatDus = (n) => { const g = pr(n);
    add(bx(0.62, 0.48, 0.52, 1.4, 0.02), S('plester', '#c8a878', 0.95), 0, 0, 0, g);
    add(pl(0.5, 0.34), papan('MINYAK\nGORENG', 520, 360, '#fff6e0', '#8a4a2c', 118), 0, 0, 0.27, g); gab(g); };
  buatKarung('karungA'); buatKarung('karungB'); buatDus('dusA'); buatDus('dusB');
  const kb3 = pr('karungBotol3D'); { const q = add(sp(0.44, 16), S('plester', '#a89878', 0.98), 0, 0.36, 0, kb3);
    q.scale.set(1.1, 0.85, 0.92);
    for (let i = 0; i < 4; i++) add(cy(0.045, 0.05, 0.32, 12), S('', ['#bfe0ee', '#c8e8c8', '#f2e2b8', '#e8c8d8'][i], 0.3),
      -0.24 + i * 0.16, 0.78, 0.06, kb3, [0.3, 0, (i - 1.5) * 0.28]);
    gab(kb3); }

  const daunGoyang = [];
  for (let i = 0; i < 10; i++) { const m = add(sp(0.05, 10), daun, 3 + i * 0.7, 2.6 + (i % 3) * 0.3, -9.3 + (i % 2) * 0.5);
    m.castShadow = false; daunGoyang.push([m, i]); }
  tiap((s) => { const t = s.t || 0;
    cairan.emissiveIntensity = s.botolPulse ? 0.25 + 2.4 * s.botolPulse : (s.botolRedup ? 0.1 : 1.25 + 0.55 * Math.sin(t * 3.4));
    daunGoyang.forEach(([m, i]) => { m.position.x += Math.sin(t * 1.8 + i * 2.1) * 0.0016;
      m.position.y += Math.cos(t * 2.3 + i) * 0.0012; });
    kainGoyang.forEach((m, i) => { m.rotation.y = Math.sin(t * 1.9 + i * 2.4) * 0.22;
      m.rotation.x = Math.sin(t * 2.6 + i) * 0.07; });
    uapNaik.forEach(([m, x, z, i]) => { const u = ((t * 0.32 + i * 0.37) % 1);
      m.position.set(x + Math.sin(t * 2 + i * 2.1) * 0.05, 0.98 + u * 0.55, z);
      const sc = 0.45 + u * 0.9; m.scale.set(sc, sc * 1.25, sc); m.material.opacity = 0.16 * (1 - u); });
    const rx = s.rodaX || 0;
    rodaG.forEach((w) => { w.children.forEach((c) => { c.rotation.z = -rx / 0.36; }); });
  });
  return A.selesai();
}
