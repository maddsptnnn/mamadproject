// world.js: gang kampung pagi, warung Ibu (kiri depan) vs warung rival (kanan belakang).
// Set ramping buatan sendiri (bukan kampung() penuh) supaya render CPU di mesin ini sanggup;
// semua benda bertulisan memuat tanda KISALORA ANIMATION (papan()/tanda()).
import * as THREE from './lib/three.module.js';
import { alat, muatTekstur } from './world-tools.js';
import { bubut } from './smooth-tools.js';
import { Pen, pasfoto } from './toon.js';
export { muatTekstur };

const IBU = { cloth: '#c65a3a', pant: '#4a2f2a', skin: '#e2a878', hat: 'none', h0: 'sanggulRendah', h1: 'rambut', hb: 'rambutB', rb: 'J', hair: '#6a574c', bx: 'blusIbu', apron: '#f6ead2', mid: 'batikRok', seed: 5 };

export function bangun(scene) {
  const A = alat(scene), { S, add, bx, cy, sp, prof, pl, G, gab, papan, cv, tanda, lantai, pohon, semak, jendela, tiap, krom, hitam, pr } = A;
  const kayu = S('kayu', '#e8c898', 0.75), kayuTua = S('kayu', '#b98a5c', 0.8), genteng = S('genteng', '#ffffff', 0.9, { ns: 1.2 });

  // tanah: gang paving hangat, rumput di sisi, selokan kecil
  lantai(-30, 30, -60, 14, S('rumput', '#cdd8a8', 1, { ns: 1.3 }), 2.6, -0.03);
  lantai(-2.1, 2.1, -40, 12, S('paving', '#f0e2cc', 0.95, { ns: 0.65 }), 3.2, 0, 1);
  lantai(-3.4, -2.1, -30, 10, S('beton', '#e6d6bc', 0.95), 1.8, 0.02);
  lantai(2.1, 3.6, -30, 10, S('beton', '#e6d6bc', 0.95), 1.8, 0.02);

  // rumah latar: dinding plester warna hangat, atap genteng, jendela
  const rumah = (x, z, ry, cat, w = 5) => { const g = G(x, 0, z); g.rotation.y = ry;
    add(bx(w, 2.8, 4.4, 3), S('plester', cat, 0.92), 0, 1.4, -2.2, g);
    add(prof([[-4.4, 2.8], [0, 2.8], [-2.2, 3.95]], w - 0.1, 0, [], 3), S('plester', cat, 0.92), 0, 0, 0, g);
    for (const s of [-1, 1]) add(bx(w + 0.8, 0.09, 2.9, 1.7), genteng, 0, 3.32, -2.2 + s * 1.28, g, [s * 0.44, 0, 0]);
    add(bx(0.95, 2.05, 0.08, 1.2), kayuTua, -w * 0.24, 1.05, 0.03, g);
    jendela(g, w * 0.24, 1.6, 0.02, 1.15, 1.0);
    add(bx(w + 0.4, 0.07, 1.5, 1.7), genteng, 0, 2.5, 0.7, g, [0.22, 0, 0]);
    gab(g); };
  rumah(-4.6, -6.5, Math.PI / 2, '#f0dfb8'); rumah(-4.6, -13, Math.PI / 2, '#e6c9a8');
  rumah(4.9, -5.5, -Math.PI / 2, '#cfe0d8'); rumah(4.9, -14.5, -Math.PI / 2, '#f2d8b8');
  rumah(-1.5, -20, 0.12, '#efc39a', 6); rumah(3.8, -21, -0.1, '#dbe0b0', 5);
  pohon(-3.5, -16.5, 1.05, 3); pohon(3.9, -18.5, 1.15, 7);
  semak(-2.9, -3.4, 0.8, 2, undefined, { bunga: 1 }); semak(3.0, -4.2, 0.85, 5, undefined, { bunga: 0 });
  semak(-3.0, -10.5, 0.9, 8, undefined, { bunga: 1 }); semak(3.1, -9.0, 0.8, 4, undefined, { bunga: 1 });

  // ---------- warung Ibu (kiri): meja kayu, atap seng miring, rak bumbu, panci soto, buku biru ----------
  const wi = G(-1.05, 0, -6.7);
  add(bx(2.3, 0.08, 0.75, 1.4, 0.015), kayu, 0, 0.84, 0.25, wi);                    // daun meja
  add(bx(2.2, 0.74, 0.62, 1.6, 0.02), kayuTua, 0, 0.4, 0.22, wi);                  // badan meja
  for (let i = 0; i < 5; i++) add(bx(0.05, 0.68, 0.03, 1), kayu, -0.88 + i * 0.44, 0.4, 0.545, wi);
  for (const sx of [-1, 1]) { add(cy(0.045, 0.05, 2.55, 12), kayuTua, sx * 1.18, 1.27, 0.55, wi); add(cy(0.045, 0.05, 2.55, 12), kayuTua, sx * 1.18, 1.27, -0.85, wi); }
  add(bx(2.85, 0.06, 1.95, 1.6), S('seng', '#c87a5a', 0.55, { m: 0.25 }), 0, 2.62, -0.12, wi, [0.16, 0, 0]); // atap
  add(bx(2.1, 1.5, 0.06, 2), S('plester', '#f6e8cc', 0.95), 0, 1.55, -0.92, wi);    // dinding belakang
  for (const y of [1.28, 1.72]) add(bx(1.9, 0.045, 0.3, 1.2), kayu, 0, y, -0.74, wi); // rak
  const jarC = ['#d8453a', '#f0c23a', '#3f9f5a', '#e88a3a', '#7a4a9a', '#3f7fcf'];
  jarC.forEach((c, i) => { add(bubut([[0.001, 0], [0.055, 0], [0.065, 0.05], [0.06, 0.14], [0.045, 0.17], [0.045, 0.19]]), S('', c, 0.35), -0.78 + i * 0.31, 1.75, -0.74, wi);
    add(bubut([[0.001, 0], [0.045, 0], [0.055, 0.04], [0.05, 0.11], [0.04, 0.14]]), S('', jarC[(i + 3) % 6], 0.35), -0.7 + i * 0.29, 1.31, -0.74, wi); });
  // panci soto besar di meja (kiri), kuah kuning, tutup miring
  add(bubut([[0.001, 0], [0.2, 0], [0.27, 0.06], [0.29, 0.2], [0.27, 0.3], [0.29, 0.32]]), krom, -0.2, 0.88, 0.28, wi);
  add(cy(0.255, 0.255, 0.02, 40), S('', '#f2b83a', 0.25), -0.2, 1.18, 0.28, wi);
  add(bubut([[0.001, 0.05], [0.16, 0.045], [0.27, 0.01], [0.29, 0]]), krom, 0.14, 0.94, 0.52, wi, [0.5, 0, 0.35]);
  // mangkuk + gelas teh di meja
  for (const [mx, mz] of [[-0.35, 0.42], [-0.62, 0.18]]) add(bubut([[0.001, 0], [0.05, 0], [0.1, 0.03], [0.12, 0.08], [0.115, 0.09]]), S('', '#fffaf0', 0.3), mx, 0.88, mz, wi);
  add(bubut([[0.001, 0], [0.04, 0], [0.045, 0.1], [0.05, 0.13]]), S('', '#c97a2e', 0.2, { tr: 0.75 }), -0.08, 0.88, 0.48, wi);
  gab(wi);
  add(pl(1.35, 0.34), papan('WARUNG IBU LASTRI', 1024, 256, '#8a4a2c', '#fff3d6', 112, { tepi: '#f2c98a' }), 0.22, 2.28, 0.62, wi);
  // buku biru di ujung kanan meja (label + tanda lisensi)
  const buku = G(0.72, 0.88, 0.42, wi); buku.rotation.y = -0.35;
  add(bx(0.34, 0.045, 0.46, 1, 0.008), S('', '#2456a8', 0.55), 0, 0.023, 0, buku);
  add(bx(0.32, 0.038, 0.44, 1, 0.006), S('', '#fffaf0', 0.8), 0.012, 0.026, 0, buku);
  add(pl(0.26, 0.34), new THREE.MeshStandardMaterial({ roughness: 0.6, map: cv(320, 420, (g) => {
    g.fillStyle = '#2456a8'; g.fillRect(0, 0, 320, 420); g.fillStyle = '#fff3d6'; g.fillRect(45, 60, 230, 150);
    g.fillStyle = '#8a4a2c'; g.textAlign = 'center'; g.font = '64px Lilita'; g.fillText('RESEP', 160, 130); g.font = '44px Lilita'; g.fillText('IBU', 160, 182);
    g.strokeStyle = 'rgba(255,243,214,.7)'; g.lineWidth = 5; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(60, 262 + i * 34); g.lineTo(260, 262 + i * 34); g.stroke(); }
    tanda(g, 160, 398, 21, '#fff3d6', 280); }) }), 0, 0.052, 0, buku, [-Math.PI / 2, 0, 0]);
  // bangku pelanggan + pot tanaman depan warung Ibu
  for (const bx_ of [-0.75, 0.05]) { add(bx(0.62, 0.06, 0.34, 1.2, 0.015), kayu, bx_, 0.46, 1.15, wi);
    for (const a of [-1, 1]) add(bx(0.07, 0.44, 0.3, 1), kayuTua, bx_ + a * 0.24, 0.22, 1.15, wi); }
  add(bubut([[0.001, 0], [0.16, 0], [0.2, 0.1], [0.23, 0.34], [0.25, 0.38]]), S('plester', '#c96a44', 0.85), -1.45, 0, 0.95, wi);
  semak(-2.5, -5.75, 0.62, 11, undefined, { bunga: 1 });

  // ---------- warung rival (kanan belakang): hijau-putih modern + banner besar ----------
  const wr = G(1.36, 0, -12.3); wr.rotation.y = -0.14;
  add(bx(2.7, 0.08, 0.8, 1.4, 0.015), S('', '#f4f6f2', 0.5), 0, 0.98, 0.3, wr);
  add(bx(2.6, 0.9, 0.68, 1.6, 0.02), S('plester', '#2f8f5a', 0.7), 0, 0.48, 0.26, wr);
  add(bx(2.6, 0.34, 0.03, 1), S('', '#f4f6f2', 0.6), 0, 0.62, 0.615, wr);
  for (const sx of [-1, 1]) { add(cy(0.04, 0.045, 3.5, 12), S('', '#d8e2da', 0.4, { m: 0.5 }), sx * 1.45, 1.75, 0.62, wr); add(cy(0.04, 0.045, 3.5, 12), S('', '#d8e2da', 0.4, { m: 0.5 }), sx * 1.45, 1.75, -0.8, wr); }
  add(bx(3.3, 0.06, 2.0, 1.6), S('seng', '#3fae6a', 0.5, { m: 0.25 }), 0, 3.55, -0.05, wr, [0.13, 0, 0]);
  add(bx(2.6, 1.7, 0.06, 2), S('plester', '#eef4ea', 0.9), 0, 1.75, -0.85, wr);
  for (let i = 0; i < 4; i++) add(bubut([[0.001, 0], [0.05, 0], [0.06, 0.12], [0.045, 0.16]]), S('', jarC[i], 0.35), -0.9 + i * 0.55, 1.02, 0.18, wr);
  gab(wr);
  // banner: potret Ibu (pasfoto dari tokohnya) + tulisan besar + tanda lisensi, bergelombang tertiup angin
  const bannerTex = cv(1400, 470, (g) => {
    g.fillStyle = '#fff8e8'; g.fillRect(0, 0, 1400, 470);
    g.fillStyle = '#2f8f5a'; g.fillRect(0, 0, 1400, 54); g.fillRect(0, 416, 1400, 54);
    pasfoto(new Pen(g), IBU, 1175, 235, 390, 350, 0.95, 10, '#ffe9c4');
    g.textAlign = 'center'; g.fillStyle = '#c9342c'; g.font = '138px Lilita';
    g.fillText('SOTO IBU', 600, 185); g.fillText('LASTRI ASLI!', 600, 335);
    tanda(g, 600, 448, 30, '#fff8e8', 700);
  });
  const bannerGeo = new THREE.PlaneGeometry(2.95, 1.0, 28, 6);
  const banner = new THREE.Mesh(bannerGeo, new THREE.MeshStandardMaterial({ map: bannerTex, roughness: 0.65, side: THREE.DoubleSide }));
  banner.position.set(0, 2.78, 0.66); banner.castShadow = true; wr.add(banner);
  const bPos = bannerGeo.attributes.position, bBase = bPos.array.slice();


  // papan menu tulisan tangan di depan warung rival (motif misteri: tulisan almarhum Bapak)
  const menu = G(2.55, 0, -10.9); menu.rotation.y = -0.32;
  for (const sx of [-1, 1]) add(cy(0.035, 0.04, 1.5, 10), kayuTua, sx * 0.42, 0.75, 0, menu);
  add(bx(1.0, 1.15, 0.05, 1.2), kayuTua, 0, 1.32, 0, menu);
  gab(menu);
  add(pl(0.92, 1.07), new THREE.MeshStandardMaterial({ roughness: 0.7, map: cv(640, 740, (g) => {
    g.fillStyle = '#fff8e8'; g.fillRect(0, 0, 640, 740);
    g.strokeStyle = '#2f8f5a'; g.lineWidth = 14; g.strokeRect(18, 18, 604, 704);
    g.fillStyle = '#2456a8'; g.textAlign = 'center';
    g.font = 'italic bold 92px Georgia'; g.fillText('Menu', 320, 128);
    g.font = 'italic 58px Georgia'; g.textAlign = 'left';
    const rows = [['Soto Ayam', '15rb'], ['Soto Daging', '20rb'], ['Es Teh', '5rb'], ['Kerupuk', '2rb']];
    rows.forEach((r, i) => { const y = 248 + i * 104;
      g.fillText(r[0], 62, y); g.textAlign = 'right'; g.fillText(r[1], 578, y); g.textAlign = 'left';
      g.strokeStyle = 'rgba(36,86,168,.45)'; g.lineWidth = 4; g.setLineDash([2, 10]);
      g.beginPath(); g.moveTo(66, y + 26); g.lineTo(574, y + 26); g.stroke(); g.setLineDash([]); });
    tanda(g, 320, 700, 26, '#8a6a4a', 460); }) }), 0, 1.32, 0.035, menu);
  // bangku + meja kecil pelanggan warung rival, mangkuk di atasnya
  for (const [tx, tz] of [[0.55, -10.6], [1.75, -10.35]]) {
    add(bx(0.85, 0.05, 0.6, 1.2), S('', '#f4f6f2', 0.5), tx, 0.72, tz);
    for (const a of [-1, 1]) add(bx(0.06, 0.7, 0.5, 1), S('', '#2f8f5a', 0.7), tx + a * 0.34, 0.36, tz);
    add(bubut([[0.001, 0], [0.05, 0], [0.1, 0.03], [0.12, 0.08], [0.115, 0.09]]), S('', '#fffaf0', 0.3), tx - 0.18, 0.75, tz);
    add(cy(0.115, 0.115, 0.015, 32), S('', '#f2b83a', 0.25), tx - 0.18, 0.83, tz);
    add(bubut([[0.001, 0], [0.04, 0], [0.045, 0.1], [0.05, 0.13]]), S('', '#c97a2e', 0.2, { tr: 0.75 }), tx + 0.22, 0.75, tz + 0.1);
    for (const a of [-1, 1]) add(cy(0.17, 0.15, 0.46, 18), S('', '#3fae6a', 0.6), tx + a * 0.62, 0.23, tz);
  }
  // papan harga kecil warung Ibu
  const ph = G(-2.35, 0, -5.35); ph.rotation.y = 0.3;
  for (const sx of [-1, 1]) add(cy(0.03, 0.035, 1.05, 10), kayuTua, sx * 0.3, 0.52, 0, ph);
  gab(ph);
  add(pl(0.72, 0.6), papan('SOTO 12RB', 640, 520, '#8a4a2c', '#fff3d6', 120, { tepi: '#f2c98a' }), 0, 1.02, 0.03, ph);


  // poster lomba kuliner kota di tiang gang depan warung Ibu (ditanam sejak awal cerita)
  const poster = G(-2.18, 0, -4.7); poster.rotation.y = 0.34;
  add(cy(0.035, 0.04, 2.3, 10), kayuTua, 0, 1.15, -0.04, poster);
  add(bx(0.94, 1.24, 0.04, 1.2), kayuTua, 0, 1.62, 0, poster);
  gab(poster);
  add(pl(0.86, 1.16), new THREE.MeshStandardMaterial({ roughness: 0.7, map: cv(640, 860, (g) => {
    g.fillStyle = '#fff3d6'; g.fillRect(0, 0, 640, 860);
    g.strokeStyle = '#c9342c'; g.lineWidth = 16; g.strokeRect(20, 20, 600, 820);
    g.textAlign = 'center'; g.fillStyle = '#c9342c'; g.font = '118px Lilita';
    g.fillText('LOMBA', 320, 168); g.fillText('KULINER', 320, 292); g.fillText('KOTA', 320, 416);
    g.fillStyle = '#2456a8'; g.font = '84px Lilita'; g.fillText('BESOK!', 320, 548);
    g.fillStyle = '#f2b83a'; g.beginPath(); g.arc(320, 668, 62, 0, 7); g.fill();
    g.fillStyle = '#8a4a2c'; g.font = '76px Lilita'; g.fillText('1', 320, 694);
    tanda(g, 320, 806, 27, '#8a6a4a', 470); }) }), 0, 1.62, 0.03, poster);

  // jemuran + kabel melintasi gang (hidup, latar)
  const jm = G(-2.6, 0, -12.5);
  for (const s of [-1, 1]) add(cy(0.03, 0.035, 2.1, 10), kayuTua, s * 1.1, 1.05, 0, jm);
  add(cy(0.008, 0.008, 2.2, 6), hitam, 0, 2.05, 0, jm, [0, 0, Math.PI / 2]);
  ['#e8564a', '#f2efe6', '#4a8fd0', '#f0c23a'].forEach((c, i) => add(pl(0.42, 0.58), S('plester', c, 0.95, { ds: 1 }), -0.78 + i * 0.52, 1.72, 0, jm, [0, 0.15 * (i % 2 ? 1 : -1), 0]));
  gab(jm);

  // uap soto: bola tembus pandang naik bergantian dari panci Ibu
  const uap = [];
  for (let i = 0; i < 5; i++) { const m = add(sp(0.09, 18), new THREE.MeshStandardMaterial({ color: '#ffffff', transparent: true, opacity: 0.16, roughness: 1, depthWrite: false }), -1.25, 1.45, -6.42);
    m.userData.ndSkip = true; m.castShadow = false; uap.push(m); }

  pr('bannerTurun');
  tiap((s) => { const t = s.t || 0;
    const bt = (s.p && s.p.bannerTurun && s.p.bannerTurun.s) || 0;
    banner.position.y = 2.78 - 1.62 * bt; banner.rotation.x = 0.55 * bt; banner.scale.y = 1 - 0.55 * bt;
    for (let i = 0; i < bPos.count; i++) { const x = bBase[i * 3], y = bBase[i * 3 + 1];
      bPos.setZ(i, 0.045 * Math.sin(x * 2.6 - t * 3.6) * (0.35 + 0.65 * Math.abs(x) / 1.75) + 0.02 * Math.sin(y * 5 + t * 2.7)); }
    bPos.needsUpdate = true; bannerGeo.computeVertexNormals();
    uap.forEach((m, i) => { const u = ((t * 0.42 + i / 5) % 1);
      m.position.set(-1.25 + 0.07 * Math.sin(t * 1.7 + i * 2.1) + u * 0.13, 1.3 + u * 0.75, -6.42 + 0.03 * Math.cos(t * 1.3 + i));
      const sc = 0.32 + u * 0.85; m.scale.set(sc, sc * 1.25, sc); m.material.opacity = 0.13 * Math.sin(Math.PI * Math.min(1, u * 1.15)); });
  });
  return A.selesai();
}
