// world.js: arena lomba kuliner kota pagi hari. Panggung + backdrop di belakang,
// meja peserta Ibu (kiri) dan warung sebelah (kanan) berdekatan, peserta lain
// di sisi-sisi, penonton di depan samping. Semua benda bertulisan memuat
// tanda KISALORA ANIMATION (papan()/tanda()).
import * as THREE from './lib/three.module.js';
import { alat, muatTekstur } from './world-tools.js';
import { bubut } from './smooth-tools.js';
export { muatTekstur };

export function bangun(scene) {
  const A = alat(scene), { S, add, bx, cy, sp, prof, pl, G, gab, papan, cv, tanda, lantai, pohon, semak, jendela, tiap, krom } = A;
  const kayu = S('kayu', '#e8c898', 0.75), kayuTua = S('kayu', '#b98a5c', 0.8), genteng = S('genteng', '#ffffff', 0.9, { ns: 1.2 });

  lantai(-34, 34, -64, 16, S('rumput', '#cdd8a8', 1, { ns: 1.3 }), 2.6, -0.03);
  lantai(-7.5, 7.5, -30, 12, S('paving', '#f0e2cc', 0.95, { ns: 0.65 }), 3.2, 0, 1);
  lantai(-4.6, 4.6, -14.5, -5.2, S('beton', '#e9d9be', 0.95), 1.8, 0.015);

  const rumah = (x, z, ry, cat, w = 5) => { const g = G(x, 0, z); g.rotation.y = ry;
    add(bx(w, 2.8, 4.4, 3), S('plester', cat, 0.92), 0, 1.4, -2.2, g);
    add(prof([[-4.4, 2.8], [0, 2.8], [-2.2, 3.95]], w - 0.1, 0, [], 3), S('plester', cat, 0.92), 0, 0, 0, g);
    for (const s of [-1, 1]) add(bx(w + 0.8, 0.09, 2.9, 1.7), genteng, 0, 3.32, -2.2 + s * 1.28, g, [s * 0.44, 0, 0]);
    add(bx(0.95, 2.05, 0.08, 1.2), kayuTua, -w * 0.24, 1.05, 0.03, g);
    jendela(g, w * 0.24, 1.6, 0.02, 1.15, 1.0);
    gab(g); };
  rumah(-8.5, -18, Math.PI / 2, '#f0dfb8', 6); rumah(8.5, -18, -Math.PI / 2, '#cfe0d8', 6);
  rumah(-4, -25, 0.1, '#efc39a', 6); rumah(4.5, -26, -0.08, '#dbe0b0', 5);
  pohon(-6.2, -14.5, 1.1, 3); pohon(6.4, -15, 1.15, 7); pohon(-6.8, -8, 0.95, 5); pohon(7, -7.5, 1.0, 9);
  semak(-5.2, -5.6, 0.8, 2, undefined, { bunga: 1 }); semak(5.3, -5.8, 0.85, 5, undefined, { bunga: 0 });

  // panggung + backdrop lomba
  const pg = G(0, 0, -15.2);
  add(bx(7.6, 0.42, 2.6, 1.6), S('kayu', '#c99a68', 0.8), 0, 0.21, 0, pg);
  add(bx(7.6, 0.16, 0.5, 1.2), S('', '#c9342c', 0.7), 0, 0.5, 1.05, pg);
  for (const sx of [-1, 1]) add(cy(0.05, 0.055, 4.6, 12), S('', '#8a6a4a', 0.5, { m: 0.4 }), sx * 3.9, 2.3, -0.9, pg);
  add(bx(8.4, 0.07, 3.2, 1.6), S('seng', '#c94a3a', 0.55, { m: 0.2 }), 0, 4.62, -0.1, pg, [0.1, 0, 0]);
  gab(pg);
  add(pl(7.4, 2.5), new THREE.MeshStandardMaterial({ roughness: 0.7, map: cv(1600, 540, (g) => {
    g.fillStyle = '#fff3d6'; g.fillRect(0, 0, 1600, 540);
    g.fillStyle = '#c9342c'; g.fillRect(0, 0, 1600, 46); g.fillRect(0, 494, 1600, 46);
    g.strokeStyle = '#2456a8'; g.lineWidth = 10; g.strokeRect(34, 70, 1532, 400);
    g.textAlign = 'center'; g.fillStyle = '#c9342c'; g.font = '170px Lilita';
    g.fillText('LOMBA KULINER', 800, 238);
    g.fillStyle = '#2456a8'; g.font = '150px Lilita'; g.fillText('KOTA', 800, 400);
    g.fillStyle = '#f2b83a'; g.beginPath(); g.arc(150, 270, 78, 0, 7); g.fill(); g.beginPath(); g.arc(1450, 270, 78, 0, 7); g.fill();
    g.fillStyle = '#8a4a2c'; g.font = '96px Lilita'; g.fillText('1', 150, 304); g.fillText('1', 1450, 304);
    tanda(g, 800, 528, 30, '#fff3d6', 700); }) }), 0, 3.55, -16.05);

  const bunting = (x0, z0, x1, z1, y) => {
    const cols = ['#e8564a', '#f0c23a', '#3f9f5a', '#4a8fd0', '#c95a7a'];
    for (let i = 0; i <= 14; i++) { const u = i / 14, x = x0 + (x1 - x0) * u, z = z0 + (z1 - z0) * u;
      const sag = Math.sin(u * Math.PI) * 0.35;
      add(pl(0.22, 0.3), S('plester', cols[i % 5], 0.95, { ds: 1 }), x, y - sag - 0.2, z, undefined, [0, Math.atan2(x1 - x0, z1 - z0) + Math.PI / 2, 0]); } };
  bunting(-5.4, -12.6, 5.4, -12.6, 4.35);

  // meja peserta
  const jarC = ['#d8453a', '#f0c23a', '#3f9f5a', '#e88a3a', '#7a4a9a', '#3f7fcf'];
  const mejaPeserta = (x, z, ry, warna, nama, sub) => {
    const g = G(x, 0, z); g.rotation.y = ry;
    add(bx(2.5, 0.08, 0.85, 1.4, 0.015), kayu, 0, 0.86, 0.3, g);
    add(bx(2.4, 0.78, 0.7, 1.6, 0.02), S('plester', warna, 0.8), 0, 0.42, 0.26, g);
    add(bx(2.4, 0.3, 0.03, 1), S('', '#fffaf0', 0.7), 0, 0.6, 0.625, g);
    for (const sx of [-1, 1]) { add(cy(0.04, 0.045, 2.7, 12), kayuTua, sx * 1.32, 1.35, 0.62, g); add(cy(0.04, 0.045, 2.7, 12), kayuTua, sx * 1.32, 1.35, -0.75, g); }
    add(bx(3.0, 0.06, 1.9, 1.6), S('seng', warna, 0.55, { m: 0.25 }), 0, 2.78, -0.05, g, [0.15, 0, 0]);
    add(bubut([[0.001, 0], [0.2, 0], [0.27, 0.06], [0.29, 0.2], [0.27, 0.3], [0.29, 0.32]]), krom, -0.45, 0.9, 0.32, g);
    add(cy(0.255, 0.255, 0.02, 40), S('', '#f2b83a', 0.25), -0.45, 1.2, 0.32, g);
    add(bubut([[0.001, 0.05], [0.16, 0.045], [0.27, 0.01], [0.29, 0]]), krom, -0.08, 0.96, 0.55, g, [0.5, 0, 0.35]);
    for (const [mx, mz] of [[0.35, 0.45], [0.72, 0.2], [0.05, 0.18]]) {
      add(bubut([[0.001, 0], [0.05, 0], [0.1, 0.03], [0.12, 0.08], [0.115, 0.09]]), S('', '#fffaf0', 0.3), mx, 0.9, mz, g);
      add(cy(0.105, 0.105, 0.015, 32), S('', '#f2b83a', 0.25), mx, 0.975, mz, g); }
    for (let i = 0; i < 4; i++) add(sp(0.045, 16), S('', '#fff6e0', 0.4), 0.95 + (i % 2) * 0.11, 0.945, 0.42 + Math.floor(i / 2) * 0.11, g);
    for (let i = 0; i < 3; i++) add(sp(0.04, 16), S('', '#7bab4c', 0.5), -0.95 + i * 0.1, 0.94, 0.48, g);
    add(bubut([[0.001, 0], [0.09, 0], [0.13, 0.05], [0.12, 0.1]]), S('', '#e8cf96', 0.7), 1.02, 0.9, 0.08, g);
    jarC.forEach((c, i) => add(bubut([[0.001, 0], [0.045, 0], [0.055, 0.04], [0.05, 0.11], [0.04, 0.14]]), S('', jarC[(i + 2) % 6], 0.35), -1.0 + i * 0.17, 0.9, -0.02, g));
    gab(g);
    add(pl(1.35, 0.34), papan(nama, 1024, 256, warna, '#fff3d6', 104, { tepi: '#f2c98a' }), 0, 2.38, 0.68, g);
    if (sub) add(pl(1.15, 0.3), papan(sub, 800, 210, '#fffaf0', '#8a4a2c', 92), 0, 0.6, 0.65, g);
    return g;
  };
  mejaPeserta(-1.75, -8.6, 0.1, '#c65a3a', 'WARUNG IBU LASTRI', 'SOTO AYAM');
  mejaPeserta(1.75, -8.6, -0.1, '#2f8f5a', 'WARUNG SEBELAH', 'SOTO AYAM');
  mejaPeserta(-4.6, -10.6, 0.5, '#4a8fd0', 'DAPUR NUSANTARA', null);
  mejaPeserta(4.6, -10.6, -0.5, '#c95a7a', 'RASA KAMPUNG', null);
  mejaPeserta(-4.9, -7.2, 0.85, '#e8a91c', 'SATE PAK RT', null);
  mejaPeserta(4.9, -7.2, -0.85, '#7a4a9a', 'MIE LEGENDARIS', null);

  const poster = G(-3.4, 0, -12.9); poster.rotation.y = 0.3;
  add(cy(0.035, 0.04, 2.4, 10), kayuTua, 0, 1.2, -0.04, poster);
  add(bx(0.94, 1.24, 0.04, 1.2), kayuTua, 0, 1.66, 0, poster);
  gab(poster);
  add(pl(0.86, 1.16), new THREE.MeshStandardMaterial({ roughness: 0.7, map: cv(640, 860, (g) => {
    g.fillStyle = '#fff3d6'; g.fillRect(0, 0, 640, 860);
    g.strokeStyle = '#c9342c'; g.lineWidth = 16; g.strokeRect(20, 20, 600, 820);
    g.textAlign = 'center'; g.fillStyle = '#c9342c'; g.font = '118px Lilita';
    g.fillText('LOMBA', 320, 168); g.fillText('KULINER', 320, 292); g.fillText('KOTA', 320, 416);
    g.fillStyle = '#2456a8'; g.font = '84px Lilita'; g.fillText('HARI INI!', 320, 548);
    g.fillStyle = '#f2b83a'; g.beginPath(); g.arc(320, 668, 62, 0, 7); g.fill();
    g.fillStyle = '#8a4a2c'; g.font = '76px Lilita'; g.fillText('1', 320, 694);
    tanda(g, 320, 806, 27, '#8a6a4a', 470); }) }), 0, 1.66, 0.03, poster);

  for (const sx of [-1, 1]) for (let r = 0; r < 2; r++) {
    const g = G(sx * (3.6 + r * 0.15), 0, -3.4 - r * 0.85); g.rotation.y = sx * -0.35;
    add(bx(2.6, 0.07, 0.42, 1.2, 0.015), kayu, 0, 0.46 + r * 0.22, 0, g);
    for (const a of [-1, 1]) add(bx(0.08, 0.44 + r * 0.22, 0.36, 1), kayuTua, a * 1.1, (0.44 + r * 0.22) / 2, 0, g);
    gab(g); }


  // gerobak kecil Rudi (seminggu kemudian) + banner lama turun di tanah
  const gb = G(4.35, 0, -6.9); gb.rotation.y = -0.42;
  add(bx(1.7, 0.75, 0.8, 1.4, 0.02), S('plester', '#2f8f5a', 0.8), 0, 0.62, 0, gb);
  add(bx(1.8, 0.07, 0.95, 1.4), kayu, 0, 1.03, 0, gb);
  for (const sx of [-1, 1]) { add(cy(0.035, 0.04, 1.5, 10), kayuTua, sx * 0.82, 1.75, 0.38, gb); add(cy(0.035, 0.04, 1.5, 10), kayuTua, sx * 0.82, 1.75, -0.38, gb);
    add(cy(0.3, 0.3, 0.07, 24), S('', '#2b2e38', 0.7), sx * 0.62, 0.3, 0.42, gb, [Math.PI / 2, 0, 0]); }
  add(bx(2.0, 0.06, 1.15, 1.6), S('seng', '#f0c23a', 0.55, { m: 0.25 }), 0, 2.55, 0, gb, [0.14, 0, 0]);
  add(bubut([[0.001, 0], [0.17, 0], [0.23, 0.05], [0.25, 0.17], [0.23, 0.26]]), krom, -0.35, 1.07, 0.05, gb);
  add(cy(0.215, 0.215, 0.02, 36), S('', '#f2b83a', 0.25), -0.35, 1.33, 0.05, gb);
  for (const [mx, mz] of [[0.3, 0.18], [0.62, -0.08]]) {
    add(bubut([[0.001, 0], [0.05, 0], [0.1, 0.03], [0.12, 0.08]]), S('', '#fffaf0', 0.3), mx, 1.07, mz, gb);
    add(cy(0.105, 0.105, 0.015, 32), S('', '#f2b83a', 0.25), mx, 1.145, mz, gb); }
  gab(gb);
  add(pl(1.5, 0.42), papan('SOTO RUDI', 1024, 300, '#2f8f5a', '#fff3d6', 150, { tepi: '#f2c98a' }), 0, 2.12, 0.42, gb);
  add(pl(1.15, 0.3), papan('NAMA SENDIRI', 900, 240, '#fffaf0', '#2f8f5a', 104), 0, 0.62, 0.42, gb);
  const bn = G(3.1, 0, -5.15); bn.rotation.y = 0.35;
  add(bx(1.9, 0.05, 0.62, 1.2), S('plester', '#f6e8cc', 0.9), 0, 0.06, 0, bn, [0.06, 0, 0.04]);
  gab(bn);
  add(pl(1.8, 0.5), papan('SOTO IBU LASTRI ASLI', 1200, 330, '#f6e8cc', '#9a8a7a', 96), 0, 0.16, 0.06, bn, [-1.25, 0, 0]);

  const uap = [];
  for (const px of [-2.16, 1.34]) for (let i = 0; i < 4; i++) {
    const m = add(sp(0.09, 18), new THREE.MeshStandardMaterial({ color: '#ffffff', transparent: true, opacity: 0.16, roughness: 1, depthWrite: false }), px, 1.5, -8.28);
    m.userData.ndSkip = true; m.castShadow = false; uap.push([m, px, i]); }
  tiap((s) => { const t = s.t || 0;
    uap.forEach(([m, px, i]) => { const u = ((t * 0.42 + i / 4) % 1);
      m.position.set(px + 0.07 * Math.sin(t * 1.7 + i * 2.1) + u * 0.13, 1.32 + u * 0.75, -8.28 + 0.03 * Math.cos(t * 1.3 + i));
      const sc = 0.32 + u * 0.85; m.scale.set(sc, sc * 1.25, sc); m.material.opacity = 0.13 * Math.sin(Math.PI * Math.min(1, u * 1.15)); });
  });
  return A.selesai();
}
