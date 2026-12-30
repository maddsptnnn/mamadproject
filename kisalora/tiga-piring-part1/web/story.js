// story.js REVISI: TIGA PIRING DI MEJA MAKAN Part 1 — Tamu yang Tidak Terlihat.
// Perbaikan: duduk sit:1 napak kursi, kamar tidur sungguhan + pintu/lorong,
// Arman mengecek CCTV di monitor (aksi Rina di dalam rekaman), close-up muka
// tegas, tokoh selalu utuh jelas. Full VO Mamad, tanpa dialog karakter.
import { clamp, sin, q, E, pop, cam, K, rig, pz, X, JL, film } from './director.js';
import { MALAM, DALAM, lampuMuka } from './lighting.js';
import { STARTS, TOTAL_S, AMP } from './vo-data.js';
export const TOTAL = Math.round(TOTAL_S * 30);
const T = STARTS;
const DUR = { '01': 14.215, '02': 13.383, '03': 12.974, '04': 11.487, '05': 9.662, '06': 15.319 };
const FR = { '01': 0.55, '02': 0.5, '03': 0.5, '04': 0.45, '05': 0.5, '06': 0.55 };
const B = {};
for (let i = 1; i <= 6; i++) { const k = String(i).padStart(2, '0');
  B[i + 'A'] = i === 1 ? 0 : T[k] - 0.35; B[i + 'B'] = T[k] + DUR[k] * FR[k]; }
const ST = Object.entries(B).map(([id, s]) => [id, Math.round(s * 30)]);
const ARMAN = { cloth: '#2e4a7a', pant: '#2e3448', skin: '#eec39a', hat: 'none', h1: 'rambut', hb: 'rambutB', rb: 'C', hair: '#241d28', lengan: 'pendek', mid: 'panjangKets', seed: 31 };
const RINA = { cloth: '#8a6fc9', pant: '#5a4a7a', skin: '#f2cfae', hat: 'none', h0: 'bobB', h1: 'bando', bando: '#ffd23a', hb: 'rambutB', rb: 'H', hair: '#2a1e2e', mid: 'panjangKets', seed: 37 };
const mulut = (s) => { const a = (AMP.MAMAD || [])[clamp(Math.floor(s * 12), 0, 99999)] || 0; return a > 0.1 ? q(0.15 + a * 0.95) : undefined; };
const narasi = (p, s, expr) => { p.open = mulut(s); if (p.open !== undefined && expr) p.expr = expr; return p; };
// malam misterius redup: lampu gantung hangat + biru jendela, muka tetap terbaca
const MALAM_R = { ...MALAM, hemi: 0.52, ex: 0.86, sunI: 0.4, kx: 1.5, sat: 1.0, vig: 0.58, fogD: 0.004,
  titik: [{ c: '#ffbe78', i: 15, p: [0.15, 2.1, -8.55], d: 8 }, { c: '#7fa0e8', i: 6, p: [1.55, 1.8, -10.2], d: 6 }, lampuMuka(0, -7.6, 0, 5)] };
const KAMAR = { ...MALAM, hemi: 0.44, ex: 0.84, sunI: 0.32, kx: 1.45, vig: 0.62, fogD: 0.004,
  titik: [{ c: '#ffb066', i: 7, p: [-7.82, 1.0, -10.0], d: 5 }, { c: '#7fa0e8', i: 9, p: [-4.35, 1.8, -10.2], d: 7 }, lampuMuka(-6.4, -9.4, 0, 4), { c: '#ffbe78', i: 9, p: [-2.2, 2.25, -6.1], d: 7 }] };
const PAGI_R = { ...DALAM, hemi: 1.7, ex: 0.78, kx: 1.05, vig: 0.38, sunI: 2.6,
  titik: [{ c: '#ffe2b0', i: 10, p: [0.15, 2.1, -8.55], d: 8 }] };
