// story.js Pemulung Ep2 "Keinginan Seorang Pemulung" Episode 2 versi rapat (60-65 dtk).
// Mulut diam saat narasi; hanya Raka/pedagang bergerak saat dialog (AMP). 
import { clamp, sin, q, E, pop, cam, K, rig, pz, X, JL, film, kick } from './director.js';
import { PAGI, SORE, PETANG, lampuMuka } from './lighting.js';
import { STARTS, TOTAL_S, AMP } from './vo-data.js';
export const TOTAL = Math.round(TOTAL_S * 30);
const T = STARTS;
const ST = [['1A',0],['1B',4.0],['2A',8.5],['2B',11.0],['2C',15.6],['3A',21.1],['3B',25.5],
  ['3C',29.8],['4A',32.5],['4B',36.8],['4C',39.2],['5A',44.8],['5B',48.6],['5C',53.8],
  ['6A',55.6],['6B',59.0]].map(([id, s]) => [id, Math.round(s * 30)]);
const RAKA = { cloth: '#7a5a3c', pant: '#6a6e76', skin: '#e8c8a8', hat: 'none', h1: 'rambut', hb: 'rambutB',
  rb: 'C', hair: '#1e1a20', lengan: 'pendek', mid: 'panjangSandal', baju: 'kaosRaka', seed: 41 };
const PEDAGANG = { cloth: '#3a6a8a', pant: '#4a4038', skin: '#d8a878', hat: 'none', h1: 'peci', hb: 'rambutB',
  rb: 'K', hair: '#3a3230', lengan: 'pendek', mid: 'panjangKets', ks: ['#5a4a3a', '#3a322a', '#8a7a66'], seed: 53 };
const JAS = { cloth: '#2e3448', pant: '#262b3a', skin: '#eec39a', hat: 'none', h1: 'rambut', hb: 'rambutB',
  rb: 'E', hair: '#181418', lengan: 'panjang', mid: 'panjangKets', bx: 'jasBram',
  ks: ['#2a2426', '#1c181a', '#4a4038'], seed: 71 };
const KULI1 = { cloth: '#c96a2e', pant: '#4a4a52', skin: '#c98a5e', hat: 'none', h1: 'topiBis', hb: 'topiBisB',
  topi: '#3a6a8a', rb: 'A', hair: '#241d28', lengan: 'pendek', mid: 'panjangKets',
  ks: ['#6a5a4a', '#4a3e32', '#8a7a66'], seed: 73 };
const KULI2 = { cloth: '#5a7a4a', pant: '#3e3a34', skin: '#d8a878', hat: 'none', h1: 'rambut', hb: 'rambutB',
  rb: 'D', hair: '#2a1e16', lengan: 'pendek', mid: 'panjangKets',
  ks: ['#5a4a3a', '#3a322a', '#7a6a56'], seed: 79 };
const PENGEPUL = { cloth: '#4a6a4e', pant: '#4a4038', skin: '#c98a5e', hat: 'none', h1: 'peci', hb: 'rambutB',
  rb: 'G', hair: '#4a423c', lengan: 'pendek', mid: 'panjangKets', apron: '#8a7a5e',
  ks: ['#5a4a3a', '#3a322a', '#8a7a66'], seed: 83 };
const IBU = { cloth: '#a85a6a', pant: '#5a4a5a', skin: '#f0cfae', hat: 'none', h0: 'bobB', h1: 'bando',
  bando: '#e8e2d2', hb: 'rambutB', rb: 'H', hair: '#2a1e2e', mid: 'panjangKets',
  ks: ['#8a5a6a', '#6a4250', '#c8a0ac'], seed: 59 };
const BAPAK = { cloth: '#7a6a4a', pant: '#4a4a52', skin: '#d8a878', hat: 'none', h1: 'rambut', hb: 'rambutB',
  rb: 'F', hair: '#3a3436', lengan: 'pendek', mid: 'panjangKets',
  ks: ['#6a5a4a', '#4a3e32', '#8a7a66'], seed: 61 };
const mulut = (s, base, who) => { const a = AMP[who][Math.floor(s * 12)] || 0;
  return a > 0.16 ? base : base + '_'; };
