// story.js: TIGA PIRING DI MEJA MAKAN Part 1 — Tamu yang Tidak Terlihat.
// Full VO Mamad (narasi), tanpa dialog karakter. Arman+Rina terkunci konsisten.
import { clamp, sin, q, E, pop, cam, K, m, potret, film, rig, pz, X } from './director.js';
import { MALAM, DALAM, lampuMuka } from './lighting.js';
import { STARTS, TOTAL_S, AMP } from './vo-data.js';
export const TOTAL = Math.round(TOTAL_S * 30);
const T = STARTS;
// batas shot sama dengan assemble.py (12 shot, 2 per blok VO)
const DUR = { '01': 14.215, '02': 13.383, '03': 12.974, '04': 11.487, '05': 9.662, '06': 15.319 };
const FR = { '01': 0.55, '02': 0.5, '03': 0.5, '04': 0.45, '05': 0.5, '06': 0.55 };
const B = {};
for (let i = 1; i <= 6; i++) { const k = String(i).padStart(2, '0');
  B[i + 'A'] = i === 1 ? 0 : T[k] - 0.35; B[i + 'B'] = T[k] + DUR[k] * FR[k]; }
const ST = Object.entries(B).map(([id, s]) => [id, Math.round(s * 30)]);
const ARMAN = { cloth: '#2e4a7a', pant: '#2e3448', skin: '#eec39a', hat: 'none', h1: 'rambut', hb: 'rambutB', rb: 'C', hair: '#241d28', lengan: 'pendek', seed: 31 };
const RINA = { cloth: '#8a6fc9', pant: '#5a4a7a', skin: '#f2cfae', hat: 'none', h1: 'rambut', hb: 'rambutB', rb: 'B', hair: '#2a1e2e', seed: 37 };
const mulut = (s) => { const a = (AMP.MAMAD || [])[clamp(Math.floor(s * 12), 0, 99999)] || 0; return a > 0.1 ? q(0.15 + a * 0.95) : undefined; };
const narasi = (p, s, expr) => { p.open = mulut(s); if (p.open !== undefined && expr) p.expr = expr; return p; };
// cahaya malam interior hangat redup + lampu gantung; pagi scene 3 lebih terang
const MALAM_R = { ...MALAM, hemi: 0.6, ex: 0.92, sunI: 0.7, kx: 1.55, sat: 1.02, vig: 0.5, fogD: 0.004,
  titik: [{ c: '#ffbe78', i: 17, p: [0, 2.45, -8.4], d: 9 }, lampuMuka(0, -8.2, 0, 6)] };
const MISTERI = { ...MALAM_R, hemi: 0.5, ex: 0.88, sunI: 0.55, vig: 0.56,
  titik: [{ c: '#ffb066', i: 13, p: [0, 2.45, -8.4], d: 8 }, { c: '#8fb4ff', i: 8, p: [-2.8, 1.9, -8.6], d: 7 }] };
const PAGI_R = { ...DALAM, hemi: 2.6, ex: 0.78, kx: 1.05, vig: 0.36,
  titik: [{ c: '#ffe2b0', i: 14, p: [0, 2.45, -8.4], d: 9 }] };
const dunia = (s, p = {}) => ({ p, t: s, malam: 1.2 });
// properti tetap: meja + 3 kursi (kursi ketiga bergeser), kasur, sofa
const MEJA = { mejaMakan: { p: [0, 0, -8.55], s: 1.05 },
  kursiK0: { p: [-0.78, 0, -7.72], r: [0, Math.PI, 0], s: 1.0 },
  kursiK1: { p: [0.78, 0, -7.72], r: [0, Math.PI, 0], s: 1.0 },
  kursiK2: { p: [0, 0, -9.3], r: [0, 0.14, 0], s: 1.0 },
  pintuLemari: { p: [2.06, 0, -9.86], r: [0, 0, 0], s: 1 } };
const kartu = (t, s, t0, pos, skala = 0.55, z = 120) => { const u = pop(s, t0, 0.45, 1.4); if (u <= 0.02) return [];
  return [X('fxKartu', { t, z, bg: '#1c1830', c: '#ffd92e' }, pos, skala * Math.min(u, 1.1), { order: 7 })]; };
