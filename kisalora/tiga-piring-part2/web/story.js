// story.js: TIGA PIRING DI MEJA MAKAN Part 2 — Foto dari Tiga Tahun Lalu.
// Full VO Mamad narasi: mulut karakter TIDAK bergerak (aturan Achmad 2026-12-30).
import { clamp, sin, q, E, pop, cam, K, rig, pz, X, JL, film } from './director.js';
import { MALAM, DALAM, lampuMuka } from './lighting.js';
import { STARTS, TOTAL_S } from './vo-data.js';
export const TOTAL = Math.round(TOTAL_S * 30);
const T = STARTS;
const DUR = { '01': 15.07, '02': 11.35, '03': 14.27, '04': 14.9, '05': 16.42, '06': 12.44 };
const FR = { '01': 0.5, '02': 0.5, '03': 0.52, '04': 0.5, '05': 0.55, '06': 0.55 };
const B = {};
for (let i = 1; i <= 6; i++) { const k = String(i).padStart(2, '0');
  B[i + 'A'] = i === 1 ? 0 : T[k] - 0.35; B[i + 'B'] = T[k] + DUR[k] * FR[k]; }
const ST = Object.entries(B).map(([id, s]) => [id, Math.round(s * 30)]);
const ARMAN = { cloth: '#2e4a7a', pant: '#2e3448', skin: '#eec39a', hat: 'none', h1: 'rambut', hb: 'rambutB', rb: 'C', hair: '#241d28', lengan: 'pendek', mid: 'panjangKets', seed: 31 };
const RINA = { cloth: '#8a6fc9', pant: '#5a4a7a', skin: '#f2cfae', hat: 'none', h0: 'bobB', h1: 'bando', bando: '#ffd23a', hb: 'rambutB', rb: 'H', hair: '#2a1e2e', mid: 'panjangKets', seed: 37 };
const MALAM_R = { ...MALAM, hemi: 0.52, ex: 0.86, sunI: 0.4, kx: 1.5, sat: 1.0, vig: 0.58, fogD: 0.004,
  titik: [{ c: '#ffbe78', i: 15, p: [0.15, 2.1, -8.55], d: 8 }, { c: '#7fa0e8', i: 7, p: [2.6, 1.5, -7.4], d: 6 }, lampuMuka(0, -7.6, 0, 5)] };
const dunia = (s, p = {}, extra = {}) => ({ p, t: s, malam: 1.2, ...extra });
const MEJA = { mejaMakan: { p: [0.15, 0, -8.55], s: 1 },
  kursiK0: { p: [-1.52, 0, -8.55], r: [0, -Math.PI / 2, 0], s: 1 },
  kursiK1: { p: [0.85, 0, -7.62], r: [0, Math.PI, 0], s: 1 },
  kursiK2: { p: [1.92, 0, -8.55], r: [0, Math.PI / 2 + 0.12, 0], s: 1 },
  pintuLemari: { p: [2.32, 0, -10.02], r: [0, 0, 0], s: 1 },
  pintuKamar: { p: [-3.15, 0, -6.55], r: [0, 0, 0], s: 1 },
  mejaCCTV: { p: [2.66, 0, -7.55], r: [0, -Math.PI / 2 + 0.35, 0], s: 1.16 },
  kursiDesk: { p: [1.72, 0, -7.3], r: [0, Math.PI / 2 + 0.35, 0], s: 1 },
  kameraCCTV: { p: [-2.78, 2.42, -10.28], r: [0.38, 0.5, 0], s: 1 },
  laciKecil: { p: [3.05, 0, -6.45], r: [0, -0.5, 0], s: 1 },
  bingkaiNikah: { p: [2.95, 0.75, -8.15], r: [-0.1, -0.9, 0], s: 0.8 } };
const pintu = (buka) => ({ pintuKamar: { p: [-3.15, 0, -6.55], r: [0, q(1.85 * buka, 3), 0], s: 1 } });
const kartu = (t, s, t0, pos, skala = 0.52, z = 110) => { const u = pop(s, t0, 0.4, 1.4); if (u <= 0.02) return [];
  return [X('fxKartu', { t, z, bg: '#1c1830', c: '#ffd92e' }, pos, skala * Math.min(u, 1.1), { order: 7 })]; };