const posK = (s, L) => { if (s <= L[0][0]) return L[0].slice(1);
  for (let i = 1; i < L.length; i++) if (s <= L[i][0]) {
    const u = clamp((s - L[i - 1][0]) / Math.max(0.01, L[i][0] - L[i - 1][0]));
    const e = u * u * (3 - 2 * u);
    return [1, 2, 3].map((j) => q(L[i - 1][j] + (L[i][j] - L[i - 1][j]) * e, 3)); }
  return L[L.length - 1].slice(1); };
const pose = (expr, f = 0.3, nd = 8) => ({ expr, facing: f, look: f * 1.6, nd, headTilt: 5,
  tR: [630, 690, 1, 150, 650], tL: [405, 700, 0, 100, 640] });
// menarik gerobak satu tangan dari samping-belakang; tangan lain memegang kantong kecil
const tarik = (s, expr, f = 0.55) => ({ ...pose(expr, f, 11), ...JL(s, 1.02, 1.3), hr: 'kantongKecil',
  tL: [358, 652, 1, 142, 650], tR: [632, 712, 0, 150, 650], lean: 7 });
const jalan = (s, expr, f = 0.5) => ({ ...pose(expr, f, 9), ...JL(s, 1.02, 1.3) });
const jalanKantong = (s, expr, f = 0.5) => ({ ...jalan(s, expr, f), hl: 'kantongKecil',
  tL: [398, 712, 0, 98, 648] });
// kuli memanggul karung/dus: dua tangan ke atas menahan muatan di bahu
const panggul = (s, expr, item, f = 0.5) => ({ ...pose(expr, f, 14), ...JL(s, 0.92, 1.15),
  tR: [618, 470, 1, 168, 560], tL: [402, 500, 1, 120, 580], lean: 9 });
const tunjuk = (expr, f = -0.55) => ({ ...pose(expr, f, 6),
  tR: [292, 512, 1, 150, 600], tL: [405, 700, 0, 100, 640] });
// gerobak di belakang-kiri Raka (arah jalan +x), gagang di samping badan, tidak melintang di depan
const gerobakDi = (rx, rz = -7.6, goyang = 0) => ({ gerobak: { p: [rx - 1.82, goyang, rz - 0.52], r: [0, 0, goyang * 2.2], s: 1 },
  rodaKiri: { p: [rx - 1.82, goyang, rz - 1.0], r: [0, 0, 0], s: 1 },
  rodaKanan: { p: [rx - 1.82, goyang, rz - 0.04], r: [0, 0, 0], s: 1 } });
const dunia = (s, p = {}, extra = {}) => ({ p, t: s, rodaX: extra.rodaX ?? 0, ...extra });
const PASAR_L = { ...PAGI, fogD: 0.004, ex: 0.72, sat: 1.08, titik: [lampuMuka(14, -5.2, 0, 6)] };
const SORE_L = { ...SORE, titik: [{ c: '#5ab8ff', i: 4, p: [5.2, 0.7, -8.6], d: 4 }, lampuMuka(6, -5.2, 0, 5)] };
const PETANG_L = { ...PETANG, fogD: 0.006, titik: [lampuMuka(13.6, -5.2, 0, 6)] };
const BAK = { mobilBak: { p: [15.15, 0, -6.35], r: [0, 0, 0], s: 1 } };
const PAPAN = { papanBeras: { p: [12.3, 0, -8.78], s: 1 } };

