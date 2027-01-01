// story.js Pemulung Ep1 "Keinginan Seorang Pemulung" (naskah Achmad, suara Muse).
// Mulut diam saat narasi; hanya Raka/pedagang bergerak saat dialog (AMP).
import { clamp, sin, q, E, pop, cam, K, rig, pz, X, JL, film, kick } from './director.js';
import { PAGI, MENDUNG, SORE, SIANG, lampuMuka } from './lighting.js';
import { STARTS, TOTAL_S, AMP } from './vo-data.js';
export const TOTAL = Math.round(TOTAL_S * 30);
const T = STARTS;
const ST = [['1A',0],['1B',4.8],['2A',12.9],['2B',19.0],['2C',25.5],['3A',29.5],['3B',34.5],
  ['3C',38.5],['4A',43.5],['4B',49.0],['5A',52.5],['5B',59.5],['6A',70.0],['6B',77.5],['6C',84.5]]
  .map(([id, s]) => [id, Math.round(s * 30)]);
const RAKA = { cloth: '#7a5a3c', pant: '#6a6e76', skin: '#e8c8a8', hat: 'none', h1: 'rambut', hb: 'rambutB',
  rb: 'C', hair: '#1e1a20', lengan: 'pendek', mid: 'panjangKets', ks: ['#8a7a66', '#6a5a4a', '#5a4a3a'],
  baju: 'kaosRaka', seed: 41 };
const PEDAGANG = { cloth: '#3a6a8a', pant: '#4a4038', skin: '#d8a878', hat: 'peci', h1: 'rambut', hb: 'rambutB',
  rb: 'C', hair: '#3a3230', lengan: 'pendek', mid: 'panjangKets', seed: 53 };
const IBU = { cloth: '#a85a6a', pant: '#5a4a5a', skin: '#f0cfae', hat: 'none', h0: 'bobB', h1: 'bando',
  bando: '#e8e2d2', hb: 'rambutB', rb: 'H', hair: '#2a1e2e', mid: 'panjangKets', seed: 59 };
const BAPAK = { cloth: '#5a7a4a', pant: '#4a4a52', skin: '#d8a878', hat: 'none', h1: 'rambut', hb: 'rambutB',
  rb: 'C', hair: '#2a2426', lengan: 'pendek', mid: 'panjangKets', seed: 61 };
const ANAK = { cloth: '#e8a83a', pant: '#3a5a8a', skin: '#eec39a', hat: 'none', h1: 'rambut', hb: 'rambutB',
  rb: 'C', hair: '#241d28', lengan: 'pendek', mid: 'panjangKets', seed: 67 };
const mulut = (s, base, who) => { const a = AMP[who][Math.floor(s * 12)] || 0;
  return a > 0.16 ? base : base + '_'; };
const posK = (s, L) => { if (s <= L[0][0]) return L[0].slice(1);
  for (let i = 1; i < L.length; i++) if (s <= L[i][0]) {
    const u = clamp((s - L[i - 1][0]) / Math.max(0.01, L[i][0] - L[i - 1][0]));
    return [1, 2, 3].map((j) => q(L[i - 1][j] + (L[i][j] - L[i - 1][j]) * u, 3)); }
  return L[L.length - 1].slice(1); };
const pose = (expr, f = 0.3, nd = 8) => ({ expr, facing: f, look: f * 1.6, nd, headTilt: 5,
  tR: [630, 690, 1, 150, 650], tL: [405, 700, 0, 100, 640] });
// menarik gerobak: dua tangan ke belakang memegang gagang, badan condong
const tarik = (s, expr, f = 0.55) => ({ ...pose(expr, f, 11), ...JL(s, 1.02, 1.3),
  tR: [345, 655, 1, 150, 655], tL: [365, 690, 0, 110, 660], lean: 7 });
const jalan = (s, expr, f = 0.5) => ({ ...pose(expr, f, 9), ...JL(s, 1.02, 1.3) });
const bungkuk = (expr, f = 0.4) => ({ ...pose(expr, f, 26), cr: 16, lean: 12,
  tR: [665, 800, 1, 175, 640], tL: [420, 720, 0, 120, 640] });
const jongkok = (expr, f = 0.3) => ({ ...pose(expr, f, 20), sit: 0.72, cr: 14,
  tR: [660, 740, 1, 170, 640], tL: [425, 700, 1, 150, 648] });