const posK = (s, L) => { if (s <= L[0][0]) return L[0].slice(1);
  for (let i = 1; i < L.length; i++) if (s <= L[i][0]) { const u = E(s, L[i - 1][0], L[i][0]);
    return [1, 2, 3].map((j) => q(L[i - 1][j] + (L[i][j] - L[i - 1][j]) * u, 3)); }
  return L[L.length - 1].slice(1); };
const poseArman = (expr, f = 0.3) => ({ expr, facing: f, look: f * 1.6, nd: 8, headTilt: 5, tR: [640, 690, 1, 150, 650], tL: [396, 712, 0, 98, 640] });
const poseRina = (expr, f = -0.3) => ({ expr, facing: f, look: f * 1.6, nd: 9, headTilt: 6, tR: [630, 680, 1, 155, 655], tL: [405, 700, 1, 148, 655] });
const duduk = (pose) => ({ ...pose, sit: 1, nd: 12, tR: [655, 640, 1, 165, 640], tL: [425, 650, 1, 160, 648] });
const jalanPose = (s, expr, f) => ({ ...poseRina(expr, f), ...JL(s, 0.85), nd: 10 });
const jalanArman = (s, expr, f) => ({ ...poseArman(expr, f), ...JL(s, 0.85), nd: 9 });
const pegang = (pose, hr) => ({ ...pose, hr, tR: [665, 600, 1, 168, 635], tL: [430, 645, 1, 168, 662] });