const N = {
  // 1A HOOK wide: mobil bak penuh, kuli mengangkut dari rak, Raka masuk menarik gerobak
  '1A': (f, l, s) => { const rx = posK(s, [[0, 11.7, 0, -7.6], [4.0, 12.25, 0, -7.6]])[0];
    const k1 = posK(s, [[0, 13.6, 0, -8.45], [2.6, 13.6, 0, -7.15], [4.0, 13.85, 0, -6.9]]);
    const karungP = posK(s, [[0, 13.6, 1.62, -8.45], [2.6, 13.6, 1.62, -7.15],
      [3.4, 14.2, 1.95, -6.6], [4.0, 14.45, 1.72, -6.45]]);
    return { cam: K(s, [[0, cam([13.15, 2.5, 1.15], [13.15, 1.0, -8.3], 54, 0)],
        [4.0, cam([13.25, 2.4, 0.8], [13.3, 1.0, -8.3], 53, 0), 'lin']]),
      foc: [13.7, 1.0, -8.1], ap: 0.0007, sh: [13.7, 0, -8.1], light: PASAR_L,
      world: dunia(s, { ...BAK, ...PAPAN, ...gerobakDi(rx, -7.6, Math.abs(sin(s * 6.5)) * 0.012),
        karungA: { p: karungP, s: 1 }, dusB: { p: [...posK(s, [[0, 16.7, 0, -8.5], [4.0, 15.6, 0, -7.35]]).slice(0,1), 1.58, posK(s, [[0, 16.7, 0, -8.5], [4.0, 15.6, 0, -7.35]])[2]], s: 1 } }, { rodaX: rx }),
      act: [rig(s, RAKA, tarik(s, 'lelah_'), [rx, 0, -7.6], 1.04),
        rig(s, KULI1, s < 2.6 ? panggul(s, 'fokus_', 'karungBeras', 0.35)
          : { ...pose('fokus_', 0.3, 16), tR: [640, 520, 1, 165, 590], tL: [420, 560, 1, 130, 600], lean: 10 },
          k1, 1.02),
        rig(s, KULI2, panggul(s + 1.7, 'fokus_', 'dusMinyak', -0.4),
          posK(s, [[0, 16.7, 0, -8.5], [4.0, 15.6, 0, -7.35]]), 1.0),
        rig(s, JAS, tunjuk('stern', -0.6), [16.25, 0, -6.05], 1.03)] }; },
  // 1B medium: Raka berhenti depan rak kosong, papan BERAS 1 PERAK, reaction beat
  '1B': (f, l, s) => { const rx = posK(s, [[4.0, 12.05, 0, -7.6], [5.2, 12.42, 0, -7.65], [8.5, 12.42, 0, -7.65]])[0];
    const poseR = pz(s, [[4.0, tarik(s, 'lelah_')],
      [5.4, { ...pose('terkejut_', 0.42, 8), hr: 'kantongKecil', tL: [358, 652, 1, 142, 650],
        tR: [625, 700, 1, 148, 645] }, 0.55],
      [6.8, { ...pose('sedih_', 0.35, 14), hr: 'kantongKecil', tL: [358, 652, 1, 142, 650],
        tR: [620, 705, 1, 146, 648] }, 0.7]]);
    return { cam: K(s, [[4.0, cam([13.1, 1.95, -2.2], [12.85, 1.05, -8.2], 51, 0)],
        [8.5, cam([12.95, 1.88, -2.45], [12.8, 1.05, -8.2], 50, 0), 'lin']]),
      foc: [12.7, 1.05, -8.1], ap: 0.0007, sh: [12.7, 0, -8.1], light: PASAR_L,
      world: dunia(s, { ...BAK, ...PAPAN, ...gerobakDi(rx, -7.65, s < 5.2 ? Math.abs(sin(s * 6.5)) * 0.01 : 0),
        karungB: { p: [13.98, 1.58, posK(s, [[4.0, 13.95, 0, -8.55], [8.5, 14.05, 0, -6.95]])[2]], s: 1 } },
        { rodaX: rx }),
      act: [rig(s, RAKA, poseR, [rx, 0, -7.65], 1.06),
        rig(s, KULI1, panggul(s, 'fokus_', 'karungBeras', 0.4),
          posK(s, [[4.0, 13.95, 0, -8.55], [8.5, 14.05, 0, -6.95]]), 1.0),
        rig(s, PEDAGANG, pose('curiga_', 0.45, 10), [12.3, 0, -9.95], 1.0)] }; },
  // 2A rewind pagi: papan harga terbaca, Raka serahkan koin, insert koin di telapak pedagang
  '2A': (f, l, s) => { const poseR = pz(s, [[8.5, { ...pose('harap_', 0.3, 12), hr: 'koin',
        tR: [648, 618, 1, 162, 628], tL: [430, 680, 1, 130, 645] }],
      [10.0, { ...pose('harap_', 0.25, 10), tR: [655, 600, 1, 165, 622], tL: [430, 680, 1, 130, 645] }, 0.7]]);
    const poseP = pz(s, [[8.5, pose('tenang', -0.3, 10)],
      [9.7, { ...pose('terkejut_', -0.25, 16), hl: 'koin', tL: [392, 622, 1, 128, 630],
        tR: [630, 680, 1, 150, 645] }, 0.6]]);
    return { cam: K(s, [[8.5, cam([11.35, 1.85, -3.1], [12.45, 1.12, -8.9], 50, 0)],
        [11.0, cam([11.6, 1.8, -3.35], [12.5, 1.1, -8.9], 49, 0), 'lin']]),
      foc: [12.45, 1.1, -8.8], ap: 0.0007, sh: [12.45, 0, -8.6], light: PASAR_L,
      world: dunia(s, { ...PAPAN, ...gerobakDi(11.15, -7.7) }, { rodaX: 11.15 }),
      act: [rig(s, RAKA, poseR, [12.35, 0, -8.15], 1.06),
        rig(s, PEDAGANG, poseP, [13.4, 0, -9.1], 1.02)] }; },
  // 2B terima sepiring nasi telur daging, jalan ke bangku, duduk benar
  '2B': (f, l, s) => { const rx = posK(s, [[11.0, 13.1, 0, -8.15], [13.2, 14.35, 0, -7.75],
      [15.6, 14.55, 0, -7.28]]);
    const poseR = pz(s, [[11.0, { ...pose('harap_', 0.35, 12), hl: 'piringMakan',
        tL: [408, 648, 1, 118, 632], tR: [632, 660, 1, 150, 642] }],
      [11.9, { ...jalan(s, 'harap_', 0.5), hl: 'piringMakan', hr: 'sendokMakan',
        tL: [408, 648, 1, 118, 632], tR: [632, 660, 1, 150, 642] }, 0.5],
      [13.6, { ...pose('harap_', 0.2, 14), hl: 'piringMakan', hr: 'sendokMakan', sit: 1,
        tL: [408, 648, 1, 118, 632], tR: [628, 640, 1, 150, 635] }, 0.85]]);
    return { cam: K(s, [[11.0, cam([13.45, 2.0, -2.0], [13.9, 1.0, -8.2], 52, 0)],
        [15.6, cam([14.0, 1.9, -2.3], [14.45, 0.98, -8.1], 51, 0), 'lin']]),
      foc: [14.2, 1.0, -8.0], ap: 0.0007, sh: [14.2, 0, -8.0], light: PASAR_L,
      world: dunia(s, { ...PAPAN, ...gerobakDi(11.15, -7.7) }, { rodaX: 11.15 }),
      act: [rig(s, RAKA, poseR, [rx[0], s > 14.2 ? 0.02 : 0, rx[2]], 1.05),
        rig(s, PEDAGANG, pose('tenang', 0.4, 8), [12.95, 0, -9.1], 1.0)] }; },
  // 2C makan pelan, menangis sambil tersenyum; mulut hanya bergerak saat dialog, diam saat mengunyah
  '2C': (f, l, s) => { const kunyah = sin((s - 15.6) * 2.85);
    const dialog = s > T[3] - 0.15 && s < T[3] + 3.1;
    const expr = dialog ? mulut(s, 'nangisSenyum', 'RAKA') : 'nangisSenyum_';
    const sendokY = dialog ? 648 : 648 - Math.max(0, kunyah) * 118;
    const poseR = { ...pose(expr, 0.18, dialog ? 6 : 15), sit: 1, hl: 'piringMakan', hr: 'sendokMakan',
      tL: [408, 648, 1, 118, 632], tR: [612 - Math.max(0, kunyah) * (dialog ? 0 : 42), sendokY, 1, 152, 632],
      headTilt: 4 + sin(s * 1.4) * 1.6 };
    return { cam: K(s, [[15.6, cam([13.5, 1.72, -3.0], [14.5, 1.02, -7.9], 49, 0)],
        [21.1, cam([13.7, 1.66, -3.25], [14.52, 1.02, -7.9], 48, 0), 'lin']]),
      foc: [14.52, 1.02, -7.7], ap: 0.0007, sh: [14.52, 0, -7.6], light: PASAR_L,
      world: dunia(s, { ...PAPAN }, {}),
      act: [rig(s, RAKA, poseR, [14.55, 0.05, -7.48], 1.07)] }; },
  // 3A wide: orang berjas menunjuk rak, kuli terus mengangkut ke mobil bak
  '3A': (f, l, s) => { const k1 = posK(s, [[21.1, 14.05, 0, -6.95], [23.4, 13.95, 0, -8.55], [25.5, 13.95, 0, -7.3]]);
    return { cam: K(s, [[21.1, cam([14.35, 2.5, 0.8], [14.55, 1.0, -8.4], 54, 0)],
        [25.5, cam([14.55, 2.4, 0.5], [14.65, 1.0, -8.4], 53, 0), 'lin']]),
      foc: [15.0, 1.0, -8.2], ap: 0.0007, sh: [15.0, 0, -8.2], light: PASAR_L,
      world: dunia(s, { ...BAK, ...PAPAN,
        karungB: { p: [k1[0], s < 23.4 ? -5 : 1.58, k1[2]], s: 1 },
        dusB: { p: [posK(s, [[21.1, 16.55, 0, -8.5], [25.5, 15.45, 0, -7.3]])[0], 1.58,
          posK(s, [[21.1, 16.55, 0, -8.5], [25.5, 15.45, 0, -7.3]])[2]], s: 1 } }, {}),
      act: [rig(s, JAS, tunjuk('stern', -0.62), [16.25, 0, -6.05], 1.04),
        rig(s, KULI1, s < 23.4 ? jalan(s, 'fokus_', -0.35) : panggul(s, 'fokus_', 'karungBeras', 0.4), k1, 1.01),
        rig(s, KULI2, panggul(s + 0.9, 'fokus_', 'dusMinyak', 0.35),
          posK(s, [[21.1, 16.55, 0, -8.5], [25.5, 15.45, 0, -7.3]]), 1.0),
        rig(s, PEDAGANG, pose('curiga_', 0.5, 10), [12.3, 0, -9.95], 1.0)] }; },
  // 3B tracking kuli ke bak; pedagang berteriak; warga kantong kecil berhenti depan rak kosong
  '3B': (f, l, s) => { const sh = kick(s, T[5] + 0.1, 0.028, 0.4);
    const ibuX = posK(s, [[25.5, 11.35, 0, -7.55], [28.6, 13.05, 0, -7.7], [29.8, 13.05, 0, -7.7]])[0];
    const poseP = pz(s, [[25.5, pose('curiga_', 0.5, 10)],
      [T[5] - 0.5, { ...pose(mulut(s, 'terkejut', 'PEDAGANG'), 0.55, 5), cr: 8,
        tR: [672, 528, 1, 168, 600], tL: [405, 690, 0, 100, 640] }, 0.45]]);
    return { cam: K(s, [[25.5, cam([13.05, 2.05, -1.7], [13.9, 1.02, -8.2], 52, sh)],
        [29.8, cam([13.7, 2.0, -2.0], [14.3, 1.02, -8.2], 52, 0), 'lin']]),
      foc: [14.1, 1.02, -8.1], ap: 0.0007, sh: [14.1, 0, -8.1], light: PASAR_L,
      world: dunia(s, { ...BAK, ...PAPAN, ...gerobakDi(11.7, -7.75),
        karungB: { p: [14.0, 1.58, posK(s, [[25.5, 13.95, 0, -7.3], [29.8, 14.1, 0, -6.85]])[2]], s: 1 } },
        { rodaX: 11.7 }),
      act: [rig(s, PEDAGANG, poseP, [12.05, 0, -8.95], 1.03),
        rig(s, KULI1, panggul(s, 'fokus_', 'karungBeras', 0.42),
          posK(s, [[25.5, 13.95, 0, -7.3], [29.8, 14.1, 0, -6.85]]), 1.0),
        rig(s, IBU, s < 28.6 ? jalanKantong(s, 'tenang', 0.5)
          : { ...pose('sedih_', 0.35, 14), hl: 'kantongKecil', tL: [415, 700, 1, 115, 645] },
          [ibuX, 0, -7.68], 0.98)] }; },
  // 3C close-up kantong kosong warga + rak kosong, reaction beat hening
  '3C': (f, l, s) => { return { cam: K(s, [[29.8, cam([12.45, 1.7, -3.4], [13.35, 1.0, -8.3], 48, 0)],
        [32.5, cam([12.6, 1.65, -3.6], [13.4, 1.0, -8.3], 47, 0), 'lin']]),
      foc: [13.3, 1.0, -8.2], ap: 0.0007, sh: [13.3, 0, -8.1], light: PASAR_L,
      world: dunia(s, { ...PAPAN }, {}),
      act: [rig(s, IBU, { ...pose('sedih_', 0.3, 16), hl: 'kantongKecil',
          tL: [430, 668, 1, 128, 638], tR: [618, 690, 1, 148, 648] }, [13.05, 0, -7.68], 1.04),
        rig(s, BAPAK, { ...pose('lelah_', 0.35, 14), hl: 'kantongKecil',
          tL: [415, 700, 1, 115, 645] }, [14.05, 0, -7.95], 1.0)] }; },
  // 4A lapak pengepul: Raka serahkan sekarung botol, pengepul menggeleng menunjuk papan
  '4A': (f, l, s) => { const geleng = s > 34.6 && s < 36.6 ? sin((s - 34.6) * 7.5) * 0.34 : 0;
    const poseR = pz(s, [[32.5, { ...pose('harap_', 0.45, 12), hr: 'karungBotol',
        tR: [640, 640, 1, 160, 635], tL: [428, 662, 1, 125, 640] }],
      [34.4, { ...pose('sedih_', 0.4, 14), tR: [632, 672, 1, 152, 645], tL: [420, 690, 1, 118, 645] }, 0.7]]);
    const poseP = pz(s, [[32.5, pose('tenang', -0.4, 10)],
      [34.6, { ...pose('lelah_', -0.4 + geleng, 12), tR: [300, 540, 1, 150, 600],
        tL: [405, 700, 0, 100, 640] }, 0.5]]);
    return { cam: K(s, [[32.5, cam([21.85, 2.15, -1.6], [22.35, 1.02, -8.6], 53, 0)],
        [36.8, cam([22.05, 2.05, -1.9], [22.4, 1.02, -8.6], 52, 0), 'lin']]),
      foc: [22.35, 1.02, -8.4], ap: 0.0007, sh: [22.35, 0, -8.4], light: PASAR_L,
      world: dunia(s, { ...gerobakDi(21.55, -7.7),
        karungBotol3D: { p: [22.35, s < 34.4 ? 0.55 : 0, -8.15], s: s < 33.4 ? 0.001 : 1 } },
        { rodaX: 21.55 }),
      act: [rig(s, RAKA, poseR, [21.55, 0, -7.7], 1.05),
        rig(s, PENGEPUL, poseP, [23.15, 0, -9.0], 1.02)] }; },
  // 4B insert papan BOTOL BEKAS 1 PERAK PER KARUNG terbaca, Raka menatap gerobak penuh
  '4B': (f, l, s) => { return { cam: K(s, [[36.8, cam([21.25, 1.78, -3.5], [21.95, 1.18, -8.5], 48, 0)],
        [39.2, cam([21.4, 1.72, -3.7], [22.0, 1.18, -8.5], 47, 0), 'lin']]),
      foc: [21.95, 1.18, -8.4], ap: 0.0007, sh: [21.95, 0, -8.3], light: PASAR_L,
      world: dunia(s, { ...gerobakDi(21.55, -7.7), karungBotol3D: { p: [22.35, 0, -8.15], s: 1 } },
        { rodaX: 21.55 }),
      act: [rig(s, RAKA, { ...pose('sedih_', -0.42, 15), hr: 'kantongKecil',
          tR: [620, 705, 1, 146, 648], tL: [358, 652, 1, 142, 650] }, [21.35, 0, -7.7], 1.06),
        rig(s, PENGEPUL, pose('lelah_', -0.35, 12), [23.15, 0, -9.0], 1.0)] }; },
  // 4C dialog Raka, jeda hening, menatap gerobak penuh lalu mulai menarik pergi pelan
  '4C': (f, l, s) => { const rx = posK(s, [[39.2, 21.55, 0, -7.7], [43.4, 21.55, 0, -7.7],
      [44.8, 22.15, 0, -7.7]])[0];
    const dialog = s > T[7] - 0.15 && s < T[7] + 3.3;
    const poseR = s < 43.4
      ? { ...pose(dialog ? mulut(s, 'sedih', 'RAKA') : 'sedih_', -0.3, 13), hr: 'kantongKecil',
          tR: [620, 705, 1, 146, 648], tL: [358, 652, 1, 142, 650] }
      : tarik(s, 'lelah_', 0.5);
    return { cam: K(s, [[39.2, cam([20.7, 1.9, -2.5], [21.6, 1.02, -8.1], 50, 0)],
        [44.8, cam([20.95, 1.85, -2.75], [21.85, 1.02, -8.1], 50, 0), 'lin']]),
      foc: [21.7, 1.02, -8.0], ap: 0.0007, sh: [21.7, 0, -8.0], light: PASAR_L,
      world: dunia(s, { ...gerobakDi(rx, -7.7, s > 43.4 ? Math.abs(sin(s * 6.5)) * 0.01 : 0),
        karungBotol3D: { p: [22.35, 0, -8.15], s: 1 } }, { rodaX: rx }),
      act: [rig(s, RAKA, poseR, [rx, 0, -7.7], 1.06)] }; },
  // 5A sore batu besar sama Episode 1: duduk, keluarkan botol kosong dari karung
  '5A': (f, l, s) => { const poseR = pz(s, [[44.8, { ...pose('lelah_', 0.25, 14), sit: 1,
        tR: [648, 700, 1, 162, 650], tL: [425, 680, 1, 130, 648] }],
      [46.6, { ...pose('curiga_', 0.15, 12), sit: 1, hr: 'botolAjaib', kosong: 1,
        tR: [645, 598, 1, 163, 632], tL: [430, 665, 1, 135, 645] }, 0.8]]);
    return { cam: K(s, [[44.8, cam([4.65, 1.9, -3.0], [6.05, 0.98, -8.5], 51, 0)],
        [48.6, cam([4.85, 1.84, -3.25], [6.1, 0.98, -8.5], 50, 0), 'lin']]),
      foc: [6.05, 0.98, -8.45], ap: 0.0007, sh: [6.1, 0, -8.45], light: SORE_L,
      world: dunia(s, { ...gerobakDi(10.15, -7.75), karungBotol3D: { p: [5.35, 0, -8.15], s: 0.72 } },
        { rodaX: 10.15, botolRedup: 1 }),
      act: [rig(s, RAKA, poseR, [6.15, 0.06, -8.32], 1.06)] }; },
  // 5B orbit pelan terbatas: denyut biru tipis sekali, putar botol, tulisan kecil terbaca, dialog
  '5B': (f, l, s) => { const u = (s - 48.6) / 5.2, ang = -0.34 + u * 0.52;
    const cx = 6.15 + Math.sin(ang) * 4.7, cz = -8.55 + Math.cos(ang) * 4.7;
    const pulse = Math.max(0, 1 - Math.abs(s - 50.05) / 0.55);
    const dialog = s > T[9] - 0.15 && s < T[9] + 2.6;
    const poseR = { ...pose(dialog ? mulut(s, 'terkejut', 'RAKA') : 'curiga_', 0.12 + u * 0.18, 9),
      sit: 1, hr: 'botolAjaib', kosong: 1, bp: q(pulse, 3),
      tR: [648, 572, 1, 164, 628], tL: [452, 632, 1, 142, 640] };
    return { cam: cam([cx, 1.56, cz], [6.15, 1.0, -8.55], 48, 0),
      foc: [6.15, 1.0, -8.55], ap: 0.0007, sh: [6.15, 0, -8.55], light: SORE_L,
      world: dunia(s, { ...gerobakDi(10.15, -7.75), karungBotol3D: { p: [5.35, 0, -8.15], s: 0.72 } },
        { rodaX: 10.15, botolRedup: 1, botolPulse: q(pulse, 3) }),
      act: [rig(s, RAKA, poseR, [6.15, 0.06, -8.32], 1.08)] }; },
  // 5C reaction beat: diam menatap botol, lalu menoleh ke arah pasar
  '5C': (f, l, s) => { const poseR = pz(s, [[53.8, { ...pose('terkejut_', 0.2, 10), sit: 1,
        hr: 'botolAjaib', kosong: 1, tR: [648, 588, 1, 164, 630], tL: [440, 650, 1, 138, 642] }],
      [54.9, { ...pose('harap_', 0.62, 6), sit: 1, hr: 'botolAjaib', kosong: 1,
        tR: [645, 610, 1, 162, 634], tL: [430, 665, 1, 135, 645] }, 0.7]]);
    return { cam: K(s, [[53.8, cam([4.95, 1.78, -3.5], [6.12, 1.0, -8.52], 49, 0)],
        [55.6, cam([5.2, 1.85, -3.25], [6.25, 1.0, -8.5], 50, 0), 'lin']]),
      foc: [6.15, 1.0, -8.5], ap: 0.0007, sh: [6.15, 0, -8.5], light: SORE_L,
      world: dunia(s, { ...gerobakDi(10.15, -7.75), karungBotol3D: { p: [5.35, 0, -8.15], s: 0.72 } },
        { rodaX: 10.15, botolRedup: 1 }),
      act: [rig(s, RAKA, poseR, [6.15, 0.06, -8.32], 1.07)] }; },
  // 6A petang: Raka menatap pasar yang mulai menutup lapak, memegang botol kosong
  '6A': (f, l, s) => { return { cam: K(s, [[55.6, cam([12.25, 2.15, -1.4], [13.35, 1.02, -8.3], 53, 0)],
        [59.0, cam([12.5, 2.05, -1.7], [13.45, 1.02, -8.3], 52, 0), 'lin']]),
      foc: [13.4, 1.02, -8.2], ap: 0.0007, sh: [13.4, 0, -8.2], light: PETANG_L,
      world: dunia(s, { ...PAPAN, ...gerobakDi(12.7, -7.75) }, { rodaX: 12.7, botolRedup: 1 }),
      act: [rig(s, RAKA, { ...pose('harap_', 0.45, 9), hr: 'botolAjaib', kosong: 1,
          tR: [645, 618, 1, 162, 632], tL: [358, 652, 1, 142, 650] }, [12.7, 0, -7.75], 1.06),
        rig(s, PEDAGANG, { ...pose('lelah_', -0.3, 14), tR: [655, 545, 1, 165, 600],
          tL: [400, 560, 1, 140, 605] }, [12.3, 0, -9.55], 1.0),
        rig(s, IBU, jalanKantong(s, 'tenang', -0.5),
          posK(s, [[55.6, 15.6, 0, -7.9], [59.0, 14.2, 0, -7.9]]), 0.97)] }; },
  // 6B kartu akhir BESAR terbaca penuh di atas pasar petang yang tetap hidup
  '6B': (f, l, s) => { const k = Math.min(pop(s, 59.15, 0.45, 1.1), 1.02);
    return { cam: K(s, [[59.0, cam([12.5, 2.05, -1.7], [13.45, 1.02, -8.3], 52, 0)],
        [TOTAL_S, cam([12.75, 2.1, -1.35], [13.55, 1.05, -8.3], 53, 0), 'lin']]),
      foc: [13.5, 1.05, -8.2], ap: 0.0007, sh: [13.5, 0, -8.2], light: PETANG_L,
      world: dunia(s, { ...PAPAN, ...gerobakDi(12.7, -7.75) }, { rodaX: 12.7, botolRedup: 1 }),
      act: [rig(s, RAKA, { ...pose('harap_', 0.45, 9), hr: 'botolAjaib', kosong: 1,
          tR: [645, 618, 1, 162, 632], tL: [358, 652, 1, 142, 650] }, [12.7, 0, -7.75], 1.06),
        rig(s, PEDAGANG, pose('lelah_', -0.3, 14), [12.3, 0, -9.55], 1.0),
        ...(s > 59.1 ? [X('fxAkhir', {}, [14.05, 2.18, -8.55], 0.94 * k, { order: 8 })] : [])] }; },
};
const LAIN = {
  THUMB: () => ({ cam: cam([12.05, 2.05, -1.8], [13.15, 1.02, -8.2], 52, 0), foc: [13.15, 1.02, -8.1],
    ap: 0.0007, hand: 0, sh: [13.15, 0, -8.1], light: PASAR_L,
    world: dunia(2, { ...BAK, ...PAPAN, ...gerobakDi(12.42, -7.65) }, { rodaX: 12.42 }),
    act: [rig(2, RAKA, { ...pose('terkejut_', 0.4, 8), hl: 'kantongKecil', blink: 0,
      tR: [352, 648, 1, 148, 648], tL: [420, 690, 1, 120, 640] }, [12.42, 0, -7.65], 1.08),
      rig(2, KULI1, panggul(2, 'fokus_', 'karungBeras', 0.4), [14.0, 0, -7.6], 1.0),
      rig(2, JAS, tunjuk('stern', -0.6), [16.25, 0, -6.05], 1.03)] }),
};
export const { SHOTS, shotAt, camAt, dofAt, lightFor, actorsAt, worldAt } =
  film({ TOTAL, ST, TR: {}, N, cahaya: PAGI, lain: LAIN });