const pegangBotol = (expr, f = 0.15) => ({ ...pose(expr, f, 10), hr: 'botolAjaib',
  tR: [650, 585, 1, 165, 632], tL: [430, 660, 1, 160, 652] });
// gerobak di belakang Raka (arah jalan +x): pusat gerobak = rakaX-1.72
const gerobakDi = (rx, rz = -7.5, goyang = 0) => ({ gerobak: { p: [rx - 1.45, goyang, rz - 0.38], r: [0, 0, goyang * 2.2], s: 1 },
  rodaKiri: { p: [rx - 1.45, goyang, rz - 0.86], r: [0, 0, 0], s: 1 },
  rodaKanan: { p: [rx - 1.45, goyang, rz + 0.10], r: [0, 0, 0], s: 1 } });
const dunia = (s, p = {}, extra = {}) => ({ p, t: s, rodaX: extra.rodaX ?? 0, ...extra });
const GANG = { ...MENDUNG, titik: [lampuMuka(-10, -5.2, 0, 5)] };
const WARUNG_L = { ...SIANG, titik: [lampuMuka(-1.9, -5.4, 0, 5)] };
const SORE_L = { ...SORE, titik: [{ c: '#5ab8ff', i: 5, p: [5.2, 0.7, -8.6], d: 4 }, lampuMuka(6, -5.2, 0, 5)] };
const PASAR_L = { ...PAGI, fogD: 0.004, ex: 0.74, titik: [lampuMuka(15, -5.2, 0, 6)] };
const jauh = { gerobak: { p: [-30, 0, -7.5], s: 1 }, rodaKiri: { p: [-30, 0, -8], s: 1 },
  rodaKanan: { p: [-30, 0, -7], s: 1 }, botolAjaib: { p: [5.15, 0, -8.95], s: 1 },
  botolPlastik: { p: [-8.55, 0, -8.35], s: 1 }, batuKecil: { p: [4.62, 0, -7.02], s: 1 },
  papanBeras: { p: [12.3, 0, -8.78], s: 1 } };