const N = {
  // 1A sambung ending Part 1: Arman di monitor, foto diperbesar, ambil foto
  '1A': (f, l, s) => { const t0 = B['1A'];
    const poseA = pz(s, [[t0, duduk({ ...poseArman('curiga', 0.55), nd: 11 })],
      [B['1B'] - 1.6, duduk(pegang(poseArman('fokus', 0.45), 'fotoLama')), 0.7]]);
    return { cam: K(s, [[t0, cam([0.25, 1.8, -4.5], [2.0, 1.1, -7.5], 50, 1)],
        [B['1B'], cam([0.55, 1.66, -4.85], [2.05, 1.12, -7.5], 48, -0.5), 'lin']]),
      foc: [1.55, 1.1, -6.85], ap: 0.0007, sh: [1.3, 0, -6.7], light: MALAM_R,
      world: dunia(s, MEJA, { cctv: 0.97, cctvZoom: 1 }),
      act: [rig(s, ARMAN, poseA, [1.88, -0.085, -7.36], 1.05)] }; },
  // 1B foto dibalik: tanggal 12-03-2023 terbaca, bandingkan bingkai nikah 2024, CU terkejut
  '1B': (f, l, s) => { const t0 = B['1B'];
    const poseA = pz(s, [[t0, duduk(pegang(poseArman('fokus', 0.4), 'fotoLama'))],
      [t0 + 1.8, duduk(pegang(poseArman('curiga', 0.25), 'fotoBalik')), 0.55],
      [B['2A'] - 1.8, duduk({ ...pegang(poseArman('terkejut_', 0.1), 'fotoBalik'), nd: 4 }), 0.6]]);
    return { cam: K(s, [[t0, cam([0.55, 1.66, -4.85], [2.05, 1.12, -7.5], 48, -1)],
        [t0 + 2.4, cam([0.85, 1.5, -5.15], [2.0, 1.12, -7.45], 46, 0), 'lin'],
        [B['2A'] - 2.3, cam([0.55, 1.5, -5.0], [1.95, 1.12, -7.4], 46, 0.5), 'io'],
        [B['2A'], cam([0.51, 1.48, -5.15], [1.95, 1.11, -7.4], 46, 0), 'lin']]),
      foc: [1.7, 1.1, -7.0], ap: 0.0007, sh: [1.3, 0, -6.7], light: MALAM_R,
      world: dunia(s, MEJA, { cctv: 0.97, cctvZoom: 0.6 }),
      act: [rig(s, ARMAN, poseA, [1.88, -0.085, -7.36], 1.05),
        ...kartu('TIGA TAHUN LALU', s, T['01'] + 10.6, [1.15, 2.6, -8.3], 0.5, 78)] }; },
  // 2A dengar langkah: Arman buru-buru simpan foto ke laci, Rina keluar kamar bawa gelas
  '2A': (f, l, s) => { const t0 = B['2A'];
    const buka = E(s, t0 + 2.0, t0 + 2.6);
    const poseA = pz(s, [[t0, duduk(pegang(poseArman('terkejut_', 0.2), 'fotoBalik'))],
      [t0 + 1.5, { ...poseArman('curiga', 0.6), nd: 13, tR: [700, 610, 1, 172, 625] }, 0.6],
      [B['2B'] - 0.8, poseArman('tenang', -0.2), 0.7]]);
    return { cam: K(s, [[t0, cam([-0.2, 2.1, -2.2], [0.2, 1.0, -7.8], 58, 1)],
        [B['2B'], cam([-0.45, 2.05, -2.5], [0.1, 1.0, -7.7], 57, -0.5), 'lin']]),
      foc: [0.2, 1.02, -7.3], ap: 0.0006, sh: [0.2, 0, -7.4], light: MALAM_R,
      world: dunia(s, { ...MEJA, ...pintu(buka) }, { cctv: 0.5 }),
      act: [rig(s, ARMAN, poseA, posK(s, [[t0, 1.88, -0.085, -7.36], [t0 + 1.2, 2.35, 0, -6.85],
          [t0 + 2.4, 2.62, 0, -6.6], [B['2B'], 2.35, 0, -6.95]]), 1.05),
        rig(s, RINA, pegang(jalanPose(s, 'tenang', 0.5), 'gelasAir'),
          posK(s, [[t0, -3.6, 0, -6.35], [t0 + 2.6, -3.15, 0, -6.1], [B['2B'], -1.7, 0, -6.7]]), 1.02)] }; },
  // 2B Rina letakkan gelas di meja makan, kembali ke kamar; Arman buka laci lagi
  '2B': (f, l, s) => { const t0 = B['2B'];
    const gelas = E(s, t0 + 2.2, t0 + 2.7);
    const buka = 1 - E(s, B['3A'] - 2.2, B['3A'] - 1.6);
    const poseR = pz(s, [[t0, pegang(jalanPose(s, 'tenang', 0.45), 'gelasAir')],
      [t0 + 2.7, { ...poseRina('tenang', -0.3), nd: 13, tR: [685, 625, 1, 170, 632] }, 0.6],
      [t0 + 3.6, jalanPose(s, 'tenang', -0.55), 0.6]]);
    const poseA = pz(s, [[t0, poseArman('tenang', -0.3)],
      [B['3A'] - 1.5, pegang(poseArman('curiga', 0.45), 'fotoBalik'), 0.7]]);
    return { cam: K(s, [[t0, cam([-0.6, 2.12, -2.3], [0.1, 1.0, -8.0], 58, -1)],
        [B['3A'], cam([-0.85, 2.06, -2.6], [0.2, 0.98, -7.9], 57, 0.5), 'lin']]),
      foc: [0.1, 1.0, -7.8], ap: 0.0006, sh: [0.1, 0, -7.8], light: MALAM_R,
      world: dunia(s, { ...MEJA, ...pintu(Math.max(0, buka)),
        gelasMeja: { p: [-0.55, 0.8, -7.95], s: q(Math.max(0.001, gelas), 3) } }, { cctv: 0.5 }),
      act: [rig(s, RINA, poseR, posK(s, [[t0, -1.7, 0, -6.7], [t0 + 2.0, -0.75, 0, -7.45],
          [t0 + 3.4, -0.85, 0, -7.2], [B['3A'] - 1.8, -3.15, 0, -6.15], [B['3A'], -3.7, 0, -6.4]]), 1.02),
        rig(s, ARMAN, poseA, posK(s, [[t0, 2.35, 0, -6.95], [B['3A'] - 2.4, 2.4, 0, -6.9],
          [B['3A'] - 1.2, 2.6, 0, -6.65]]), 1.05)] }; },
  // 3A malam berikutnya: Rina ke lemari terkunci, kunci kecil, buka, keluarkan kotak kayu
  '3A': (f, l, s) => { const t0 = B['3A'];
    const pintuL = E(s, B['3B'] - 2.6, B['3B'] - 1.8);
    const kotak = E(s, B['3B'] - 1.7, B['3B'] - 0.9);
    const poseR = pz(s, [[t0, jalanPose(s, 'tenang', 0.5)],
      [B['3B'] - 3.2, pegang(poseRina('fokus', 0.35), 'kunciKecil'), 0.6],
      [B['3B'] - 1.2, { ...poseRina('tenang', 0.2), nd: 14, tR: [695, 620, 1, 172, 628], tL: [425, 650, 1, 165, 655] }, 0.7]]);
    return { cam: K(s, [[t0, cam([-1.9, 2.02, -3.0], [0.9, 1.05, -9.2], 54, 1)],
        [B['3B'], cam([-0.5, 1.92, -3.7], [2.2, 1.0, -9.8], 52, -0.5), 'lin']]),
      foc: [1.2, 1.0, -9.3], ap: 0.0006, sh: [1.2, 0, -9.2], light: MALAM_R,
      world: dunia(s, { ...MEJA, pintuLemari: { p: [2.32, 0, -10.02], r: [0, q(-1.5 * pintuL, 3), 0], s: 1 },
        kotakKayu: { p: [2.45, 0, -9.15], r: [0, -0.35, 0], s: q(Math.max(0.001, kotak), 3) } }),
      act: [rig(s, RINA, poseR, posK(s, [[t0, -2.6, 0, -6.6], [t0 + 2.6, 0.4, 0, -7.3],
          [B['3B'] - 3.4, 2.05, 0, -9.35], [B['3B'], 2.0, 0, -9.2]]), 1.02),
        rig(s, ARMAN, { ...poseArman('curiga', 0.6), nd: 7 }, [-2.25, 0, -6.95], 1.0),
        ...kartu('MALAM BERIKUTNYA', s, T['03'] + 0.4, [0.9, 2.55, -9.2], 0.46, 76)] }; },
  // 3B Rina duduk di lantai buka kotak: foto, gelang, surat; tatap foto lama
  '3B': (f, l, s) => { const t0 = B['3B'];
    const poseR = pz(s, [[t0, { ...poseRina('tenang', 0.1), nd: 14, tR: [690, 640, 1, 170, 635] }],
      [t0 + 1.8, duduk(pegang(poseRina('tenang', -0.15), 'fotoLama')), 0.8],
      [B['4A'] - 1.0, duduk({ ...pegang(poseRina('nangis_', -0.2), 'fotoLama'), headTilt: 10, nd: 9 }), 0.9]]);
    return { cam: K(s, [[t0, cam([0.2, 1.78, -4.6], [2.15, 0.72, -9.2], 50, -1)],
        [B['4A'] - 2.6, cam([0.55, 1.62, -5.0], [2.1, 0.7, -9.15], 49, 0), 'lin'],
        [B['4A'] - 2.05, cam([1.05, 1.18, -6.6], [1.95, 0.78, -9.05], 44, 0.5), 'io'],
        [B['4A'], cam([1.01, 1.16, -6.75], [1.95, 0.77, -9.05], 44, 0), 'lin']]),
      foc: [2.0, 0.7, -9.0], ap: 0.0007, sh: [2.0, 0, -9.0], light: MALAM_R,
      world: dunia(s, { ...MEJA, pintuLemari: { p: [2.32, 0, -10.02], r: [0, -1.5, 0], s: 1 },
        kotakKayu: { p: [2.45, 0, -9.15], r: [0, -0.35, 0], s: 1 } }),
      act: [rig(s, RINA, poseR, posK(s, [[t0, 2.0, 0, -9.2], [t0 + 1.6, 1.88, -0.3, -8.95],
          [B['4A'], 1.88, -0.42, -8.9]]), 1.02)] }; },
  // 4A Rina susun tiga piring, letakkan foto di kursi ketiga
  '4A': (f, l, s) => { const t0 = B['4A'];
    const foto = E(s, B['4B'] - 1.8, B['4B'] - 1.1);
    const poseR = pz(s, [[t0, pegang(jalanPose(s, 'tenang', -0.4), 'piring')],
      [t0 + 2.6, { ...poseRina('tenang', 0.3), nd: 13, tR: [690, 620, 1, 170, 630] }, 0.6],
      [B['4B'] - 2.2, pegang(poseRina('tenang', 0.45), 'fotoLama'), 0.6],
      [B['4B'] - 0.7, { ...poseRina('tenang', 0.2), nd: 12, tR: [680, 640, 1, 168, 638] }, 0.6]]);
    return { cam: K(s, [[t0, cam([-2.8, 2.05, -3.0], [0.5, 1.0, -8.6], 54, 1)],
        [B['4B'], cam([-2.2, 1.96, -3.5], [0.8, 0.98, -8.55], 52, -0.5), 'lin']]),
      foc: [0.3, 0.98, -8.5], ap: 0.0006, sh: [0.2, 0, -8.4], light: MALAM_R,
      world: dunia(s, { ...MEJA, kotakKayu: { p: [2.45, 0, -9.15], r: [0, -0.35, 0], s: 1 },
        fotoKursi: { p: [1.92, 0.5, -8.55], r: [-0.16, 0.35, 0], s: q(Math.max(0.001, foto), 3) } }),
      act: [rig(s, RINA, poseR, posK(s, [[t0, -2.05, 0, -9.35], [t0 + 1.8, -0.9, 0, -7.4],
          [t0 + 3.4, 0.7, 0, -7.45], [B['4B'] - 2.6, 1.85, 0, -8.95], [B['4B'] - 1.2, 1.35, 0, -7.8],
          [B['4B'], 0.6, 0, -7.5]]), 1.02)] }; },
  // 4B Rina duduk seberang foto: senyum kecil -> sedih usap foto seka air mata; Arman mengintip
  '4B': (f, l, s) => { const t0 = B['4B'];
    const poseR = pz(s, [[t0, duduk({ ...poseRina('tenang', 0.55), headTilt: 9 })],
      [t0 + 2.8, duduk({ ...poseRina('nangis_', 0.5), headTilt: 11, tR: [700, 560, 1, 172, 612] }), 0.9],
      [B['5A'] - 1.2, duduk({ ...poseRina('nangis', 0.45), headTilt: 12, nd: 10, tR: [665, 500, 1, 168, 585] }), 0.8]]);
    return { cam: K(s, [[t0, cam([-2.6, 1.98, -3.3], [0.2, 0.98, -8.55], 53, -1)],
        [B['5A'] - 2.8, cam([-2.35, 1.9, -3.7], [0.1, 0.96, -8.55], 52, 0), 'lin'],
        [B['5A'] - 2.25, cam([-2.05, 1.34, -6.2], [-1.35, 1.05, -8.55], 46, 0.5), 'io'],
        [B['5A'], cam([-2.09, 1.32, -6.35], [-1.35, 1.04, -8.55], 46, 0), 'lin']]),
      foc: [-0.3, 0.96, -8.5], ap: 0.0007, sh: [-0.2, 0, -8.4], light: MALAM_R,
      world: dunia(s, { ...MEJA, kotakKayu: { p: [2.45, 0, -9.15], r: [0, -0.35, 0], s: 1 },
        fotoKursi: { p: [1.92, 0.5, -8.55], r: [-0.16, 0.35, 0], s: 1 } }),
      act: [rig(s, RINA, poseR, posK(s, [[t0, 0.6, 0, -7.5], [t0 + 1.2, -1.15, -0.04, -8.2],
          [t0 + 1.7, -1.4, -0.085, -8.55]]), 1.02),
        rig(s, ARMAN, { ...poseArman('curiga', 0.6), nd: 7, headTilt: 7 }, [-2.25, 0, -6.95], 1.0)] }; },
  // 5A Rina baca surat gemetar menangis, lipat masukkan kotak, pergi; kertas kecil jatuh
  '5A': (f, l, s) => { const t0 = B['5A'];
    const kertas = E(s, B['5B'] - 2.4, B['5B'] - 1.7);
    const poseR = pz(s, [[t0, duduk(poseRina('nangis_', 0.5))],
      [t0 + 1.6, pegang(poseRina('nangis', 0.35), 'suratTua'), 0.7],
      [B['5B'] - 3.4, { ...poseRina('nangis_', 0.1), nd: 13, tR: [680, 635, 1, 170, 635] }, 0.7],
      [B['5B'] - 2.4, jalanPose(s, 'nangis_', -0.55), 0.6]]);
    return { cam: K(s, [[t0, cam([-1.6, 1.95, -3.4], [0.5, 0.98, -8.7], 53, 1)],
        [B['5B'], cam([-1.1, 1.88, -3.8], [0.9, 0.95, -8.8], 52, -0.5), 'lin']]),
      foc: [0.4, 0.96, -8.6], ap: 0.0006, sh: [0.3, 0, -8.5], light: MALAM_R,
      world: dunia(s, { ...MEJA, kotakKayu: { p: [2.45, 0, -9.15], r: [0, -0.35, 0], s: 1 },
        fotoKursi: { p: [1.92, 0.5, -8.55], r: [-0.16, 0.35, 0], s: 1 },
        kertasJatuh: { p: [1.15, 0, -7.75], s: q(Math.max(0.001, kertas), 3) } }),
      act: [rig(s, RINA, poseR, posK(s, [[t0, -1.4, -0.085, -8.55], [t0 + 1.4, -0.6, 0, -7.6],
          [t0 + 3.2, 1.7, 0, -8.9], [B['5B'] - 3.6, 1.85, 0, -8.75], [B['5B'] - 1.8, -0.6, 0, -7.1],
          [B['5B'], -3.4, 0, -6.35]]), 1.02),
        rig(s, ARMAN, { ...poseArman('curiga', 0.6), nd: 7 }, [-2.25, 0, -6.95], 1.0)] }; },
  // 5B Arman keluar persembunyian, membungkuk ambil kertas kecil dekat kaki meja
  '5B': (f, l, s) => { const t0 = B['5B'];
    const poseA = pz(s, [[t0, jalanArman(s, 'curiga', 0.55)],
      [B['6A'] - 2.2, { ...poseArman('fokus', 0.3), nd: 16, headTilt: 14, tR: [700, 700, 1, 172, 660] }, 0.7],
      [B['6A'] - 0.8, pegang(poseArman('fokus', 0.15), 'kertasJanji'), 0.6]]);
    return { cam: K(s, [[t0, cam([-0.9, 1.92, -3.4], [0.3, 0.95, -7.8], 53, -1)],
        [B['6A'], cam([-0.35, 1.82, -3.9], [0.75, 0.92, -7.75], 52, 0.5), 'lin']]),
      foc: [-0.3, 0.92, -7.9], ap: 0.0006, sh: [-0.2, 0, -7.9], light: MALAM_R,
      world: dunia(s, { ...MEJA, kotakKayu: { p: [2.45, 0, -9.15], r: [0, -0.35, 0], s: 1 },
        fotoKursi: { p: [1.92, 0.5, -8.55], r: [-0.16, 0.35, 0], s: 1 },
        kertasJatuh: { p: [1.15, 0, -7.75], s: s < B['6A'] - 1.4 ? 1 : 0.001 } }),
      act: [rig(s, ARMAN, poseA, posK(s, [[t0, -1.68, 0, -6.45], [t0 + 2.2, 0.2, 0, -7.15],
          [B['6A'] - 2.4, 0.95, 0, -7.55], [B['6A'], 0.95, 0, -7.6]]), 1.05)] }; },
  // 6A Arman buka kertas: JANGAN LUPAKAN JANJIKU terbaca, nama sebagian, wajah pucat CU
  '6A': (f, l, s) => { const t0 = B['6A'];
    const poseA = pz(s, [[t0, pegang(poseArman('fokus', 0.1), 'kertasJanji')],
      [B['6B'] - 1.6, { ...pegang(poseArman('terkejut_', -0.05), 'kertasJanji'), nd: 4 }, 0.6]]);
    return { cam: K(s, [[t0, cam([-0.5, 1.85, -4.2], [0.95, 1.05, -7.6], 50, 1)],
        [B['6B'] - 2.6, cam([-0.15, 1.68, -4.7], [0.95, 1.08, -7.6], 48, 0), 'lin'],
        [B['6B'] - 2.05, cam([0.05, 1.5, -5.15], [0.95, 1.3, -7.6], 44, 0.5), 'io'],
        [B['6B'], cam([0.01, 1.48, -5.3], [0.95, 1.29, -7.6], 44, 0), 'lin']]),
      foc: [0.95, 1.05, -7.6], ap: 0.0007, sh: [0.95, 0, -7.6], light: MALAM_R,
      world: dunia(s, { ...MEJA, kotakKayu: { p: [2.45, 0, -9.15], r: [0, -0.35, 0], s: 1 },
        fotoKursi: { p: [1.92, 0.5, -8.55], r: [-0.16, 0.35, 0], s: 1 } }),
      act: [rig(s, ARMAN, poseA, [0.95, 0, -7.6], 1.06)] }; },
  // 6B turunkan kertas, lihat arah kamar, kamera mundur, layar gelap cliffhanger
  '6B': (f, l, s) => { const t0 = B['6B'];
    const poseA = pz(s, [[t0, { ...pegang(poseArman('terkejut_', -0.05), 'kertasJanji'), nd: 4 }],
      [t0 + 1.8, { ...poseArman('curiga', -0.6), nd: 8, tR: [655, 700, 1, 160, 660] }, 0.8]]);
    return { cam: K(s, [[t0, cam([0.01, 1.48, -5.3], [0.95, 1.29, -7.6], 44, -1)],
        [TOTAL_S - 3.4, cam([-0.7, 1.95, -3.6], [0.4, 1.05, -8.2], 52, 0), 'io'],
        [TOTAL_S, cam([-0.7, 1.95, -3.6], [0.4, 1.05, -8.2], 52, 0), 'lin']]),
      foc: [0.5, 1.0, -8.0], ap: 0.0007, sh: [0.4, 0, -8.1], light: MALAM_R,
      world: dunia(s, { ...MEJA, kotakKayu: { p: [2.45, 0, -9.15], r: [0, -0.35, 0], s: 1 },
        fotoKursi: { p: [1.92, 0.5, -8.55], r: [-0.16, 0.35, 0], s: 1 } }),
      act: [rig(s, ARMAN, poseA, [0.95, 0, -7.6], 1.06),
        ...(s > TOTAL_S - 3.1 ? [X('fxGelap2', {}, [0.5, 1.62, -8.65],
          0.56 * Math.min(pop(s, TOTAL_S - 3.1, 0.45, 1.15), 1.05), { order: 8 })] : [])] }; },
};
const LAIN = {
  THUMB: () => ({ cam: cam([-2.5, 2.0, -3.2], [0.35, 1.0, -8.6], 53, -1), foc: [0.1, 0.98, -8.5], ap: 0.0007, hand: 0,
    sh: [0.15, 0, -8.4], light: MALAM_R,
    world: dunia(2, { ...MEJA, fotoKursi: { p: [1.92, 0.5, -8.55], r: [-0.16, 0.35, 0], s: 1 },
      kotakKayu: { p: [2.45, 0, -9.15], r: [0, -0.35, 0], s: 1 } }),
    act: [rig(2, ARMAN, { ...pegang(poseArman('terkejut_', -0.4), 'kertasJanji'), blink: 0 }, [1.05, 0, -7.2], 1.08),
      rig(2, RINA, { ...duduk(poseRina('tenang', 0.5)), blink: 0, headTilt: 9 }, [-1.4, -0.085, -8.55], 1.02)] }),
  ARMAN: (f, l, s) => ({ cam: cam([0.1, 1.5, -3.4], [0.1, 1.05, -6.4], 44, 0), foc: [0.1, 1.05, -6.4], ap: 0.001, hand: 0,
    sh: [0.1, 0, -6.4], light: MALAM_R, world: dunia(2, MEJA),
    act: [rig(2, ARMAN, { ...poseArman('curiga', 0.2), blink: 0 }, [0.1, 0, -6.4], 1.05)] }),
  RINA: (f, l, s) => ({ cam: cam([0.1, 1.5, -3.4], [0.1, 1.05, -6.4], 44, 0), foc: [0.1, 1.05, -6.4], ap: 0.001, hand: 0,
    sh: [0.1, 0, -6.4], light: MALAM_R, world: dunia(2, MEJA),
    act: [rig(2, RINA, { ...poseRina('tenang', -0.2), blink: 0 }, [0.1, 0, -6.4], 1.03)] }),
};
export const { SHOTS, shotAt, camAt, dofAt, lightFor, actorsAt, worldAt } =
  film({ TOTAL, ST, TR: {}, N, cahaya: MALAM_R, lain: LAIN });