const jalan = (s, v = 1) => { const p = s * 6.4 * v; return { tR: [q(604 + 26 * sin(p), 0), q(712 - 18 * Math.abs(sin(p)), 0), 0, 98, 640],
  tL: [q(396 - 26 * sin(p), 0), q(712 - 18 * Math.abs(sin(p + 3.14)), 0), 0, 98, 640] }; };
const poseArman = (expr, f = 0.3) => ({ expr, facing: f, look: f * 1.6, nd: 8, headTilt: 5, tR: [640, 690, 1, 150, 650], tL: [396, 712, 0, 98, 640] });
const poseRina = (expr, f = -0.3) => ({ expr, facing: f, look: f * 1.6, nd: 9, headTilt: 6, tR: [630, 680, 1, 155, 655], tL: [405, 700, 1, 148, 655] });
const duduk = (pose) => ({ ...pose, nd: 12, tR: [660, 640, 1, 165, 640], tL: [420, 655, 1, 160, 650] });

const N = {
  // 1A HOOK: wide ruang makan malam, dolly-in ke tiga piring, Arman di ambang pintu bingung
  '1A': (f, l, s) => ({ cam: K(s, [[0, cam([-1.9, 2.15, -2.25], [0, 1.05, -8.7], 53, 1)],
      [B['1B'], cam([-0.55, 1.8, -3.55], [0.1, 0.95, -8.7], 50, -0.5), 'lin']]),
    foc: [0, 0.95, -8.4], ap: 0.0006, sh: [0, 0, -8.4], light: MALAM_R, world: dunia(s, MEJA),
    act: [rig(s, ARMAN, narasi(poseArman('bingung', 0.45), s, 'bingung'), [-1.5, 0, -7.3], 1.05),
      ...kartu('TIGA PIRING', s, T['01'] + 2.6, [0, 2.75, -8.6], 0.58, 132)] }),
  // 1B kamar: Arman pura-pura tidur mata terbuka, Rina bangun keluar kamar
  '1B': (f, l, s) => { const u = E(s, B['1B'] + 1.2, B['2A'] - 0.4);
    return { cam: K(s, [[B['1B'], cam([1.7, 1.85, -3.25], [-0.3, 0.85, -9.2], 51, -1)],
        [B['2A'], cam([1.15, 1.75, -3.95], [-0.5, 0.9, -9.1], 50, 0.5), 'lin']]),
      foc: [-0.3, 0.85, -9.0], ap: 0.0006, sh: [-0.3, 0, -9.0], light: MISTERI,
      world: dunia(s, { ...MEJA, kasur: { p: [-0.55, 0, -9.15], r: [0, 0.25, 0], s: 1.0 } }),
      act: [rig(s, ARMAN, narasi({ expr: 'curiga', facing: -0.7, look: -1.0, nd: 4, headTilt: 8,
          tR: [600, 700, 0, 110, 650], tL: [410, 710, 0, 105, 650] }, s, 'curiga'), [-1.15, -0.52, -9.35], 1.0),
        rig(s, RINA, { ...poseRina('tenang', 0.5), ...jalan(s, 0.8), nd: 11 },
          [q(0.15 + 1.7 * u, 3), q(-0.52 + 0.52 * Math.min(1, u * 2.2), 3), q(-9.3 + 1.55 * u, 3)], 1.0)] }; },
  // 2A tracking Rina ke dapur, ambil piring, siapkan makanan
  '2A': (f, l, s) => { const u = E(s, B['2A'] + 0.3, B['2B'] - 0.5);
    const pose = pz(s, [[B['2A'], { ...poseRina('tenang', -0.55), ...jalan(s, 0.85) }],
      [B['2B'] - 1.6, { ...poseRina('tenang', 0.4), hr: 'piring', tR: [665, 610, 1, 168, 638], tL: [430, 650, 1, 172, 672] }, 0.8]]);
    return { cam: K(s, [[B['2A'], cam([1.9, 1.95, -3.05], [-0.8, 1.05, -9.0], 52, 1)],
        [B['2B'], cam([0.4, 1.85, -3.55], [-1.3, 1.0, -9.2], 50, -0.5), 'lin']]),
      foc: [-1.2, 1.0, -9.0], ap: 0.0006, sh: [-1.0, 0, -8.8], light: MALAM_R, world: dunia(s, MEJA),
      act: [rig(s, RINA, narasi(pose, s, 'tenang'),
        [q(1.75 - 3.55 * u, 3), 0, q(-7.6 - 1.35 * u, 3)], 1.03)] }; },
  // 2B Rina bawa piring ke meja, duduk, geser kursi ketiga, senyum ke kursi kosong
  '2B': (f, l, s) => { const u = E(s, B['2B'] + 0.2, B['2B'] + 2.4);
    const dudukU = E(s, B['3A'] - 2.6, B['3A'] - 1.2);
    const pose = pz(s, [[B['2B'], { ...poseRina('tenang', 0.5), hr: 'piring', tR: [665, 610, 1, 168, 638], tL: [430, 650, 1, 172, 672] }],
      [B['3A'] - 2.4, duduk({ ...poseRina('tenang', 0.25), hr: undefined }), 0.9],
      [B['3A'] - 0.4, { ...duduk(poseRina('tenang', 0.1)), headTilt: 9 }, 0.8]]);
    return { cam: K(s, [[B['2B'], cam([-2.1, 2.0, -3.15], [0.1, 1.0, -8.7], 52, -1)],
        [B['3A'], cam([-1.35, 1.85, -3.75], [0.15, 0.95, -8.8], 50, 0.5), 'lin']]),
      foc: [0.1, 0.95, -8.5], ap: 0.0006, sh: [0, 0, -8.4], light: MALAM_R,
      world: dunia(s, { ...MEJA, kursiK2: { p: [0, 0, q(-9.18 - 0.22 * E(s, B['3A'] - 2.2, B['3A'] - 1.0), 3)], r: [0, 0.14, 0], s: 1.0 } }),
      act: [rig(s, RINA, narasi(pose, s, 'tenang'),
        [q(-1.8 + 1.05 * u, 3), q(-0.44 * dudukU, 3), q(-8.95 + 1.05 * u, 3)], 1.03),
        ...kartu('KURSI KETIGA', s, T['02'] + 9.5, [0.2, 2.75, -8.6], 0.52, 104)] }; },
  // 3A pagi: Arman mencoba mengambil piring ketiga
  '3A': (f, l, s) => { const poseA = pz(s, [[B['3A'], poseArman('curiga', 0.4)],
      [B['3B'] - 0.8, { ...poseArman('curiga', 0.55), nd: 13, tR: [710, 590, 1, 172, 625] }, 0.9]]);
    return { cam: K(s, [[B['3A'], cam([-2.2, 1.95, -3.35], [0, 1.0, -8.7], 51, 1)],
        [B['3B'], cam([-0.9, 1.82, -3.65], [0.15, 0.95, -8.7], 50, -0.5), 'lin']]),
      foc: [0, 0.95, -8.5], ap: 0.0006, sh: [0, 0, -8.4], light: PAGI_R, world: dunia(s, MEJA),
      act: [rig(s, ARMAN, narasi(poseA, s, 'curiga'), [-0.95, 0, -7.55], 1.05),
        rig(s, RINA, duduk(poseRina('tenang', -0.35)), [0.78, -0.44, -7.85], 1.0),
        ...kartu('PAGI ITU', s, T['03'] + 0.5, [0, 2.8, -8.6], 0.52, 120)] }; },
  // 3B Rina menahan tangan Arman, bersihkan piring hati-hati, letakkan kembali
  '3B': (f, l, s) => { const poseR = pz(s, [[B['3B'], { ...duduk(poseRina('stern', -0.6)), tR: [700, 560, 1, 172, 618] }],
      [B['3B'] + 2.2, { ...poseRina('stern', -0.3), hr: 'piring', tR: [665, 600, 1, 168, 635], tL: [430, 640, 1, 175, 675] }, 0.8],
      [B['4A'] - 1.2, { ...poseRina('tenang', -0.15), nd: 13, tR: [650, 660, 1, 160, 645], tL: [430, 680, 1, 155, 660] }, 0.9]]);
    const poseA = pz(s, [[B['3B'], { ...poseArman('terkejut', 0.55), open: 0.4, tR: [700, 590, 1, 170, 625] }],
      [B['4A'] - 0.5, { ...poseArman('bingung', 0.35), nd: 10 }, 0.9]]);
    return { cam: K(s, [[B['3B'], cam([0.9, 1.88, -3.45], [0, 1.0, -8.7], 50, -1)],
        [B['4A'], cam([1.7, 1.95, -3.85], [0.1, 0.98, -8.8], 51, 0.5), 'lin']]),
      foc: [0.1, 0.98, -8.5], ap: 0.0006, sh: [0, 0, -8.4], light: PAGI_R, world: dunia(s, MEJA),
      act: [rig(s, RINA, narasi(poseR, s, 'stern'), [0.78, q(-0.44 + 0.44 * E(s, B['3B'] + 0.6, B['3B'] + 1.8), 3), -7.85], 1.03),
        rig(s, ARMAN, poseA, [-0.95, 0, -7.55], 1.05)] }; },
  // 4A malam berikutnya: Arman pura-pura tidur, Rina bangun, Arman membuka mata bangkit
  '4A': (f, l, s) => { const u = E(s, B['4A'] + 0.8, B['4B'] - 0.6);
    const poseA = pz(s, [[B['4A'], { expr: 'tenang', facing: -0.7, look: -1.0, nd: 6, headTilt: 8, blink: 1,
        tR: [600, 700, 0, 110, 650], tL: [410, 710, 0, 105, 650] }],
      [B['4A'] + 2.4, { expr: 'curiga', facing: 0.5, look: 0.85, nd: 5, headTilt: 5, blink: 0,
        tR: [620, 690, 1, 145, 650], tL: [405, 705, 1, 140, 655] }, 0.7]]);
    return { cam: K(s, [[B['4A'], cam([1.8, 1.9, -3.15], [-0.4, 0.85, -9.2], 51, 1)],
        [B['4B'], cam([1.0, 1.8, -3.85], [-0.7, 0.95, -9.0], 50, -0.5), 'lin']]),
      foc: [-0.4, 0.85, -9.0], ap: 0.0006, sh: [-0.4, 0, -9.0], light: MISTERI,
      world: dunia(s, { ...MEJA, kasur: { p: [-0.55, 0, -9.15], r: [0, 0.25, 0], s: 1.0 } }),
      act: [rig(s, ARMAN, narasi(poseA, s, 'curiga'),
        [q(-1.15 + 0.35 * u, 3), q(-0.52 + 0.52 * E(s, B['4B'] - 1.8, B['4B'] - 0.4), 3), -9.3], 1.0),
        rig(s, RINA, { ...poseRina('tenang', 0.55), ...jalan(s, 0.8), nd: 11 },
          [q(0.15 + 1.85 * u, 3), q(-0.52 + 0.52 * Math.min(1, u * 2.4), 3), q(-9.3 + 1.7 * u, 3)], 1.0),
        ...kartu('MALAM BERIKUTNYA', s, T['04'] + 0.4, [-0.3, 2.8, -9.0], 0.46, 82)] }; },
  // 4B Arman mengintip balik dinding, Rina menemani kursi kosong makan
  '4B': (f, l, s) => { const u = E(s, B['4B'] + 0.2, B['4B'] + 2.6);
    const w = s * 2.6;
    const poseR = { ...duduk(poseRina('tenang', 0.05)), headTilt: 9,
      tR: [q(650 + 16 * sin(w), 0), q(625 + 18 * Math.cos(w), 0), 1, 166, 632] };
    return { cam: K(s, [[B['4B'], cam([-2.5, 1.95, -2.85], [0.2, 1.0, -8.8], 52, -1)],
        [B['5A'], cam([-1.7, 1.85, -3.55], [0.25, 0.95, -8.9], 50, 0.5), 'lin']]),
      foc: [0.2, 0.95, -8.6], ap: 0.0007, sh: [0, 0, -8.4], light: MISTERI, world: dunia(s, MEJA),
      act: [rig(s, ARMAN, narasi({ ...poseArman('curiga', 0.65), nd: 6, headTilt: 7,
          tR: [660, 640, 1, 162, 640], tL: [430, 680, 1, 152, 655] }, s, 'curiga'),
        [q(-2.0 + 0.45 * u, 3), 0, q(-6.9 - 0.35 * u, 3)], 1.06),
        rig(s, RINA, poseR, [-0.78, -0.44, -7.85], 1.0)] }; },
  // 5A Arman membuka laci, memeriksa kamera kecil
  '5A': (f, l, s) => { const poseA = pz(s, [[B['5A'], { ...poseArman('fokus', 0.4), nd: 13, tR: [690, 620, 1, 168, 632] }],
      [B['5B'] - 1.4, { ...poseArman('curiga', 0.25), hr: 'kameraKecil', tR: [665, 600, 1, 168, 635], tL: [430, 645, 1, 172, 672] }, 0.8]]);
    return { cam: K(s, [[B['5A'], cam([-0.4, 1.9, -3.25], [1.15, 0.95, -8.9], 50, 1)],
        [B['5B'], cam([0.35, 1.82, -3.75], [1.35, 0.95, -9.0], 49, -0.5), 'lin']]),
      foc: [1.3, 0.95, -8.9], ap: 0.0006, sh: [1.2, 0, -8.8], light: PAGI_R,
      world: dunia(s, { ...MEJA, laciKecil: { p: [1.95, 0, -9.35], r: [0, -0.3, 0], s: 1.0 } }),
      act: [rig(s, ARMAN, narasi(poseA, s, 'curiga'), [1.25, 0, -8.75], 1.06),
        ...kartu('KAMERA TERSEMBUNYI', s, T['05'] + 3.4, [1.1, 2.8, -8.9], 0.44, 80)] }; },
  // 5B Arman memasang kamera menghadap meja, memeriksa laptop
  '5B': (f, l, s) => { const u = E(s, B['5B'] + 0.2, B['5B'] + 2.0);
    const poseA = pz(s, [[B['5B'], { ...poseArman('fokus', -0.35), hr: 'kameraKecil', nd: 6,
        tR: [700, 470, 1, 176, 575], tL: [420, 560, 1, 165, 615] }],
      [B['6A'] - 1.6, { ...poseArman('fokus', 0.45), nd: 13, tR: [665, 635, 1, 166, 640], tL: [425, 650, 1, 162, 648] }, 0.9]]);
    return { cam: K(s, [[B['5B'], cam([2.2, 2.0, -3.35], [0.2, 1.15, -8.9], 51, -1)],
        [B['6A'], cam([1.35, 1.88, -3.80], [0.35, 1.0, -9.0], 50, 0.5), 'lin']]),
      foc: [0.3, 1.0, -8.8], ap: 0.0006, sh: [0.2, 0, -8.6], light: PAGI_R,
      world: dunia(s, { ...MEJA, laciKecil: { p: [1.95, 0, -9.35], r: [0, -0.3, 0], s: 1.15 },
        kameraCCTV: { p: [-2.55, 2.35, -9.9], r: [0.35, 0.55, 0], s: q(u, 3) },
        laptop: { p: [1.55, 0, -8.15], r: [0, -0.5, 0], s: 1.05 } }),
      act: [rig(s, ARMAN, narasi(poseA, s, 'fokus'),
        [q(-1.95 + 3.15 * E(s, B['5B'] + 1.8, B['6A'] - 1.4), 3), 0, q(-9.35 + 0.85 * E(s, B['5B'] + 1.8, B['6A'] - 1.4), 3)], 1.05)] }; },
  // 6A malam: Arman membuka rekaman, Rina di layar duduk menemani kursi kosong (diperankan di ruang makan)
  '6A': (f, l, s) => { const w = s * 2.4;
    const poseR = { ...duduk(poseRina('tenang', 0.05)), headTilt: 9,
      tR: [q(650 + 15 * sin(w), 0), q(628 + 17 * Math.cos(w), 0), 1, 166, 632] };
    return { cam: K(s, [[B['6A'], cam([2.35, 1.9, -3.65], [0.5, 1.0, -8.9], 51, 1)],
        [B['6B'], cam([1.6, 1.82, -4.00], [0.35, 0.95, -9.0], 50, -0.5), 'lin']]),
      foc: [0.4, 0.95, -8.8], ap: 0.0007, sh: [0.2, 0, -8.6], light: MISTERI,
      world: dunia(s, { ...MEJA, kameraCCTV: { p: [-2.55, 2.35, -9.9], r: [0.35, 0.55, 0], s: 1 },
        laptop: { p: [1.55, 0, -8.15], r: [0, -0.5, 0], s: 1.05 } }),
      act: [rig(s, ARMAN, narasi({ ...poseArman('curiga', -0.5), nd: 12,
          tR: [665, 635, 1, 166, 640], tL: [425, 650, 1, 162, 648] }, s, 'curiga'), [1.2, -0.3, -8.5], 1.05),
        rig(s, RINA, poseR, [-0.78, -0.44, -7.85], 1.0)] }; },
  // 6B Rina ambil foto dari lemari, letakkan di kursi ketiga; Arman terkejut; kartu gelap
  '6B': (f, l, s) => { const t0 = B['6B'];
    const u1 = E(s, t0 + 0.4, t0 + 2.6), u2 = E(s, t0 + 3.4, t0 + 5.6);
    const poseR = pz(s, [[t0, { ...poseRina('tenang', 0.55), ...jalan(s, 0.85) }],
      [t0 + 2.8, { ...poseRina('tenang', 0.3), hr: 'fotoLama', tR: [665, 600, 1, 168, 635], tL: [430, 645, 1, 172, 672] }, 0.8],
      [t0 + 6.2, { ...poseRina('tenang', -0.2), nd: 13, tR: [650, 660, 1, 160, 645], tL: [430, 680, 1, 155, 660] }, 0.9]]);
    const poseA = pz(s, [[t0, { ...poseArman('curiga', -0.5), nd: 12, tR: [665, 635, 1, 166, 640], tL: [425, 650, 1, 162, 648] }],
      [TOTAL_S - 4.6, { ...poseArman('terkejut', -0.35), open: 0.55, nd: 3, ba: 5,
        tR: [720, 540, 1, 174, 612], tL: [380, 620, 1, 160, 632] }, 0.6]]);
    const pintu = E(s, t0 + 1.8, t0 + 2.8) - E(s, t0 + 3.6, t0 + 4.4);
    const fotoDiKursi = E(s, t0 + 5.8, t0 + 6.6);
    return { cam: K(s, [[t0, cam([-2.2, 2.0, -3.25], [0.5, 1.05, -9.0], 52, -1)],
        [TOTAL_S - 3.2, cam([-1.2, 1.85, -3.85], [0.45, 0.98, -9.0], 50, 0.5), 'lin'],
        [TOTAL_S, cam([-1.2, 1.85, -3.85], [0.45, 0.98, -9.0], 50, 0.5), 'lin']]),
      foc: [0.4, 0.98, -8.8], ap: 0.0007, sh: [0.2, 0, -8.6], light: MISTERI,
      world: dunia(s, { ...MEJA,
        pintuLemari: { p: [2.06, 0, -9.86], r: [0, q(-1.15 * pintu, 3), 0], s: 1 },
        kameraCCTV: { p: [-2.55, 2.35, -9.9], r: [0.35, 0.55, 0], s: 1 },
        laptop: { p: [1.55, 0, -8.15], r: [0, -0.5, 0], s: 1.05 },
        fotoKursi: { p: [0, 0.52, -9.24], r: [-0.18, 0.1, 0], s: q(fotoDiKursi, 3) } }),
      act: [rig(s, RINA, narasi(poseR, s, 'tenang'),
          [q(-0.78 + 2.75 * u1 - 1.85 * u2, 3), q(-0.44 + 0.44 * Math.min(1, u1 * 2), 3),
           q(-7.85 - 1.55 * u1 + 0.75 * u2, 3)], 1.03),
        rig(s, ARMAN, poseA, [1.2, -0.3, -8.5], 1.05),
        ...(s > TOTAL_S - 3.1 ? [X('fxGelap', {}, [0.1, 1.55, -8.3],
          0.7 * Math.min(pop(s, TOTAL_S - 3.1, 0.5, 1.15), 1.05), { order: 8 })] : [])] }; },
};
const LAIN = {
  THUMB: () => ({ cam: cam([-1.6, 1.95, -2.95], [0.1, 1.0, -8.8], 51, -1), foc: [0, 0.95, -8.5], ap: 0.0007, hand: 0,
    sh: [0, 0, -8.4], light: MISTERI, world: dunia(2, { ...MEJA, fotoKursi: { p: [0, 0.52, -9.24], r: [-0.18, 0.1, 0], s: 1 } }),
    act: [rig(2, ARMAN, { ...poseArman('terkejut', 0.45), open: 0.5, blink: 0 }, [-1.7, 0, -7.3], 1.08),
      rig(2, RINA, { ...duduk(poseRina('tenang', 0.05)), blink: 0, headTilt: 9 }, [-0.78, -0.44, -7.85], 1.02)] }),
  ARMAN: potret({ ...ARMAN, expr: 'curiga' }, [0.1, 0, -4.2]),
  RINA: potret({ ...RINA, expr: 'tenang' }, [0.1, 0, -4.2]),
};
export const { SHOTS, shotAt, camAt, dofAt, lightFor, actorsAt, worldAt } =
  film({ TOTAL, ST, TR: {}, N, cahaya: MALAM_R, lain: LAIN });