const N = {
  // 1A wide gang: Raka menarik gerobak masuk frame, warga pagi di kejauhan
  '1A': (f, l, s) => { const rx = posK(s, [[0, -12.6, 0, -7.5], [4.8, -10.3, 0, -7.5]])[0];
    return { cam: K(s, [[0, cam([-11.3, 1.9, -2.9], [-11.2, 1.0, -7.8], 53, 0)],
        [4.8, cam([-10.6, 1.85, -3.1], [-10.7, 1.0, -7.8], 52, 0), 'lin']]),
      foc: [-10.4, 1.0, -7.6], ap: 0.0007, sh: [-10.4, 0, -7.6], light: GANG,
      world: dunia(s, { ...jauh, ...gerobakDi(rx, -7.5, Math.abs(sin(s * 6.5)) * 0.012) }, { rodaX: rx }),
      act: [rig(s, RAKA, tarik(s, 'lelah_'), [rx, 0, -7.5], 1.04),
        rig(s, IBU, jalan(s + 2, 'tenang', -0.5), posK(s, [[0, -7.2, 0, -8.9], [4.8, -8.6, 0, -8.9]]), 0.94),
        rig(s, ANAK, pose('harap_', -0.3), [-12.9, 0, -8.75], 0.72)] }; },
  // 1B side tracking: lihat botol plastik, berhenti, bungkuk ambil, masukkan gerobak, jalan lagi
  '1B': (f, l, s) => { const rx = posK(s, [[4.8, -10.3, 0, -7.5], [6.6, -9.35, 0, -7.5],
      [10.6, -9.35, 0, -7.5], [12.9, -8.15, 0, -7.5]])[0];
    const poseR = pz(s, [[4.8, tarik(s, 'lelah_')],
      [6.7, { ...pose('lelah_', 0.45, 14), tR: [345, 655, 1, 150, 655], tL: [405, 700, 0, 100, 640] }, 0.5],
      [7.6, bungkuk('fokus_'), 0.7],
      [9.2, { ...pose('lelah_', -0.35, 12), tR: [345, 620, 1, 150, 640] }, 0.7],
      [10.7, tarik(s, 'lelah_'), 0.6]]);
    const botolAda = s < 8.6;
    return { cam: K(s, [[4.8, cam([-9.6, 1.6, -3.6], [-9.7, 0.95, -7.7], 50, 0)],
        [12.9, cam([-8.5, 1.55, -3.8], [-8.8, 0.95, -7.7], 50, 0), 'lin']]),
      foc: [rx, 0.95, -7.6], ap: 0.0007, sh: [rx, 0, -7.6], light: GANG,
      world: dunia(s, { ...jauh, ...gerobakDi(rx, -7.5, s > 10.7 ? Math.abs(sin(s * 6.5)) * 0.012 : 0),
        botolPlastik: { p: [-8.55, 0, -8.35], s: botolAda ? 1 : 0.001 } }, { rodaX: rx }),
      act: [rig(s, RAKA, poseR, [rx, 0, -7.5], 1.05)] }; },
  // 2A wide warung: Raka tiba, gerobak parkir kiri, pedagang + pembeli makan
  '2A': (f, l, s) => { const rx = posK(s, [[12.9, -4.6, 0, -7.3], [16.5, -2.75, 0, -7.45],
      [19.0, -2.75, 0, -7.45]])[0];
    return { cam: K(s, [[12.9, cam([-2.7, 2.05, -2.7], [-2.6, 1.05, -8.2], 54, 0)],
        [19.0, cam([-2.55, 1.95, -3.0], [-2.55, 1.05, -8.2], 53, 0), 'lin']]),
      foc: [-2.0, 1.05, -8.0], ap: 0.0007, sh: [-2.0, 0, -8.0], light: WARUNG_L,
      world: dunia(s, { ...jauh, ...gerobakDi(rx, -7.45, s < 16.5 ? Math.abs(sin(s * 6.5)) * 0.01 : 0) }, { rodaX: rx }),
      act: [rig(s, RAKA, s < 16.5 ? tarik(s, 'lelah_') : pose('sedih_', 0.35, 12), [rx, 0, -7.45], 1.04),
        rig(s, PEDAGANG, pose('tenang', 0.1, 6), [-1.35, 0, -9.75], 1.0),
        rig(s, BAPAK, { ...pose('tenang', -0.4, 14), sit: 1 }, [-3.85, -0.02, -8.05], 0.98),
        rig(s, IBU, { ...pose('tenang', 0.45, 14), sit: 1 }, [0.42, -0.02, -8.15], 0.96)] }; },
  // 2B over-shoulder etalase + insert koin di telapak, ekspresi murung
  '2B': (f, l, s) => { const poseR = pz(s, [[19.0, pose('sedih_', 0.3, 12)],
      [20.6, { ...pose('sedih_', 0.15, 18), hr: 'koin', tR: [640, 640, 1, 160, 640],
        tL: [470, 665, 1, 155, 648] }, 0.7],
      [23.6, { ...pose('lelah_', 0.1, 16), hr: 'koin', tR: [640, 640, 1, 160, 640],
        tL: [520, 620, 1, 160, 640] }, 0.6]]);
    return { cam: K(s, [[19.0, cam([-3.55, 1.72, -5.3], [-1.95, 1.15, -8.7], 50, 0)],
        [25.5, cam([-3.35, 1.66, -5.55], [-2.1, 1.1, -8.6], 49, 0), 'lin']]),
      foc: [-2.3, 1.1, -8.2], ap: 0.0007, sh: [-2.4, 0, -8.0], light: WARUNG_L,
      world: dunia(s, { ...jauh, ...gerobakDi(-2.75, -7.45) }, { rodaX: -2.75 }),
      act: [rig(s, RAKA, poseR, [-2.75, 0, -7.45], 1.06),
        rig(s, PEDAGANG, pose('tenang', -0.25, 8), [-1.35, 0, -9.75], 1.0)] }; },
  // 2C medium: tangan terangkat mau pesan, urung, menunduk, berbalik pergi narik gerobak
  '2C': (f, l, s) => { const rx = posK(s, [[25.5, -2.75, 0, -7.45], [27.6, -2.75, 0, -7.45],
      [29.5, -1.55, 0, -7.4]])[0];
    const poseR = pz(s, [[25.5, { ...pose('sedih_', 0.3, 12), tR: [665, 560, 1, 165, 635] }],
      [26.8, pose('lelah_', 0.15, 20), 0.7],
      [27.7, tarik(s, 'lelah_'), 0.6]]);
    return { cam: K(s, [[25.5, cam([-0.7, 1.68, -4.1], [-2.3, 1.02, -7.9], 50, 0)],
        [29.5, cam([-0.35, 1.64, -4.3], [-1.9, 1.02, -7.9], 50, 0), 'lin']]),
      foc: [-2.2, 1.02, -7.8], ap: 0.0007, sh: [-2.2, 0, -7.8], light: WARUNG_L,
      world: dunia(s, { ...jauh, ...gerobakDi(rx, -7.45, s > 27.7 ? Math.abs(sin(s * 6.5)) * 0.01 : 0) }, { rodaX: rx }),
      act: [rig(s, RAKA, poseR, [rx, 0, -7.45], 1.05),
        rig(s, PEDAGANG, pose('tenang', -0.35, 8), [-1.35, 0, -9.75], 1.0)] }; },
  // 3A wide desa sore: jalan kiri ke kanan narik gerobak, daun bergerak
  '3A': (f, l, s) => { const rx = posK(s, [[29.5, 3.1, 0, -7.5], [34.5, 5.55, 0, -7.5]])[0];
    return { cam: K(s, [[29.5, cam([5.9, 2.1, -2.8], [5.7, 1.0, -8.0], 53, 0)],
        [34.5, cam([6.3, 2.0, -3.0], [6.0, 1.0, -8.0], 52, 0), 'lin']]),
      foc: [5.8, 1.0, -7.8], ap: 0.0007, sh: [5.8, 0, -7.8], light: SORE_L,
      world: dunia(s, { ...jauh, ...gerobakDi(rx, -7.5, Math.abs(sin(s * 6.5)) * 0.014) }, { rodaX: rx }),
      act: [rig(s, RAKA, tarik(s, 'lelah_'), [rx, 0, -7.5], 1.04)] }; },
  // 3B roda kena batu: shake kecil, reaction beat lihat cahaya biru, pindahkan batu
  '3B': (f, l, s) => { const sh = kick(s, 35.0, 0.035, 0.4);
    const poseR = pz(s, [[34.5, tarik(s, 'lelah_')],
      [35.05, { ...pose('terkejut_', 0.5, 8), cr: 6, lean: 10, tR: [345, 640, 1, 150, 650],
        tL: [365, 675, 0, 110, 655] }, 0.25],
      [36.2, bungkuk('fokus_', 0.35), 0.7],
      [37.5, pose('curiga_', -0.45, 14), 0.7]]);
    const batuP = posK(s, [[34.5, 4.62, 0, -7.02], [36.9, 4.62, 0, -7.02], [37.6, 4.15, 0, -6.75]]);
    return { cam: K(s, [[34.5, cam([4.2, 1.35, -4.3], [5.2, 0.8, -7.7], 50, sh)],
        [38.5, cam([4.45, 1.5, -4.5], [5.35, 0.85, -7.8], 50, 0), 'lin']]),
      foc: [5.2, 0.85, -7.7], ap: 0.0007, sh: [5.3, 0, -7.7], light: SORE_L,
      world: dunia(s, { ...jauh, ...gerobakDi(5.55, -7.5), batuKecil: { p: batuP, s: 1 } }, { rodaX: 5.55 }),
      act: [rig(s, RAKA, poseR, [5.55, 0, -7.5], 1.05)] }; },
  // 3C jalan dua langkah ke rerumputan, jongkok ambil botol bercahaya, dialog
  '3C': (f, l, s) => { const rx = posK(s, [[38.5, 5.55, 0, -7.5], [40.0, 5.45, 0, -8.35],
      [43.5, 5.45, 0, -8.35]])[0];
    const poseR = pz(s, [[38.5, jalan(s, 'curiga_', -0.3)],
      [40.1, jongkok('curiga_', -0.2), 0.7],
      [41.3, { ...jongkok(mulut(s, 'terkejut', 'RAKA'), -0.1), hr: 'botolAjaib',
        tR: [650, 600, 1, 165, 632] }, 0.7]]);
    return { cam: K(s, [[38.5, cam([4.3, 1.55, -4.9], [5.35, 0.85, -8.3], 50, 0)],
        [43.5, cam([4.55, 1.45, -5.15], [5.4, 0.85, -8.35], 49, 0), 'lin']]),
      foc: [5.35, 0.85, -8.3], ap: 0.0007, sh: [5.4, 0, -8.3], light: SORE_L,
      world: dunia(s, { ...jauh, ...gerobakDi(5.55, -7.5),
        botolAjaib: { p: [5.15, 0, -8.95], s: s < 41.0 ? 1 : 0.001 } }, { rodaX: 5.55 }),
      act: [rig(s, RAKA, poseR, [rx, 0, s < 40 ? -7.5 - (s - 38.5) * 0.57 : -8.35], 1.05)] }; },
  // 4A baca tulisan, tertawa, buka tutup, minum habis
  '4A': (f, l, s) => { const poseR = pz(s, [[43.5, { ...jongkok(mulut(s, 'curiga', 'RAKA'), -0.05),
        hr: 'botolAjaib', tR: [650, 565, 1, 165, 630], nd: 6 }],
      [45.2, { ...jongkok(mulut(s, 'harap', 'RAKA'), 0.05), hr: 'botolAjaib',
        tR: [650, 575, 1, 165, 632], headTilt: -4 }, 0.6],
      [47.2, { ...jongkok('lelah_', 0.0), hr: 'botolAjaib', tR: [615, 470, 1, 160, 625],
        nd: -12, headTilt: -8 }, 0.7]]);
    return { cam: K(s, [[43.5, cam([4.6, 1.5, -5.2], [5.42, 0.9, -8.35], 49, 0)],
        [49.0, cam([4.8, 1.45, -5.4], [5.42, 0.9, -8.35], 48, 0), 'lin']]),
      foc: [5.42, 0.9, -8.35], ap: 0.0007, sh: [5.45, 0, -8.35], light: SORE_L,
      world: dunia(s, { ...jauh, ...gerobakDi(5.55, -7.5),
        botolAjaib: { p: [5.15, 0, -8.95], s: 0.001 } }, { rodaX: 5.55, botolRedup: s > 47.6 ? 1 : 0 }),
      act: [rig(s, RAKA, poseR, [5.45, 0, -8.35], 1.06)] }; },
  // 4B botol kosong meredup, hela napas, jalan ke batu besar lalu duduk
  '4B': (f, l, s) => { const rx = posK(s, [[49.0, 5.45, 0, -8.35], [50.6, 6.0, 0, -8.5],
      [52.5, 6.15, 0, -8.55]])[0];
    const poseR = pz(s, [[49.0, { ...jongkok('lelah_', 0.1), hr: 'botolAjaib', tR: [650, 620, 1, 165, 635] }],
      [50.0, { ...jalan(s, 'lelah_', 0.45), hr: 'botolAjaib', tR: [650, 640, 1, 160, 640] }, 0.6],
      [51.6, { ...pose('sedih_', 0.2, 12), sit: 1, hr: 'botolAjaib', tR: [650, 640, 1, 160, 640],
        tL: [425, 660, 1, 155, 650] }, 0.8]]);
    return { cam: K(s, [[49.0, cam([4.9, 1.7, -4.6], [5.8, 0.95, -8.4], 51, 0)],
        [52.5, cam([5.2, 1.65, -4.8], [6.05, 0.95, -8.5], 50, 0), 'lin']]),
      foc: [5.9, 0.95, -8.45], ap: 0.0007, sh: [6.0, 0, -8.45], light: SORE_L,
      world: dunia(s, { ...jauh, ...gerobakDi(5.55, -7.5),
        botolAjaib: { p: [5.15, 0, -8.95], s: 0.001 } }, { rodaX: 5.55, botolRedup: 1 }),
      act: [rig(s, RAKA, poseR, [rx, s > 51.6 ? 0.28 : 0, -8.5], 1.05)] }; },
  // 5A orbit pelan terbatas: duduk di batu ucapkan keinginan
  '5A': (f, l, s) => { const u = (s - 52.5) / 7; const ang = -0.32 + u * 0.5;
    const cx = 6.15 + Math.sin(ang) * 3.6, cz = -8.55 + Math.cos(ang) * 3.6;
    const poseR = { ...pose(mulut(s, 'sedih', 'RAKA'), 0.15 + u * 0.2, 10), sit: 1, hr: 'botolAjaib',
      tR: [650, 640, 1, 160, 640], tL: [425, 660, 1, 155, 650] };
    return { cam: cam([cx, 1.62, cz], [6.15, 1.0, -8.55], 49, 0),
      foc: [6.15, 1.0, -8.55], ap: 0.0007, sh: [6.15, 0, -8.55], light: SORE_L,
      world: dunia(s, { ...jauh, ...gerobakDi(8.6, -7.7),
        botolAjaib: { p: [5.15, 0, -8.95], s: 0.001 } }, { rodaX: 8.6, botolRedup: 1 }),
      act: [rig(s, RAKA, poseR, [6.15, 0.28, -8.55], 1.06)] }; },
  // 5B keinginan selesai, tertawa kecil, botol ke gerobak, berdiri, jalan pulang
  '5B': (f, l, s) => { const rx = posK(s, [[59.5, 6.15, 0, -8.55], [64.5, 6.15, 0, -8.55],
      [66.0, 7.0, 0, -8.2], [70.0, 8.9, 0, -7.9]])[0];
    const poseR = pz(s, [[59.5, { ...pose(mulut(s, 'harap', 'RAKA'), 0.25, 8), sit: 1, hr: 'botolAjaib',
        tR: [650, 630, 1, 160, 638], tL: [425, 660, 1, 155, 650] }],
      [65.2, { ...pose('harap_', 0.4, 10), tR: [345, 640, 1, 150, 650], tL: [380, 690, 0, 110, 655] }, 0.8],
      [66.2, tarik(s, 'lelah_'), 0.6]]);
    return { cam: K(s, [[59.5, cam([4.7, 1.75, -4.7], [6.4, 1.0, -8.4], 51, 0)],
        [70.0, cam([6.6, 1.85, -4.4], [8.2, 1.0, -8.1], 52, 0), 'lin']]),
      foc: [7.0, 1.0, -8.3], ap: 0.0007, sh: [7.0, 0, -8.3], light: SORE_L,
      world: dunia(s, { ...jauh, ...gerobakDi(s < 66 ? 8.6 : rx + 1.9, -7.9,
        s > 66.2 ? Math.abs(sin(s * 6.5)) * 0.012 : 0),
        botolAjaib: { p: [5.15, 0, -8.95], s: 0.001 } }, { rodaX: rx, botolRedup: 1 }),
      act: [rig(s, RAKA, poseR, [rx, s < 65.2 ? 0.28 : 0, s < 66 ? -8.55 : -7.9], 1.05)] }; },
  // 6A pasar pagi wide: pembeli berjalan, kios ramai (dissolve waktu via cut + cahaya pagi)
  '6A': (f, l, s) => { return { cam: K(s, [[70.0, cam([15.1, 2.6, -2.6], [15.0, 1.05, -8.6], 54, 0)],
        [77.5, cam([14.2, 2.2, -3.4], [14.0, 1.05, -8.7], 52, 0), 'lin']]),
      foc: [14.6, 1.05, -8.6], ap: 0.0007, sh: [14.6, 0, -8.6], light: PASAR_L,
      world: dunia(s, { ...jauh }, {}),
      act: [rig(s, PEDAGANG, pose('tenang', 0.1, 8), [12.3, 0, -9.95], 1.0),
        rig(s, IBU, jalan(s, 'tenang', 0.55), posK(s, [[70, 13.2, 0, -7.6], [77.5, 15.6, 0, -7.6]]), 0.97),
        rig(s, BAPAK, jalan(s + 1.5, 'tenang', -0.55), posK(s, [[70, 17.6, 0, -7.9], [77.5, 15.2, 0, -7.9]]), 0.99),
        rig(s, ANAK, jalan(s + 3, 'harap_', 0.5), posK(s, [[70, 11.6, 0, -7.2], [77.5, 13.4, 0, -7.2]]), 0.74)] }; },
  // 6B tracking melewati papan harga: beras, telur, minyak, daging terbaca
  '6B': (f, l, s) => { const cx = posK(s, [[77.5, 12.3, 0, 0], [79.3, 12.3, 0, 0], [80.6, 15.1, 0, 0],
      [82.0, 15.1, 0, 0], [83.2, 17.9, 0, 0], [84.5, 18.6, 0, 0]])[0];
    return { cam: cam([cx, 1.58, -5.7], [cx, 1.2, -8.8], 46, 0),
      foc: [cx, 1.2, -8.8], ap: 0.0007, sh: [cx, 0, -8.6], light: PASAR_L,
      world: dunia(s, { ...jauh }, {}),
      act: [rig(s, PEDAGANG, pose('curiga_', 0.2, 10), [12.3, 0, -9.95], 1.0),
        rig(s, IBU, pose('terkejut_', -0.3, 10), [15.85, 0, -8.15], 0.97),
        rig(s, BAPAK, pose('curiga_', 0.35, 10), [18.55, 0, -8.2], 0.99)] }; },
  // 6C pedagang angkat papan, jeda, teriak (shake kecil), kerumunan, dolly back, kartu akhir
  '6C': (f, l, s) => { const sh = kick(s, T[17] + 0.15, 0.03, 0.45);
    const papanP = posK(s, [[84.5, 12.3, 0, -8.78], [85.6, 12.3, 0, -8.78],
      [86.3, 11.95, 0.5, -9.0], [TOTAL_S, 11.95, 0.5, -9.0]]);
    const poseP = pz(s, [[84.5, pose('curiga_', 0.15, 14)],
      [85.7, { ...pose('terkejut_', 0.1, 6), tR: [660, 560, 1, 165, 635], tL: [400, 560, 1, 155, 640] }, 0.7],
      [T[17], { ...pose(mulut(s, 'terkejut', 'PEDAGANG'), 0.05, 4), cr: 8,
        tR: [660, 545, 1, 165, 632], tL: [400, 545, 1, 155, 638] }, 0.4]]);
    return { cam: K(s, [[84.5, cam([12.35, 1.7, -5.0], [12.32, 1.15, -9.2], 49, sh)],
        [TOTAL_S - 3.0, cam([12.6, 1.95, -3.6], [12.9, 1.05, -8.8], 53, 0), 'io'],
        [TOTAL_S, cam([12.6, 1.95, -3.6], [12.9, 1.05, -8.8], 53, 0), 'lin']]),
      foc: [12.4, 1.1, -9.0], ap: 0.0007, sh: [12.5, 0, -8.8], light: PASAR_L,
      world: dunia(s, { ...jauh, papanBeras: { p: papanP, s: 1 } }, {}),
      act: [rig(s, PEDAGANG, poseP, [11.95, 0, -8.6], 1.04),
        rig(s, IBU, pose('terkejut_', -0.45, 8), [13.55, 0, -8.1], 0.97),
        rig(s, BAPAK, pose('terkejut_', -0.5, 8), [14.35, 0, -8.35], 0.99),
        rig(s, ANAK, pose('terkejut_', -0.4, 8), [11.35, 0, -8.2], 0.74),
        ...(s > TOTAL_S - 3.0 ? [X('fxAkhir', {}, [12.9, 1.62, -8.9],
          0.56 * Math.min(pop(s, TOTAL_S - 3.0, 0.45, 1.12), 1.02), { order: 8 })] : [])] }; },
};
const LAIN = {
  THUMB: () => ({ cam: cam([4.9, 1.75, -4.7], [6.0, 1.0, -8.4], 51, 0), foc: [5.9, 1.0, -8.4],
    ap: 0.0007, hand: 0, sh: [6.0, 0, -8.4], light: SORE_L,
    world: dunia(2, { ...jauh, ...gerobakDi(8.6, -7.7), botolAjaib: { p: [5.15, 0, -8.95], s: 0.001 } }, { rodaX: 7.6 }),
    act: [rig(2, RAKA, { ...pose('harap_', 0.2, 8), sit: 1, hr: 'botolAjaib', blink: 0,
      tR: [650, 610, 1, 160, 636], tL: [425, 660, 1, 155, 650] }, [6.15, 0.28, -8.55], 1.08)] }),
};
export const { SHOTS, shotAt, camAt, dofAt, lightFor, actorsAt, worldAt } =
  film({ TOTAL, ST, TR: {}, N, cahaya: PAGI, lain: LAIN });
