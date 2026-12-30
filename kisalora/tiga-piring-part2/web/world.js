// world.js REVISI: rumah Arman-Rina dengan KAMAR TIDUR sungguhan (kiri),
// pintu + lorong tengah, ruang makan + dapur (kanan), meja monitor CCTV.
// Semua benda bertulisan memuat KISALORA ANIMATION.
import * as THREE from './lib/three.module.js';
import { alat, muatTekstur } from './world-tools.js';
import { bubut } from './smooth-tools.js';
export { muatTekstur };

export function bangun(scene) {
  const A = alat(scene), { S, add, bx, cy, sp, pl, G, gab, papan, cv, tanda, pr, tiap, krom, lantai } = A;
  const kayu = S('kayu', '#a97c50', 0.75), kayuTua = S('kayu', '#7d5a38', 0.8);
  const dinding = S('plester', '#cdb894', 0.92), dindingKamar = S('plester', '#b9a8c4', 0.92);
  const gelap = S('', '#2b2e38', 0.5);

  // ---------- lantai kayu hangat gelap + karpet ----------
  lantai(-9.6, 3.6, -10.7, -2.7, S('kayu', '#8a6844', 0.7), 1.1, 0);
  const karpet = (x, z, w, d, c) => { const g = G(x, 0.012, z);
    add(bx(w, 0.024, d, 1.4, 0.01), S('plester', c, 0.98), 0, 0, 0, g);
    add(bx(w - 0.24, 0.026, d - 0.24, 1.4, 0.01), S('plester', '#e8dcc0', 0.98), 0, 0.002, 0, g); gab(g); };
  karpet(0.15, -8.45, 3.6, 2.7, '#7a4a52');       // bawah meja makan
  karpet(-6.35, -7.6, 3.4, 1.7, '#5a5a7a');       // kamar, di kaki kasur
  karpet(-2.2, -6.1, 2.6, 1.15, '#8a5a3a');       // lorong depan pintu kamar

  // ---------- dinding: belakang, samping, pemisah kamar dengan LUBANG PINTU ----------
  const H = 2.9;
  add(bx(13.4, H, 0.14, 3), dinding, -3, H / 2, -10.66);                 // belakang
  add(bx(0.14, H, 8.1, 3), dindingKamar, -9.56, H / 2, -6.65);           // kiri kamar
  add(bx(0.14, H, 8.1, 3), dinding, 3.56, H / 2, -6.65);                 // kanan ruang makan
  // dinding pemisah x=-3.15, lubang pintu z -6.55..-5.65, header di atas pintu
  add(bx(0.14, H, 4.05, 3), dinding, -3.15, H / 2, -8.58);
  add(bx(0.14, H, 2.95, 3), dinding, -3.15, H / 2, -4.18);
  add(bx(0.14, H - 2.08, 0.9, 3), dinding, -3.15, (H + 2.08) / 2, -6.1);
  // kusen pintu kamar
  for (const z of [-6.57, -5.63]) add(bx(0.2, 2.1, 0.1, 1.2), kayuTua, -3.15, 1.05, z);
  add(bx(0.2, 0.1, 1.04, 1.2), kayuTua, -3.15, 2.1, -6.1);
  // plafon + balok
  add(bx(13.4, 0.1, 8.2, 2.4), S('plester', '#e6dcc8', 0.95), -3, H + 0.05, -6.65);
  for (const x of [-8, -6, -4, -2, 0, 2]) add(bx(0.09, 0.05, 8.0, 1), kayuTua, x, H - 0.02, -6.65);
  // lis bawah
  add(bx(13.2, 0.13, 0.05, 1.4), kayuTua, -3, 0.065, -10.57);

  // daun pintu kamar (properti bergerak, engsel di z=-6.55)
  const pk = pr('pintuKamar');
  add(bx(0.05, 2.04, 0.86, 1.2, 0.01), kayu, 0, 1.02, 0.43, pk);
  add(bx(0.02, 0.78, 0.58, 1), kayuTua, 0.035, 1.48, 0.43, pk);
  add(bx(0.02, 0.62, 0.58, 1), kayuTua, 0.035, 0.52, 0.43, pk);
  add(sp(0.035, 14), krom, 0.07, 1.02, 0.78, pk);
  gab(pk);

  // ---------- jendela kamar: cahaya biru malam + bulan + gorden ----------
  const jendelaList = [];
  const jendelaMalam = (x, y, z, w, h) => { const g = G(x, y, z);
    add(bx(w + 0.16, h + 0.16, 0.1, 1.2), kayuTua, 0, 0, 0, g);
    const kacaM = new THREE.MeshStandardMaterial({ roughness: 0.2, emissive: '#5a76b8', emissiveIntensity: 0.85,
      map: cv(520, 640, (c) => { const gr = c.createLinearGradient(0, 0, 0, 640);
        gr.addColorStop(0, '#16224e'); gr.addColorStop(1, '#33509a'); c.fillStyle = gr; c.fillRect(0, 0, 520, 640);
        c.fillStyle = '#f4ecd2'; c.beginPath(); c.arc(392, 128, 52, 0, 7); c.fill();
        c.fillStyle = '#e2d4ae'; c.beginPath(); c.arc(372, 112, 11, 0, 7); c.arc(412, 150, 8, 0, 7); c.fill();
        c.fillStyle = '#fff8e0';
        for (let i = 0; i < 42; i++) { const sx = (i * 137) % 500 + 10, sy = (i * 89) % 560 + 20;
          c.globalAlpha = 0.35 + (i % 5) * 0.13; c.fillRect(sx, sy, 4, 4); }
        c.globalAlpha = 1; }) });
    jendelaList.push({ tex: kacaM.map, mat: kacaM });
    add(pl(w, h), kacaM, 0, 0, 0.06, g);
    add(bx(0.05, h, 0.05, 1), kayuTua, 0, 0, 0.08, g);
    add(bx(w, 0.05, 0.05, 1), kayuTua, 0, 0.1, 0.08, g);
    for (const s of [-1, 1]) for (let i = 0; i < 4; i++)
      add(cy(0.055, 0.07, h + 0.24, 12), S('plester', i % 2 ? '#6a5a8a' : '#7a6a9a', 0.95), s * (w / 2 + 0.1 + i * 0.075), 0, 0.12, g);
    add(cy(0.02, 0.02, w + 0.85, 10), krom, 0, h / 2 + 0.2, 0.14, g, [0, 0, Math.PI / 2]);
    gab(g); };
  jendelaMalam(-4.35, 1.75, -10.56, 1.05, 1.35);   // kamar
  jendelaMalam(1.55, 1.8, -10.56, 1.15, 1.3);      // ruang makan

  // ---------- KAMAR TIDUR: kasur sungguhan, bantal, selimut, nakas+lampu ----------
  const bed = G(-6.4, 0, -9.35);
  add(bx(2.0, 0.3, 2.25, 1.4, 0.03), kayuTua, 0, 0.17, 0, bed);                    // rangka
  add(bx(1.9, 0.24, 2.14, 1.4, 0.07), S('plester', '#f2ead8', 0.95), 0, 0.42, 0, bed); // matras, atas y=0.54
  add(bx(2.04, 1.25, 0.1, 1.3, 0.03), kayu, 0, 0.78, -1.13, bed);                   // headboard
  for (const s of [-1, 1]) add(bx(0.82, 0.17, 0.5, 1.4, 0.08), S('plester', '#ffffff', 0.95), s * 0.46, 0.62, -0.82, bed, [-0.32, 0, 0]);
  // selimut menutup separuh kasur ke arah kaki (di depan posisi duduk tokoh)
  add(bx(1.94, 0.16, 1.28, 1.4, 0.06), S('plester', '#7a5a9a', 0.98), 0, 0.56, 0.42, bed);
  add(bx(1.94, 0.07, 0.3, 1.4, 0.03), S('plester', '#e8d8f2', 0.98), 0, 0.63, -0.16, bed);
  add(bx(2.0, 0.42, 0.09, 1.3, 0.03), kayu, 0, 0.36, 1.13, bed);                    // footboard rendah
  gab(bed);
  const nakas = (x) => { const g = G(x, 0, -10.08);
    add(bx(0.52, 0.52, 0.42, 1.3, 0.02), kayu, 0, 0.26, 0, g);
    add(bx(0.42, 0.16, 0.03, 1), kayuTua, 0, 0.38, 0.22, g);
    add(sp(0.025, 12), krom, 0, 0.38, 0.25, g);
    add(cy(0.035, 0.07, 0.3, 16), gelap, 0, 0.68, 0, g);
    const kap = add(cy(0.13, 0.19, 0.22, 24), new THREE.MeshStandardMaterial({ color: '#ffe2b0', emissive: '#ffb066', emissiveIntensity: 0.9, roughness: 0.8 }), 0, 0.92, 0, g);
    kap.castShadow = false; gab(g); };
  nakas(-7.82); nakas(-4.98);
  // lemari pakaian kamar + cermin + tanaman + lukisan
  { const g = G(-8.85, 0, -9.7); add(bx(1.15, 2.15, 0.55, 1.3, 0.02), kayu, 0, 1.08, 0, g);
    for (const s of [-1, 1]) { add(bx(0.5, 1.9, 0.03, 1), kayuTua, s * 0.28, 1.05, 0.29, g); add(sp(0.028, 12), krom, s * 0.07, 1.05, 0.33, g); }
    gab(g); }
  add(pl(0.72, 0.95), papan('KELUARGA', 640, 840, '#fffaf0', '#7a4a6a', 96), -6.4, 2.18, -10.57);
  { const g = G(-3.85, 0, -7.3); add(cy(0.2, 0.15, 0.34, 20), S('', '#b85a3a', 0.7), 0, 0.17, 0, g);
    for (let i = 0; i < 7; i++) add(sp(0.16, 14), S('plester', i % 2 ? '#3f7a44' : '#4f8a4c', 0.95), Math.cos(i * 0.9) * 0.17, 0.62 + (i % 3) * 0.16, Math.sin(i * 0.9) * 0.17, g);
    gab(g); }

  // ---------- meja makan + 3 piring kotor ----------
  const piringDi = (g, x, z, sisa) => {
    add(bubut([[0.001, 0], [0.09, 0], [0.17, 0.015], [0.2, 0.04], [0.19, 0.05]]), S('', '#fffaf0', 0.3), x, 0.79, z, g);
    if (sisa) { add(cy(0.13, 0.15, 0.02, 28), S('', '#e8d9b8', 0.6), x, 0.825, z, g);
      add(sp(0.035, 14), S('', '#c97a3a', 0.6), x + 0.05, 0.84, z + 0.03, g); }
    add(bx(0.16, 0.012, 0.03, 1), krom, x + 0.25, 0.8, z + 0.05, g, [0, 0.5, 0]);
    add(cy(0.035, 0.03, 0.11, 18), S('', '#cfe4ee', 0.15, { tr: 0.55 }), x - 0.25, 0.85, z - 0.08, g);
  };
  const mm = pr('mejaMakan');
  add(bx(2.3, 0.07, 1.05, 1.4, 0.015), kayu, 0, 0.76, 0, mm);
  add(bx(2.36, 0.03, 1.11, 1.2), S('plester', '#e9dcc2', 0.9), 0, 0.73, 0, mm);
  for (const a of [-1, 1]) for (const b of [-1, 1]) add(bx(0.08, 0.73, 0.08, 1), kayuTua, a * 1.02, 0.365, b * 0.42, mm);
  piringDi(mm, -0.72, 0, 1); piringDi(mm, 0.3, 0.28, 1); piringDi(mm, 0.85, -0.22, 1);
  add(bubut([[0.001, 0], [0.14, 0], [0.19, 0.04], [0.2, 0.12]]), S('', '#c65a3a', 0.5), 0.48, 0.8, 0.34, mm);
  add(cy(0.16, 0.16, 0.02, 30), S('', '#f2b83a', 0.3), 0.48, 0.91, 0.34, mm);
  gab(mm);
  // kursi makan sendiri: dudukan y 0.47, sandaran di z lokal -0.19
  const kursiM = (nama) => { const k = pr(nama);
    add(bx(0.46, 0.05, 0.44, 1.2, 0.015), kayu, 0, 0.45, 0, k);
    add(bx(0.42, 0.035, 0.4, 1.2, 0.015), S('plester', '#a85a62', 0.95), 0, 0.49, 0, k);
    for (const a of [-1, 1]) for (const b of [-1, 1])
      add(bx(0.05, b < 0 ? 0.95 : 0.45, 0.05, 1), kayuTua, a * 0.19, b < 0 ? 0.475 : 0.225, b * 0.19, k);
    for (const y of [0.68, 0.87]) add(bx(0.4, 0.1, 0.03, 1.2, 0.01), kayu, 0, y, -0.19, k);
    gab(k); };
  kursiM('kursiK0'); kursiM('kursiK1'); kursiM('kursiK2'); kursiM('kursiDesk');

  // lampu gantung di atas meja makan
  { const g = G(0.15, 0, -8.55); add(cy(0.014, 0.014, 0.62, 8), gelap, 0, H - 0.31, 0, g);
    add(cy(0.09, 0.34, 0.26, 28), S('', '#2f6a5e', 0.45, { ds: 1 }), 0, H - 0.72, 0, g);
    const bola = add(sp(0.1, 18), new THREE.MeshStandardMaterial({ color: '#fff2d8', emissive: '#ffbe78', emissiveIntensity: 2.2 }), 0, H - 0.88, 0, g);
    bola.castShadow = false; gab(g); }

  // ---------- dapur kiri ruang makan ----------
  { const dp = G(-2.25, 0, -10.05);
    add(bx(1.65, 0.85, 0.6, 1.4, 0.02), S('plester', '#5f7a6e', 0.8), 0, 0.43, 0, dp);
    add(bx(1.72, 0.05, 0.66, 1.2), S('', '#e9dfca', 0.5), 0, 0.88, 0, dp);
    add(bx(0.55, 0.04, 0.45, 1), gelap, -0.42, 0.92, 0, dp);
    add(bubut([[0.001, 0], [0.15, 0], [0.19, 0.05], [0.2, 0.16], [0.18, 0.2]]), krom, -0.42, 0.94, 0, dp);
    add(cy(0.17, 0.17, 0.015, 30), S('', '#f2b83a', 0.3), -0.42, 1.13, 0, dp);
    for (let i = 0; i < 4; i++) add(cy(0.14, 0.11, 0.025, 26), S('', '#fffaf0', 0.35), 0.45, 0.92 + i * 0.035, -0.08, dp);
    add(bx(1.5, 0.04, 0.3, 1), kayu, 0, 1.78, -0.16, dp);
    for (let i = 0; i < 5; i++) add(cy(0.05, 0.045, 0.16, 16), S('', ['#d8453a', '#f0c23a', '#3f9f5a', '#e88a3a', '#7a4a9a'][i], 0.4), -0.6 + i * 0.3, 1.88, -0.16, dp);
    gab(dp); }

  // ---------- lemari foto kanan belakang ----------
  { const lm = G(2.6, 0, -10.28);
    add(bx(1.15, 2.1, 0.48, 1.3, 0.02), kayuTua, 0, 1.05, 0, lm);
    add(bx(1.0, 1.9, 0.04, 1), S('', '#3a2c1e', 0.9), 0, 1.05, 0.21, lm);
    for (let i = 0; i < 3; i++) add(bx(0.95, 0.04, 0.32, 1), kayu, 0, 0.55 + i * 0.55, 0.19, lm);
    add(bx(0.3, 0.4, 0.06, 1), S('', '#8a6a4a', 0.7), -0.2, 1.32, 0.24, lm, [0, 0.15, 0]);
    add(bx(0.24, 0.32, 0.05, 1), S('', '#d8cbb2', 0.7), -0.2, 1.32, 0.28, lm, [0, 0.15, 0]);
    add(bx(0.34, 0.26, 0.2, 1.2, 0.02), S('', '#7a5a8a', 0.8), 0.26, 0.72, 0.2, lm);
    gab(lm); }
  const plm = pr('pintuLemari');
  add(bx(0.55, 1.95, 0.045, 1.2, 0.01), kayu, 0.28, 1.02, 0, plm);
  add(sp(0.03, 12), krom, 0.5, 1.02, 0.05, plm);
  gab(plm);

  // jam dinding + kalender (bertulisan, tanda lisensi otomatis)
  { const g = G(-1.55, 2.05, -10.56);
    add(cy(0.26, 0.26, 0.05, 36), S('', '#8a3a34', 0.5), 0, 0, 0, g, [Math.PI / 2, 0, 0]);
    add(cy(0.215, 0.215, 0.06, 36), S('', '#fffaf0', 0.6), 0, 0, 0.005, g, [Math.PI / 2, 0, 0]);
    add(bx(0.018, 0.14, 0.012, 1), gelap, 0.03, 0.05, 0.04, g, [0, 0, -0.7]);
    add(bx(0.018, 0.18, 0.012, 1), gelap, -0.05, 0.04, 0.04, g, [0, 0, 1.9]);
    gab(g); }
  add(pl(0.56, 0.74), papan('KELUARGA', 640, 840, '#fffaf0', '#8a4a2c', 92), -0.55, 1.95, -10.57);

  // ---------- laci kecil (kamera tersembunyi) ----------
  const lc = pr('laciKecil');
  add(bx(0.85, 0.75, 0.45, 1.3, 0.02), kayu, 0, 0.38, 0, lc);
  add(bx(0.7, 0.22, 0.04, 1), kayuTua, 0, 0.58, 0.24, lc);
  add(bx(0.7, 0.22, 0.04, 1), kayuTua, 0, 0.3, 0.24, lc);
  add(sp(0.028, 12), krom, 0, 0.58, 0.28, lc); add(sp(0.028, 12), krom, 0, 0.3, 0.28, lc);
  gab(lc);

  // ---------- meja monitor CCTV: layar BESAR beranimasi (aksi Rina di dalam rekaman) ----------
  const cctvTex = cv(960, 660, () => {});
  const gambarCCTV = (s) => {
    const c = cctvTex.image, g = c.getContext('2d'), W = 960, Hh = 660;
    const u = Math.max(0, Math.min(1, s.cctv ?? 0)), zoom = Math.max(0, Math.min(1, s.cctvZoom ?? 0));
    // ruangan dalam rekaman (sudut CCTV statis, kehijauan malam)
    g.fillStyle = '#24303e'; g.fillRect(0, 0, W, Hh);
    g.fillStyle = '#31465a'; g.fillRect(0, 70, W, 360);
    g.fillStyle = '#1d2836'; g.fillRect(0, 430, W, 230);
    g.strokeStyle = 'rgba(160,190,215,.16)'; g.lineWidth = 2;
    for (let i = 0; i < 7; i++) { g.beginPath(); g.moveTo(i * 160 - 60, 660); g.lineTo(i * 120 + 120, 430); g.stroke(); }
    // lemari kanan
    g.fillStyle = '#4a3826'; g.fillRect(742, 118, 168, 330);
    g.fillStyle = '#5d4832'; g.fillRect(756, 134, 64, 298); g.fillRect(832, 134, 64, 298);
    const pintuBuka = u > 0.34 && u < 0.62 ? Math.min(1, (u - 0.34) / 0.08) * Math.min(1, (0.62 - u) / 0.08 + 0.2) : 0;
    if (pintuBuka > 0.05) { g.fillStyle = '#17110c'; g.fillRect(756, 134, 64, 298);
      g.fillStyle = '#6d543a'; g.beginPath(); g.moveTo(756, 134); g.lineTo(756 - 52 * pintuBuka, 162);
      g.lineTo(756 - 52 * pintuBuka, 420); g.lineTo(756, 432); g.closePath(); g.fill(); }
    // meja + 3 piring + kursi
    const kursiG = (x, y, s2) => { g.fillStyle = '#6d4f30'; g.fillRect(x - 34 * s2, y - 96 * s2, 68 * s2, 16 * s2);
      g.fillRect(x - 34 * s2, y - 96 * s2, 10 * s2, 96 * s2); g.fillRect(x + 24 * s2, y - 96 * s2, 10 * s2, 96 * s2);
      g.fillRect(x - 38 * s2, y, 76 * s2, 13 * s2);
      g.fillRect(x - 34 * s2, y + 13 * s2, 9 * s2, 62 * s2); g.fillRect(x + 25 * s2, y + 13 * s2, 9 * s2, 62 * s2); };
    kursiG(480, 392, 0.92);                       // kursi ketiga (jauh, tengah)
    g.fillStyle = '#7d5a38'; g.fillRect(238, 408, 484, 26);
    g.fillStyle = '#5d422a'; g.fillRect(262, 434, 22, 112); g.fillRect(676, 434, 22, 112);
    for (const x of [330, 480, 630]) { g.fillStyle = '#e9e2d2'; g.beginPath(); g.ellipse(x, 404, 46, 13, 0, 0, 7); g.fill(); }
    kursiG(330, 486, 1.12); kursiG(630, 486, 1.12); // kursi dekat
    // lampu gantung
    g.strokeStyle = '#10161f'; g.lineWidth = 5; g.beginPath(); g.moveTo(480, 70); g.lineTo(480, 128); g.stroke();
    g.fillStyle = '#2f6a5e'; g.beginPath(); g.moveTo(424, 168); g.lineTo(536, 168); g.lineTo(500, 124); g.lineTo(460, 124); g.closePath(); g.fill();
    g.fillStyle = 'rgba(255,205,130,.85)'; g.beginPath(); g.arc(480, 176, 17, 0, 7); g.fill();
    // posisi Rina menurut fase rekaman
    const lerp = (a, b, t) => a + (b - a) * Math.max(0, Math.min(1, t));
    let rx, ry, dudukR = 0, pegangFoto = 0;
    if (u < 0.22) { rx = 330; ry = 470; dudukR = 1; }                                   // duduk menemani kursi kosong
    else if (u < 0.42) { const t = (u - 0.22) / 0.2; rx = lerp(330, 690, t); ry = lerp(470, 452, t); } // jalan ke lemari
    else if (u < 0.58) { rx = 690; ry = 452; pegangFoto = u > 0.5 ? 1 : 0; }            // ambil foto dari lemari
    else if (u < 0.8) { const t = (u - 0.58) / 0.22; rx = lerp(690, 520, t); ry = lerp(452, 448, t); pegangFoto = 1; } // kembali ke meja
    else { rx = 520; ry = 448; pegangFoto = u < 0.88 ? 1 : 0; }                          // letakkan foto di kursi ketiga
    const jalanF = (u >= 0.22 && u < 0.42) || (u >= 0.58 && u < 0.8);
    const bob = jalanF ? Math.abs(Math.sin((s.t || 0) * 7)) * 7 : 0;
    const kakiAyun = jalanF ? Math.sin((s.t || 0) * 7) * 20 : 0;
    // foto di kursi ketiga sesudah diletakkan
    if (u >= 0.88) { g.fillStyle = '#8a6a4a'; g.fillRect(448, 296, 64, 84);
      g.fillStyle = '#d8cbb2'; g.fillRect(456, 304, 48, 68);
      g.fillStyle = 'rgba(90,80,95,.6)'; g.beginPath(); g.ellipse(480, 332, 15, 18, 0, 0, 7); g.fill();
      g.fillRect(462, 348, 36, 24); }
    // badan Rina: gaun ungu, rambut bob, wajah senyum tipis
    const y0 = ry - bob, skala = dudukR ? 1.18 : 1.3;
    g.strokeStyle = '#14101c'; g.lineWidth = 7; g.lineCap = 'round';
    if (dudukR) { g.strokeStyle = '#5a4a7a'; g.lineWidth = 26;
      g.beginPath(); g.moveTo(rx - 20, y0 + 26); g.lineTo(rx - 26, y0 + 92); g.stroke();
      g.beginPath(); g.moveTo(rx + 20, y0 + 26); g.lineTo(rx + 26, y0 + 92); g.stroke(); }
    else { g.strokeStyle = '#5a4a7a'; g.lineWidth = 25;
      g.beginPath(); g.moveTo(rx - 14, y0 + 34); g.lineTo(rx - 18 + kakiAyun, y0 + 104); g.stroke();
      g.beginPath(); g.moveTo(rx + 14, y0 + 34); g.lineTo(rx + 18 - kakiAyun, y0 + 104); g.stroke(); }
    g.fillStyle = '#8a6fc9'; g.strokeStyle = '#14101c'; g.lineWidth = 6;
    g.beginPath(); g.moveTo(rx - 44 * skala, y0 + 44); g.lineTo(rx + 44 * skala, y0 + 44);
    g.lineTo(rx + 30 * skala, y0 - 62 * skala); g.lineTo(rx - 30 * skala, y0 - 62 * skala); g.closePath(); g.fill(); g.stroke();
    // lengan: ke foto / ke meja / ayun jalan
    g.strokeStyle = '#8a6fc9'; g.lineWidth = 21;
    const ayun = jalanF ? Math.sin((s.t || 0) * 7) * 16 : 0;
    g.beginPath(); g.moveTo(rx - 32, y0 - 48); g.lineTo(rx - 52 + ayun, y0 + 16); g.stroke();
    g.beginPath(); g.moveTo(rx + 32, y0 - 48);
    g.lineTo(pegangFoto ? rx + 58 : rx + 52 - ayun, pegangFoto ? y0 - 6 : y0 + 16); g.stroke();
    if (pegangFoto) { g.fillStyle = '#8a6a4a'; g.fillRect(rx + 44, y0 - 84, 62, 82);
      g.fillStyle = '#d8cbb2'; g.fillRect(rx + 52, y0 - 76, 46, 66);
      g.fillStyle = 'rgba(90,80,95,.6)'; g.beginPath(); g.ellipse(rx + 75, y0 - 50, 14, 17, 0, 0, 7); g.fill();
      g.fillRect(rx + 58, y0 - 34, 34, 24); }
    // kepala + bob feminin
    g.fillStyle = '#2a1e2e'; g.beginPath(); g.ellipse(rx, y0 - 104 * skala, 47, 56, 0, 0, 7); g.fill();
    g.fillStyle = '#f2cfae'; g.beginPath(); g.ellipse(rx, y0 - 100 * skala, 36, 42, 0, 0, 7); g.fill();
    g.fillStyle = '#2a1e2e'; g.beginPath(); g.ellipse(rx, y0 - 132 * skala, 40, 24, 0, Math.PI, 0); g.fill();
    g.fillRect(rx - 47, y0 - 132 * skala, 13, 62); g.fillRect(rx + 34, y0 - 132 * skala, 13, 62);
    g.fillStyle = '#14101c';
    g.beginPath(); g.arc(rx - 13, y0 - 102 * skala, 4, 0, 7); g.arc(rx + 13, y0 - 102 * skala, 4, 0, 7); g.fill();
    g.strokeStyle = '#a85a62'; g.lineWidth = 4;
    g.beginPath(); g.arc(rx, y0 - 84 * skala, 11, 0.25, Math.PI - 0.25); g.stroke();
    // perbesaran foto (zoom rekaman): bingkai besar buram di tengah layar
    if (zoom > 0.02) { const zw = 300 * zoom, zh = 400 * zoom, zx = 480 - zw / 2, zy = 330 - zh / 2;
      g.fillStyle = 'rgba(10,14,22,.55)'; g.fillRect(0, 0, W, Hh);
      g.fillStyle = '#8a6a4a'; g.fillRect(zx, zy, zw, zh);
      g.fillStyle = '#d8cbb2'; g.fillRect(zx + zw * 0.09, zy + zh * 0.07, zw * 0.82, zh * 0.8);
      g.fillStyle = 'rgba(90,80,95,.55)'; g.beginPath(); g.ellipse(480, zy + zh * 0.4, zw * 0.2, zh * 0.17, 0, 0, 7); g.fill();
      g.fillRect(480 - zw * 0.24, zy + zh * 0.55, zw * 0.48, zh * 0.32);
      g.fillStyle = 'rgba(240,232,214,.5)';
      for (let i = 0; i < 6; i++) g.fillRect(zx + zw * 0.09, zy + zh * (0.12 + i * 0.13), zw * 0.82, zh * 0.045); }
    // HUD CCTV: REC berkedip, jam, garis pindai, tanda lisensi
    const kedip = Math.floor((s.t || 0) * 1.4) % 2 === 0;
    if (kedip) { g.fillStyle = '#ff3a2a'; g.beginPath(); g.arc(58, 52, 15, 0, 7); g.fill(); }
    g.fillStyle = '#fff3d6'; g.font = '40px Lilita'; g.textAlign = 'left'; g.textBaseline = 'middle';
    g.fillText('REC 23:47', 88, 54);
    g.textAlign = 'right'; g.fillText('CAM 01', 910, 54);
    g.fillStyle = 'rgba(190,220,245,.07)';
    for (let y = 0; y < Hh; y += 6) g.fillRect(0, y, W, 2);
    tanda(g, 480, 632, 26, '#cfe0f2', 520);
    cctvTex.needsUpdate = true;
  };
  tiap((s) => { gambarCCTV(s);
    const pagi = s.pagi || 0;
    if (pagi !== gambarCCTV._pagi) { gambarCCTV._pagi = pagi;
      for (const j of jendelaList) { const c = j.tex.image.getContext('2d');
        const gr = c.createLinearGradient(0, 0, 0, 640);
        if (pagi) { gr.addColorStop(0, '#9fd0f2'); gr.addColorStop(1, '#f8e7bc'); }
        else { gr.addColorStop(0, '#16224e'); gr.addColorStop(1, '#33509a'); }
        c.fillStyle = gr; c.fillRect(0, 0, 520, 640);
        c.fillStyle = pagi ? '#fff0a0' : '#f4ecd2';
        c.beginPath(); c.arc(392, 128, pagi ? 58 : 52, 0, 7); c.fill();
        if (!pagi) { c.fillStyle = '#fff8e0';
          for (let i = 0; i < 42; i++) { c.globalAlpha = 0.35 + (i % 5) * 0.13;
            c.fillRect((i * 137) % 500 + 10, (i * 89) % 560 + 20, 4, 4); }
          c.globalAlpha = 1; }
        j.mat.emissive.set(pagi ? '#cfe4f5' : '#5a76b8');
        j.mat.emissiveIntensity = pagi ? 0.55 : 0.85;
        j.tex.needsUpdate = true; } } });

  const mc = pr('mejaCCTV');
  add(bx(1.5, 0.06, 0.72, 1.2, 0.015), kayuTua, 0, 0.72, 0, mc);
  for (const a of [-1, 1]) for (const b of [-1, 1]) add(bx(0.06, 0.7, 0.06, 1), kayuTua, a * 0.66, 0.36, b * 0.3, mc);
  add(bx(0.34, 0.05, 0.24, 1.2, 0.01), gelap, 0.18, 0.78, 0.05, mc);            // alas monitor
  add(bx(0.09, 0.42, 0.07, 1), gelap, 0.18, 1.0, -0.02, mc);                    // tiang monitor
  add(bx(1.24, 0.82, 0.05, 1.1, 0.015), gelap, 0.18, 1.42, -0.05, mc);          // bingkai monitor
  const layarM = new THREE.MeshStandardMaterial({ roughness: 0.22, emissive: '#ffffff', emissiveIntensity: 0.62, emissiveMap: cctvTex, map: cctvTex });
  add(pl(1.14, 0.74), layarM, 0.18, 1.42, -0.02, mc);
  add(bx(0.62, 0.03, 0.22, 1.1, 0.01), gelap, -0.28, 0.77, 0.16, mc);           // keyboard
  add(sp(0.045, 14), gelap, -0.68, 0.78, 0.2, mc);                              // mouse
  add(bx(0.3, 0.42, 0.55, 1.2, 0.02), gelap, 0.62, 0.42, -0.02, mc);            // CPU
  gab(mc);

  // dekorasi kecil penyamar kamera tersembunyi di sudut tinggi ruang makan
  { const g = G(-2.82, 2.34, -10.42);
    add(bx(0.42, 0.05, 0.3, 1), kayuTua, 0, 0, 0, g);
    add(cy(0.09, 0.07, 0.14, 16), S('', '#b85a3a', 0.7), -0.12, 0.1, 0.02, g);
    for (let i = 0; i < 6; i++) add(sp(0.09, 12), S('plester', i % 2 ? '#3f7a44' : '#4f8a4c', 0.95), -0.12 + Math.cos(i) * 0.09, 0.24 + (i % 3) * 0.07, 0.02 + Math.sin(i) * 0.07, g);
    add(bx(0.16, 0.22, 0.05, 1), S('', '#8a6a4a', 0.7), 0.13, 0.14, -0.04, g, [0, 0.2, 0]);
    gab(g); }
  // kamera CCTV kecil tersembunyi di sudut tinggi dekat langit-langit, di balik dekorasi
  const cc = pr('kameraCCTV');
  add(bx(0.17, 0.14, 0.26, 1.2, 0.02), gelap, 0, 0, 0, cc);
  add(cy(0.05, 0.06, 0.08, 20), S('', '#101820', 0.25), 0, 0, 0.16, cc, [Math.PI / 2, 0, 0]);
  add(sp(0.02, 10), S('', '#ff3a2a', 0.3, { em: '#ff2a1a', ei: 1.6 }), 0.06, 0.05, 0.14, cc);
  gab(cc);

  // foto lama di kursi ketiga (properti 3D, sosok buram)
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


  // ---------- kotak kayu tua: foto lama, gelang kecil, surat menguning ----------
  const kk = pr('kotakKayu');
  add(bx(0.62, 0.3, 0.44, 1.3, 0.02), kayuTua, 0, 0.15, 0, kk);
  add(bx(0.62, 0.05, 0.44, 1.2, 0.01), kayu, 0, 0.32, -0.3, kk, [-1.15, 0, 0]);
  add(bx(0.3, 0.38, 0.03, 1.1, 0.01), S('', '#d8cbb2', 0.8), -0.12, 0.42, 0.02, kk, [-0.25, 0.15, 0]);
  add(bx(0.26, 0.34, 0.03, 1.1, 0.01), S('', '#cbb894', 0.8), 0.14, 0.4, -0.04, kk, [-0.2, -0.2, 0]);
  add(cy(0.09, 0.09, 0.025, 26), S('', '#f2b83a', 0.3), 0.18, 0.34, 0.13, kk, [1.2, 0, 0]);
  add(bx(0.24, 0.03, 0.32, 1.1, 0.01), S('', '#e8d9ae', 0.85), -0.16, 0.33, 0.12, kk, [0, 0.3, 0]);
  gab(kk);
  // bingkai foto pernikahan di meja monitor (tanggal 2024)
  const bn = pr('bingkaiNikah');
  add(bx(0.34, 0.44, 0.035, 1.2, 0.01), S('', '#5a4a7a', 0.6), 0, 0.22, 0, bn);
  add(pl(0.27, 0.37), new THREE.MeshStandardMaterial({ roughness: 0.8, map: cv(300, 410, (g) => {
    g.fillStyle = '#f2e4ee'; g.fillRect(0, 0, 300, 410);
    g.fillStyle = '#2e4a7a'; g.beginPath(); g.ellipse(105, 165, 42, 52, 0, 0, 7); g.fill(); g.fillRect(58, 215, 94, 130);
    g.fillStyle = '#8a6fc9'; g.beginPath(); g.ellipse(198, 165, 42, 52, 0, 0, 7); g.fill(); g.fillRect(151, 215, 94, 130);
    g.fillStyle = '#8a4a2c'; g.font = 'bold 40px sans-serif'; g.textAlign = 'center'; g.fillText('2024', 150, 392);
    tanda(g, 150, 352, 20, '#6a5138', 250);
  }) }), 0, 0.22, 0.025, bn);
  gab(bn);
  // kertas kecil terjatuh dekat kaki meja
  const kj = pr('kertasJatuh');
  add(pl(0.3, 0.4), new THREE.MeshStandardMaterial({ roughness: 0.85, map: cv(300, 400, (g) => {
    g.fillStyle = '#fffaf0'; g.fillRect(0, 0, 300, 400);
    g.fillStyle = '#2a2438'; g.font = 'bold 34px sans-serif'; g.textAlign = 'center';
    g.fillText('JANGAN', 150, 110); g.fillText('LUPAKAN', 150, 165);
    g.fillStyle = '#c9342c'; g.fillText('JANJIKU.', 150, 220);
    tanda(g, 150, 372, 22, '#6a5138', 250);
  }) }), 0, 0.012, 0, kj, [-Math.PI / 2, 0, 0.4]);
  gab(kj);
  // gelas air di meja keluarga
  const ga = pr('gelasMeja');
  add(cy(0.05, 0.042, 0.15, 20), S('', '#cfe4ee', 0.15, { tr: 0.5 }), 0, 0.075, 0, ga);
  add(cy(0.044, 0.04, 0.1, 20), S('', '#7ab8e8', 0.2, { tr: 0.65 }), 0, 0.055, 0, ga);
  gab(ga);

  // partisi rak buku: memisahkan sudut monitor (foreground kanan) dari ruang makan,
  // supaya Arman menonton rekaman di ruang terpisah dan Rina hanya ada di layar.
  { const g = G(2.25, 0, -6.18);
    add(bx(2.5, 2.24, 0.1, 1.3, 0.02), kayuTua, 0, 1.12, 0, g);
    for (let r = 0; r < 4; r++) { add(bx(2.34, 0.05, 0.3, 1), kayu, 0, 0.32 + r * 0.52, 0.12, g);
      for (let i = 0; i < 9; i++) add(bx(0.09, 0.34, 0.2, 1), S('', ['#8a4a52', '#4a6a8a', '#c9a23a', '#5f7a6e', '#7a5a9a'][ (i + r) % 5 ], 0.8), -1.0 + i * 0.24, 0.52 + r * 0.52, 0.12, g, [0, 0, i === 8 ? 0.16 : 0]); }
    add(pl(0.62, 0.44), papan('KELUARGA', 640, 460, '#fffaf0', '#7a4a6a', 84), -0.72, 2.02, 0.07, g);
    gab(g); }

  // sofa ruang keluarga foreground kiri + tanaman (tidak menutup tokoh: di tepi)
  { const g = G(-2.05, 0, -4.15); g.rotation.y = 0.42; const c = S('plester', '#5a6a8a', 0.95);
    add(bx(1.7, 0.28, 0.78, 1.4, 0.06), c, 0, 0.22, 0, g);
    add(bx(1.7, 0.6, 0.2, 1.4, 0.07), c, 0, 0.6, -0.32, g, [-0.1, 0, 0]);
    for (const s of [-1, 1]) add(bx(0.2, 0.48, 0.78, 1.4, 0.07), c, s * 0.85, 0.36, 0, g);
    gab(g); }

  // uap makanan tipis di atas meja
  const uap = [];
  for (let i = 0; i < 4; i++) {
    const m = add(sp(0.07, 16), new THREE.MeshStandardMaterial({ color: '#ffffff', transparent: true, opacity: 0.08, roughness: 1, depthWrite: false }), -0.35 + i * 0.35, 1.05, -8.3);
    m.userData.ndSkip = true; m.castShadow = false; uap.push([m, i]);
  }
  tiap((s) => { const t = s.t || 0;
    uap.forEach(([m, i]) => { const u = ((t * 0.35 + i / 4) % 1);
      m.position.set(-0.35 + i * 0.35 + 0.05 * Math.sin(t * 1.6 + i * 2), 0.98 + u * 0.5, -8.3);
      const sc = 0.3 + u * 0.7; m.scale.set(sc, sc * 1.3, sc);
      m.material.opacity = 0.07 * Math.sin(Math.PI * Math.min(1, u * 1.15)); });
  });
  return A.selesai();
}