const dunia = (s, p = {}, extra = {}) => ({ p, t: s, malam: 1.2, ...extra });
// meja + kursi: dekat z-7.62 menghadap meja, kursi ketiga jauh ditarik ke belakang
const MEJA = { mejaMakan: { p: [0.15, 0, -8.55], s: 1 },
  kursiK0: { p: [-1.52, 0, -8.55], r: [0, -Math.PI / 2, 0], s: 1 },
  kursiK1: { p: [0.85, 0, -7.62], r: [0, Math.PI, 0], s: 1 },
  kursiK2: { p: [1.92, 0, -8.55], r: [0, Math.PI / 2 + 0.12, 0], s: 1 },
  pintuLemari: { p: [2.32, 0, -10.02], r: [0, 0, 0], s: 1 },
  pintuKamar: { p: [-3.15, 0, -6.55], r: [0, 0, 0], s: 1 } };
const pintu = (buka) => ({ pintuKamar: { p: [-3.15, 0, -6.55], r: [0, q(1.85 * buka, 3), 0], s: 1 } });
const kartu = (t, s, t0, pos, skala = 0.55, z = 120) => { const u = pop(s, t0, 0.4, 1.4); if (u <= 0.02) return [];
  return [X('fxKartu', { t, z, bg: '#1c1830', c: '#ffd92e' }, pos, skala * Math.min(u, 1.1), { order: 7 })]; };
// posisi mengikuti kunci waktu [detik, x, y, z], halus tiap segmen
const posK = (s, L) => { if (s <= L[0][0]) return L[0].slice(1);
  for (let i = 1; i < L.length; i++) if (s <= L[i][0]) { const u = E(s, L[i - 1][0], L[i][0]);
    return [1, 2, 3].map((j) => q(L[i - 1][j] + (L[i][j] - L[i - 1][j]) * u, 3)); }
  return L[L.length - 1].slice(1); };
const poseArman = (expr, f = 0.3) => ({ expr, facing: f, look: f * 1.6, nd: 8, headTilt: 5, tR: [640, 690, 1, 150, 650], tL: [396, 712, 0, 98, 640] });
const poseRina = (expr, f = -0.3) => ({ expr, facing: f, look: f * 1.6, nd: 9, headTilt: 6, tR: [630, 680, 1, 155, 655], tL: [405, 700, 1, 148, 655] });
// duduk BENAR: sit:1, y=-0.085, z 9 cm di depan tepi depan dudukan
const duduk = (pose) => ({ ...pose, sit: 1, nd: 12, tR: [655, 640, 1, 165, 640], tL: [425, 650, 1, 160, 648] });
const jalanPose = (s, expr, f) => ({ ...poseRina(expr, f), ...JL(s, 0.85), nd: 10 });
const jalanArman = (s, expr, f) => ({ ...poseArman(expr, f), ...JL(s, 0.85), nd: 9 });
// duduk di kasur bersandar bantal, selimut menutup kaki
const diKasur = (expr, f) => ({ expr, facing: f, look: f * 1.5, nd: 6, headTilt: 7, sit: 1,
  tR: [625, 665, 1, 158, 648], tL: [420, 678, 1, 152, 652] });

const N = {
  // 1A HOOK ruang makan malam: wide tiga piring -> close-up tegas muka Arman bingung
  '1A': (f, l, s) => ({ cam: K(s, [[0, cam([-2.8, 2.12, -2.3], [0.62, 1.0, -8.7], 55, 1)],
      [B['1A'] + 3.4, cam([-2.15, 1.98, -3.3], [0.45, 0.98, -8.7], 52, 0), 'lin'],
      [B['1A'] + 3.95, cam([0.35, 1.55, -5.0], [1.08, 1.32, -7.35], 44, -0.5), 'io'],
      [B['1B'] - 0.9, cam([0.31, 1.53, -5.15], [1.08, 1.3, -7.35], 44, 0), 'lin']]),
    foc: [0.4, 1.0, -8.2], ap: 0.0006, sh: [0.15, 0, -8.4], light: MALAM_R, world: dunia(s, MEJA),
    act: [rig(s, ARMAN, narasi({ ...poseArman('bingung', -0.45), nd: 13, tR: [655, 640, 1, 162, 640] }, s, 'bingung'), [1.08, 0, -7.35], 1.05),
      ...kartu('TIGA PIRING', s, T['01'] + 2.4, [0.15, 2.62, -8.7], 0.56, 132)] }),
  // 1B KAMAR TIDUR sungguhan: Arman pura-pura tidur mata terbuka, Rina bangun,
  // turun dari kasur, keluar lewat pintu kamar ke lorong (kamera mengikuti tegas)
  '1B': (f, l, s) => { const t0 = B['1B'];
    const buka = E(s, t0 + 3.6, t0 + 4.2) - E(s, t0 + 5.4, t0 + 6.0);
    const poseR = pz(s, [[t0, { ...diKasur('tenang', -0.35), blink: 1, nd: 12 }],
      [t0 + 1.5, { ...duduk(poseRina('tenang', 0.4)), nd: 10 }, 0.7],
      [t0 + 2.3, jalanPose(s, 'tenang', 0.55), 0.6]]);
    return { cam: K(s, [[t0, cam([-4.15, 1.95, -4.6], [-6.5, 0.95, -9.7], 51, -1)],
        [t0 + 2.2, cam([-4.35, 1.88, -4.85], [-6.2, 0.98, -9.55], 50, 0), 'lin'],
        [t0 + 2.75, cam([-5.3, 1.52, -6.5], [-6.86, 1.18, -9.95], 44, 0.5), 'io'],
        [t0 + 4.1, cam([-5.26, 1.5, -6.65], [-6.86, 1.16, -9.95], 44, 0), 'lin'],
        [t0 + 4.65, cam([-1.15, 1.85, -3.7], [-3.3, 1.05, -6.4], 50, -0.5), 'io'],
        [B['2A'], cam([-0.85, 1.82, -3.95], [-2.9, 1.02, -6.6], 50, 0), 'lin']]),
      foc: [-6.2, 0.95, -9.4], ap: 0.0006, sh: [-6.2, 0, -9.2], light: KAMAR,
      world: dunia(s, { ...MEJA, ...pintu(buka) }),
      act: [rig(s, ARMAN, narasi({ ...diKasur('bingung', 0.55), blink: 0 }, s, 'bingung'), [-6.86, -0.085, -9.98], 1.0),
        rig(s, RINA, poseR, posK(s, [[t0, -5.94, -0.085, -9.98], [t0 + 1.7, -5.9, -0.085, -9.9],
          [t0 + 2.5, -4.82, 0, -9.55], [t0 + 3.9, -4.55, 0, -6.35], [t0 + 4.7, -3.15, 0, -6.1],
          [B['2A'], -2.35, 0, -6.55]]), 1.0)] }; },
  // 2A Rina dari lorong ke dapur, ambil tiga piring + sendok, siapkan makanan
  '2A': (f, l, s) => { const t0 = B['2A'];
    const pose = pz(s, [[t0, jalanPose(s, 'tenang', -0.5)],
      [B['2B'] - 2.0, { ...poseRina('tenang', 0.35), nd: 14, tR: [690, 610, 1, 170, 628], tL: [430, 650, 1, 168, 660] }, 0.7],
      [B['2B'] - 0.7, { ...poseRina('tenang', 0.45), hr: 'piring', tR: [665, 605, 1, 168, 635], tL: [430, 645, 1, 172, 670] }, 0.7]]);
    return { cam: K(s, [[t0, cam([0.6, 1.92, -3.5], [-2.2, 1.02, -7.6], 51, 1)],
        [B['2B'] - 2.2, cam([-0.35, 1.85, -4.3], [-2.25, 1.0, -9.7], 50, 0), 'lin'],
        [B['2B'], cam([-0.7, 1.82, -4.55], [-2.15, 1.0, -9.6], 49, -0.5), 'lin']]),
      foc: [-2.1, 1.0, -9.2], ap: 0.0006, sh: [-1.8, 0, -8.8], light: MALAM_R, world: dunia(s, MEJA),
      act: [rig(s, RINA, narasi(pose, s, 'tenang'),
        posK(s, [[t0, -2.35, 0, -6.55], [t0 + 2.2, -2.2, 0, -8.15], [B['2B'] - 2.0, -2.18, 0, -9.42],
          [B['2B'], -2.05, 0, -9.35]]), 1.03)] }; },
  // 2B Rina bawa piring ke meja, tarik kursi ketiga, DUDUK benar, senyum tipis (CU tegas)
  '2B': (f, l, s) => { const t0 = B['2B'];
    const tarik = E(s, B['3A'] - 3.4, B['3A'] - 2.4);
    const pose = pz(s, [[t0, { ...jalanPose(s, 'tenang', 0.5), hr: 'piring', tR: [665, 605, 1, 168, 635], tL: [430, 645, 1, 172, 670] }],
      [B['3A'] - 3.6, { ...poseRina('tenang', 0.3), nd: 13, tR: [700, 600, 1, 172, 622] }, 0.7],
      [B['3A'] - 2.2, duduk({ ...poseRina('tenang', 0.5), headTilt: 9, nd: 10 }), 0.8]]);
    return { cam: K(s, [[t0, cam([-2.75, 2.0, -3.15], [-0.75, 1.0, -8.8], 53, -1)],
        [B['3A'] - 4.4, cam([-0.35, 1.94, -3.25], [1.35, 1.0, -8.5], 52, 0), 'lin'],
        [B['3A'] - 2.6, cam([-2.35, 1.92, -3.85], [-0.75, 0.98, -8.6], 52, 0), 'lin'],
        [B['3A'] - 2.05, cam([-2.35, 1.3, -6.35], [-1.4, 1.06, -8.55], 44, 0.5), 'io'],
        [B['3A'], cam([-2.39, 1.28, -6.5], [-1.4, 1.05, -8.55], 44, 0), 'lin']]),
      foc: [-0.4, 0.98, -8.4], ap: 0.0006, sh: [0, 0, -8.4], light: MALAM_R,
      world: dunia(s, { ...MEJA, kursiK2: { p: [q(1.68 + 0.24 * tarik, 3), 0, -8.55], r: [0, q(Math.PI / 2 + 0.12 * tarik, 3), 0], s: 1 } }),
      act: [rig(s, RINA, narasi(pose, s, 'tenang'),
          posK(s, [[t0, -2.05, 0, -9.35], [t0 + 1.7, -0.9, 0, -7.35], [B['3A'] - 4.3, 1.2, 0, -7.45],
            [B['3A'] - 3.5, 1.28, 0, -8.05], [B['3A'] - 2.7, -0.4, 0, -7.35],
            [B['3A'] - 2.15, -1.4, -0.04, -8.28], [B['3A'] - 1.7, -1.4, -0.085, -8.55]]), 1.03),
        ...kartu('KURSI KETIGA', s, T['02'] + 9.5, [0.35, 2.62, -8.7], 0.52, 104)] }; },
  // 3A pagi: Rina duduk benar di kursi, Arman berdiri mencoba mengambil piring ketiga
  '3A': (f, l, s) => { const poseA = pz(s, [[B['3A'], poseArman('curiga', -0.4)],
      [B['3B'] - 0.9, { ...poseArman('curiga', -0.55), nd: 14, tR: [705, 585, 1, 172, 620] }, 0.8]]);
    return { cam: K(s, [[B['3A'], cam([-2.9, 2.08, -2.4], [0.15, 1.0, -8.6], 56, 1)],
        [B['3B'], cam([-2.45, 1.98, -3.2], [0.15, 0.98, -8.55], 53, -0.5), 'lin']]),
      foc: [0.15, 0.98, -8.5], ap: 0.0006, sh: [0.15, 0, -8.4], light: PAGI_R, world: dunia(s, MEJA, { pagi: 1 }),
      act: [rig(s, RINA, duduk({ ...poseRina('tenang', 0.5), headTilt: 8 }), [-1.4, -0.085, -8.55], 1.0),
        rig(s, ARMAN, narasi(poseA, s, 'curiga'), [1.42, 0, -7.6], 1.05),
        ...kartu('PAGI ITU', s, T['03'] + 0.5, [0.15, 2.66, -8.7], 0.52, 120)] }; },
  // 3B Rina bangun dari kursi menahan tangan Arman, bersihkan piring, letakkan kembali;
  // close-up tegas muka Arman terkejut di akhir
  '3B': (f, l, s) => { const t0 = B['3B'];
    const poseR = pz(s, [[t0, { ...duduk(poseRina('stern', 0.65)), tR: [705, 555, 1, 174, 612] }],
      [t0 + 1.6, { ...poseRina('stern', 0.35), hr: 'piring', tR: [665, 600, 1, 168, 635], tL: [430, 640, 1, 175, 675] }, 0.7],
      [B['4A'] - 1.4, { ...poseRina('tenang', 0.1), nd: 14, tR: [655, 655, 1, 162, 642], tL: [430, 675, 1, 156, 658] }, 0.8]]);
    const poseA = pz(s, [[t0, { ...poseArman('terkejut', -0.55), open: 0.42, tR: [700, 585, 1, 172, 620] }],
      [B['4A'] - 0.6, { ...poseArman('bingung', -0.3), nd: 10 }, 0.8]]);
    return { cam: K(s, [[t0, cam([-1.2, 2.0, -2.95], [0.45, 1.02, -8.4], 54, -1)],
        [B['4A'] - 2.4, cam([-1.55, 1.92, -3.55], [0.5, 1.0, -8.4], 52, 0), 'lin'],
        [B['4A'] - 1.85, cam([0.32, 1.55, -4.85], [1.38, 1.34, -7.6], 44, 0.5), 'io'],
        [B['4A'], cam([0.28, 1.53, -5.0], [1.38, 1.33, -7.6], 44, 0), 'lin']]),
      foc: [0.3, 1.0, -8.3], ap: 0.0006, sh: [0.15, 0, -8.4], light: PAGI_R, world: dunia(s, MEJA, { pagi: 1 }),
      act: [rig(s, RINA, narasi(poseR, s, 'stern'),
          posK(s, [[t0, -1.4, -0.085, -8.55], [t0 + 1.2, -1.05, 0, -7.6], [t0 + 2.6, 0.72, 0, -7.55],
            [B['4A'] - 1.6, 0.78, 0, -7.9]]), 1.03),
        rig(s, ARMAN, poseA, [1.42, 0, -7.6], 1.05)] }; },
  // 4A malam berikutnya di KAMAR: Rina bangun keluar pintu, Arman membuka mata (CU),
  // bangkit dari kasur dan menyusul keluar kamar
  '4A': (f, l, s) => { const t0 = B['4A'];
    const buka = E(s, t0 + 2.2, t0 + 2.8) - E(s, t0 + 3.4, t0 + 4.0)
      + E(s, B['4B'] - 1.5, B['4B'] - 0.9);
    const poseA = pz(s, [[t0, { ...diKasur('tenang', 0.5), blink: 1, nd: 11 }],
      [t0 + 2.6, { ...diKasur('kepo', 0.65), blink: 0, nd: 5 }, 0.5],
      [B['4B'] - 2.6, { ...duduk(poseArman('curiga', 0.55)), nd: 9 }, 0.7],
      [B['4B'] - 1.7, jalanArman(s, 'curiga', 0.6), 0.6]]);
    const poseR = pz(s, [[t0, { ...diKasur('tenang', -0.3), blink: 1, nd: 12 }],
      [t0 + 0.9, { ...duduk(poseRina('tenang', 0.4)), nd: 10 }, 0.6],
      [t0 + 1.7, jalanPose(s, 'tenang', 0.55), 0.6]]);
    return { cam: K(s, [[t0, cam([-4.1, 1.95, -4.55], [-6.5, 0.95, -9.7], 51, 1)],
        [t0 + 2.5, cam([-4.35, 1.88, -4.8], [-6.25, 0.98, -9.55], 50, 0), 'lin'],
        [t0 + 3.05, cam([-5.3, 1.52, -6.5], [-6.86, 1.18, -9.95], 44, -0.5), 'io'],
        [B['4B'] - 2.2, cam([-5.26, 1.5, -6.65], [-6.8, 1.15, -9.9], 44, 0), 'lin'],
        [B['4B'] - 1.65, cam([-1.2, 1.85, -3.7], [-3.3, 1.05, -6.4], 50, 0.5), 'io'],
        [B['4B'], cam([-0.9, 1.82, -3.95], [-2.95, 1.02, -6.6], 50, 0), 'lin']]),
      foc: [-6.2, 0.95, -9.4], ap: 0.0006, sh: [-6.2, 0, -9.2], light: KAMAR,
      world: dunia(s, { ...MEJA, ...pintu(Math.min(1, buka)) }),
      act: [rig(s, RINA, poseR, posK(s, [[t0, -5.94, -0.085, -9.98], [t0 + 1.1, -5.9, -0.085, -9.9],
          [t0 + 1.9, -4.82, 0, -9.55], [t0 + 3.0, -4.55, 0, -6.35], [t0 + 3.7, -3.15, 0, -6.1],
          [B['4B'], -1.15, 0, -7.3]]), 1.0),
        rig(s, ARMAN, narasi(poseA, s, 'kepo'), posK(s, [[t0, -6.86, -0.085, -9.98],
          [B['4B'] - 2.8, -6.86, -0.085, -9.98], [B['4B'] - 2.0, -5.55, 0, -9.35],
          [B['4B'] - 0.9, -4.55, 0, -6.35], [B['4B'], -3.55, 0, -6.1]]), 1.0),
        ...kartu('MALAM BERIKUTNYA', s, T['04'] + 0.4, [-6.35, 2.62, -9.8], 0.46, 82)] }; },
  // 4B Arman mengintip dari lorong (utuh jelas), Rina duduk benar menemani kursi kosong
  '4B': (f, l, s) => { const w = s * 2.6;
    const poseR = { ...duduk(poseRina('tenang', 0.55)), headTilt: 9,
      tR: [q(650 + 16 * sin(w), 0), q(622 + 18 * Math.cos(w), 0), 1, 166, 630] };
    return { cam: K(s, [[B['4B'], cam([1.15, 2.02, -2.4], [-1.35, 1.02, -8.1], 56, -1)],
        [B['5A'], cam([0.85, 1.96, -2.85], [-1.35, 1.0, -8.1], 54, 0.5), 'lin']]),
      foc: [-1.0, 1.0, -7.9], ap: 0.0007, sh: [-0.6, 0, -8.2], light: MALAM_R,
      world: dunia(s, { ...MEJA, ...pintu(0.85) }),
      act: [rig(s, ARMAN, narasi({ ...poseArman('curiga', 0.6), nd: 7, headTilt: 7,
          tR: [660, 635, 1, 162, 638], tL: [432, 675, 1, 152, 655] }, s, 'curiga'), [-1.68, 0, -6.45], 1.06),
        rig(s, RINA, poseR, [-1.4, -0.085, -8.55], 1.0)] }; },
  // 5A pagi: Arman membuka laci, memeriksa kamera kecil (CU muka fokus tegas)
  '5A': (f, l, s) => { const poseA = pz(s, [[B['5A'], { ...poseArman('fokus', 0.4), nd: 14, tR: [690, 615, 1, 168, 630] }],
      [B['5B'] - 1.6, { ...poseArman('curiga', 0.2), hr: 'kameraKecil', nd: 12, tR: [665, 595, 1, 168, 632], tL: [430, 640, 1, 172, 670] }, 0.7]]);
    return { cam: K(s, [[B['5A'], cam([0.15, 1.9, -4.1], [2.15, 0.98, -8.9], 50, 1)],
        [B['5B'] - 2.4, cam([0.75, 1.84, -4.6], [2.2, 0.98, -8.95], 49, 0), 'lin'],
        [B['5B'] - 1.85, cam([1.3, 1.55, -6.15], [2.25, 1.34, -8.75], 44, -0.5), 'io'],
        [B['5B'], cam([1.26, 1.53, -6.3], [2.25, 1.33, -8.75], 44, 0), 'lin']]),
      foc: [2.2, 0.98, -8.9], ap: 0.0006, sh: [2.0, 0, -8.8], light: PAGI_R,
      world: dunia(s, { ...MEJA, laciKecil: { p: [2.95, 0, -9.3], r: [0, -0.35, 0], s: 1 } }, { pagi: 1 }),
      act: [rig(s, ARMAN, narasi(poseA, s, 'curiga'), [2.25, 0, -8.75], 1.06),
        ...kartu('KAMERA TERSEMBUNYI', s, T['05'] + 3.4, [1.7, 2.66, -9.0], 0.44, 80)] }; },
  // 5B Arman memasang kamera CCTV di sudut, lalu duduk di meja monitor memeriksa
  '5B': (f, l, s) => { const u = E(s, B['5B'] + 0.3, B['5B'] + 1.7);
    const poseA = pz(s, [[B['5B'], { ...poseArman('fokus', -0.3), hr: 'kameraKecil', nd: 4,
        tR: [700, 460, 1, 176, 570], tL: [420, 555, 1, 165, 612] }],
      [B['6A'] - 2.2, jalanArman(s, 'fokus', 0.4), 0.6],
      [B['6A'] - 0.9, duduk({ ...poseArman('fokus', 0.55), nd: 11, tR: [665, 630, 1, 166, 638], tL: [428, 645, 1, 160, 646] }), 0.8]]);
    return { cam: K(s, [[B['5B'], cam([1.35, 2.05, -3.55], [-1.95, 1.35, -9.5], 53, -1)],
        [B['6A'] - 3.4, cam([1.1, 2.0, -3.75], [-1.9, 1.32, -9.5], 52, 0), 'lin'],
        [B['6A'] - 1.6, cam([0.15, 1.92, -3.55], [1.2, 1.12, -8.0], 51, 0), 'lin'],
        [B['6A'], cam([0.0, 1.84, -4.3], [2.0, 1.1, -7.5], 51, 0.5), 'lin']]),
      foc: [0.6, 1.1, -8.4], ap: 0.0006, sh: [0.4, 0, -8.4], light: PAGI_R,
      world: dunia(s, { ...MEJA, laciKecil: { p: [2.95, 0, -9.3], r: [0, -0.35, 0], s: 1 },
        kameraCCTV: { p: [-2.78, 2.42, -10.28], r: [0.38, 0.5, 0], s: q(Math.max(0.001, u), 3) },
        mejaCCTV: { p: [2.66, 0, -7.55], r: [0, -Math.PI / 2 + 0.35, 0], s: 1.16 },
        kursiDesk: { p: [1.72, 0, -7.3], r: [0, Math.PI / 2 + 0.35, 0], s: 1 } }, { cctv: 0.06, pagi: 1 }),
      act: [rig(s, ARMAN, narasi(poseA, s, 'fokus'),
        posK(s, [[B['5B'], -2.35, 0, -9.7], [B['6A'] - 3.2, -2.35, 0, -9.7],
          [B['6A'] - 1.5, 1.45, 0, -6.85], [B['6A'] - 0.7, 1.82, -0.04, -7.28],
          [B['6A'], 1.88, -0.085, -7.36]]), 1.05)] }; },
  // 6A malam: Arman DUDUK mengecek CCTV di monitor; di layar Rina duduk menemani
  // kursi kosong, bangun, berjalan ke lemari, mengambil foto lama
  '6A': (f, l, s) => { const u = E(s, B['6A'] + 0.6, B['6B'] + 0.4);
    return { cam: K(s, [[B['6A'], cam([0.0, 1.84, -4.3], [2.0, 1.1, -7.5], 51, 1)],
        [B['6B'], cam([0.25, 1.8, -4.5], [2.0, 1.1, -7.5], 50, -0.5), 'lin']]),
      foc: [1.55, 1.1, -6.85], ap: 0.0007, sh: [1.3, 0, -6.7], light: MALAM_R,
      world: dunia(s, { ...MEJA,
        kameraCCTV: { p: [-2.78, 2.42, -10.28], r: [0.38, 0.5, 0], s: 1 },
        mejaCCTV: { p: [2.66, 0, -7.55], r: [0, -Math.PI / 2 + 0.35, 0], s: 1.16 },
        kursiDesk: { p: [1.72, 0, -7.3], r: [0, Math.PI / 2 + 0.35, 0], s: 1 } },
        { cctv: q(0.04 + 0.52 * u, 3) }),
      act: [rig(s, ARMAN, narasi(duduk({ ...poseArman('curiga', 0.55), nd: 11,
          tR: [665, 630, 1, 166, 638], tL: [428, 645, 1, 160, 646] }), s, 'curiga'), [1.88, -0.085, -7.36], 1.05)] }; },
  // 6B rekaman lanjut: Rina meletakkan foto di kursi ketiga; Arman menghentikan,
  // memperbesar foto di layar, wajah pucat (CU tegas), layar gelap cliffhanger
  '6B': (f, l, s) => { const t0 = B['6B'];
    const u = E(s, t0, TOTAL_S - 4.4);
    const zoom = E(s, TOTAL_S - 5.6, TOTAL_S - 4.6);
    const poseA = pz(s, [[t0, duduk({ ...poseArman('curiga', 0.55), nd: 11, tR: [665, 630, 1, 166, 638], tL: [428, 645, 1, 160, 646] })],
      [TOTAL_S - 5.4, duduk({ ...poseArman('fokus', 0.5), nd: 9, tR: [695, 600, 1, 172, 622] }), 0.6],
      [TOTAL_S - 4.5, duduk({ ...poseArman('terkejut', 0.3), open: 0.55, nd: 3, ba: 5,
        tR: [720, 535, 1, 174, 610], tL: [382, 618, 1, 160, 630] }), 0.55]]);
    return { cam: K(s, [[t0, cam([0.25, 1.8, -4.5], [2.0, 1.1, -7.5], 50, -1)],
        [TOTAL_S - 5.8, cam([0.4, 1.76, -4.65], [2.0, 1.1, -7.5], 50, 0), 'lin'],
        [TOTAL_S - 5.25, cam([0.72, 1.34, -5.15], [1.88, 1.08, -7.36], 44, 0.5), 'io'],
        [TOTAL_S - 3.2, cam([0.68, 1.32, -5.3], [1.88, 1.07, -7.36], 44, 0), 'lin'],
        [TOTAL_S - 1.6, cam([0.5, 1.48, -4.55], [1.62, 1.28, -7.7], 47, 0), 'io'],
        [TOTAL_S, cam([0.5, 1.48, -4.55], [1.62, 1.28, -7.7], 47, 0), 'lin']]),
      foc: [1.4, 1.08, -6.8], ap: 0.0007, sh: [1.3, 0, -6.7], light: MALAM_R,
      world: dunia(s, { ...MEJA,
        kameraCCTV: { p: [-2.78, 2.42, -10.28], r: [0.38, 0.5, 0], s: 1 },
        mejaCCTV: { p: [2.66, 0, -7.55], r: [0, -Math.PI / 2 + 0.35, 0], s: 1.16 },
        kursiDesk: { p: [1.72, 0, -7.3], r: [0, Math.PI / 2 + 0.35, 0], s: 1 } },
        { cctv: q(0.56 + 0.44 * u, 3), cctvZoom: q(zoom, 3) }),
      act: [rig(s, ARMAN, poseA, [1.88, -0.085, -7.36], 1.05),
        ...(s > TOTAL_S - 3.1 ? [X('fxGelap', {}, [1.5, 1.62, -8.65],
          0.56 * Math.min(pop(s, TOTAL_S - 3.1, 0.45, 1.15), 1.05), { order: 8 })] : [])] }; },
};
const LAIN = {
  THUMB: () => ({ cam: cam([-2.5, 2.0, -3.2], [0.35, 1.0, -8.6], 53, -1), foc: [0.1, 0.98, -8.5], ap: 0.0007, hand: 0,
    sh: [0.15, 0, -8.4], light: MALAM_R,
    world: dunia(2, { ...MEJA, fotoKursi: { p: [1.92, 0.5, -8.55], r: [-0.16, 0.35, 0], s: 1 } }),
    act: [rig(2, ARMAN, { ...poseArman('terkejut', -0.4), open: 0.5, blink: 0 }, [1.45, 0, -7.15], 1.08),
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
