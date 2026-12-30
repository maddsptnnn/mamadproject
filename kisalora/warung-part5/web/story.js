// story.js: Warung Sebelah PART 5 TAMAT. 16 shot, VO ElevenLabs.
// Hook outcome: Bram tertawa -> wajah berubah; rewind pagi pembuktian; buku dibuka,
// halaman cap 12-03-2006 terbaca; Rudi mengaku; Ibu menang; seminggu kemudian gerobak Rudi.
import { clamp, sin, q, E, pop, cam, K, m, daun, potret, film, rig, pz, X } from './director.js';
import { PAGI, SIANG } from './lighting.js';
import { STARTS, TOTAL_S, AMP } from './vo-data.js';
export const TOTAL = Math.round(TOTAL_S * 30);
const T = STARTS;
const B = {}; for (let i = 1; i <= 16; i++) B[i + 'A'] = i === 1 ? 0 : T[String(i).padStart(2, '0')] - 0.32;
const ST = Object.entries(B).map(([id, s]) => [id, Math.round(s * 30)]);
const TR = {};
const CAHAYA = { ...PAGI, az: 58, kartu: 1.55, hemi: 2.7, el: 38, ex: 1.14, sat: 1.12, kx: 0.78, bay: 12, top: '#2f8fd8', hor: '#ffdfae', fog: '#f2dfc6', fogD: 0.0085, cov: 0.16, awS: '#d8e4ee' };
const ISTIMEWA = { ...CAHAYA, mutu: { sinar: 0.7, pendar: 0.8, licin: 0.35, env: 1.0 } };
const SIANG2 = { ...CAHAYA, ...SIANG, az: 58, kartu: 1.55, hemi: 2.45, kx: 0.64, sat: 1.1, top: '#2f8fd8', hor: '#ffe9c4' };
const MAMAD = { cloth: '#e8a91c', pant: '#2e3448', skin: '#eec39a', hat: 'none', h1: 'topiBis', hb: 'topiBisB', topi: '#22355e', lidah: '#182747', hair: '#2a2230', bx: 'kaosMamad', lengan: 'pendek', mid: 'panjangKets', ks: ['#f7f4ee', '#ffffff', '#22355e'], seed: 3 };
const IBU = { cloth: '#c65a3a', pant: '#4a2f2a', skin: '#e2a878', hat: 'none', h0: 'sanggulRendah', h1: 'rambut', hb: 'rambutB', rb: 'J', hair: '#6a574c', bx: 'blusIbu', apron: '#f6ead2', mid: 'batikRok', seed: 5 };
const RUDI = { cloth: '#2e7d4f', pant: '#6a4a34', skin: '#eec39a', hat: 'none', h1: 'rambut', hb: 'rambutB', rb: 'E', hair: '#241d28', apron: '#22242c', lengan: 'pendek', seed: 11 };
const BRAM = { cloth: '#2e3448', pant: '#22242c', skin: '#eec39a', hat: 'none', h1: 'rambut', hb: 'rambutB', rb: 'C', hair: '#1c1a24', bx: 'jasBram', stache: '#1c1a24', seed: 17 };
const JURI = { cloth: '#e8dcc4', pant: '#5a4a3a', skin: '#e2a878', hat: 'none', h1: 'perak', hb: 'perakB', bx: 'celemekJuri', specs: 1, stache: '#e8e4da', seed: 19 };
const PANITIA = { cloth: '#2456a8', pant: '#2e3448', skin: '#e8b488', hat: 'none', h1: 'rambut', hb: 'rambutB', rb: 'A', hair: '#241d28', bx: 'blazerPanitia', seed: 23 };
const PEL1 = { cloth: '#3f8f7a', pant: '#4a4460', skin: '#e8b488', hat: 'cap', cap: '#c9342c', shoe: '#2b2140', seed: 8 };
const PEL2 = { cloth: '#8a6fc9', pant: '#3b3f5e', skin: '#e8b488', hat: 'hair', hair: '#2a2230', seed: 6 };
const PEL3 = { cloth: '#e8e2d2', pant: '#5a4a3a', skin: '#eec39a', hat: 'bald', stache: '#e8e4da', shoe: '#7a4a2c', seed: 9 };
const PEL4 = { cloth: '#c95a7a', pant: '#4a3a4a', skin: '#e8b488', hat: 'hijab', scarf: '#f2d8e2', seed: 7 };
const PEL5 = { cloth: '#4a8fd0', pant: '#3b3f5e', skin: '#eec39a', hat: 'hair', hair: '#2a2230', seed: 12 };
const PEL6 = { cloth: '#e8564a', pant: '#3b3f5e', skin: '#e8b488', hat: 'hair', hair: '#4a3226', seed: 14 };
const mulut = (who, s) => { const a = (AMP[who] || [])[clamp(Math.floor(s * 12), 0, 99999)] || 0; return a > 0.1 ? q(0.15 + a * 0.95) : undefined; };
const bicara = (p, who, s, expr) => { p.open = mulut(who, s); if (p.open !== undefined && expr) p.expr = expr; return p; };
const dunia = (s) => ({ p: {}, t: s });
const kartu = (t, s, t0, pos, skala = 1, z = 150) => { const u = pop(s, t0, 0.45, 1.5); if (u <= 0.02) return [];
  return [X('fxKartu', { t, z }, pos, skala * Math.min(u, 1.12), { order: 7 })]; };
const daunJatuh = (s) => [0, 1, 2].map((i) => { const u = ((s * 0.16 + i * 0.37) % 1);
  return daun(0, [-2.2 + i * 2.1, 3.4 - u * 3.1, -6.4 - i * 1.8], [0.16, 0, 0], i * 2.4 + s, 0.09, i % 2 ? '#7bab4c' : '#a8c256'); }).flat();
// penonton: merekam HP / tepuk tangan / heboh
const penonton = (s, mode = 0) => {
  const tepuk = mode === 2 ? Math.abs(sin(s * 7)) * 60 : 0;
  const P = (c, x, z, f, lk) => rig(s, c, { expr: mode === 2 ? 'kagum' : mode === 1 ? 'oh' : 'kepo', facing: f, look: lk, nd: 7,
    headTilt: q(4 * sin(s * 1.6 + x)), tR: [q(640 - tepuk, 0), q(560 - tepuk * 0.4, 0), 1, 168, 625], hr: mode === 2 ? undefined : 'ponsel',
    tL: [q(400 + tepuk, 0), q(600 - tepuk * 0.4, 0), 1, 165, 640] }, [x, 0, z], 0.9);
  return [P(PEL5, -3.9, -5.4, 0.45, 0.75), P(PEL2, 3.9, -5.4, -0.45, -0.75), P(PEL3, -3.5, -4.7, 0.3, 0.5), P(PEL6, 3.5, -4.7, -0.3, -0.55),
    m({ ...PEL1, expr: 'fokus', L: 'hold', R: 'hold', nd: 12 }, [-4.6, 0, -11.3], 0.95, { px: 520, isi: 0, garis: 0 }),
    m({ ...PEL4, expr: 'fokus', L: 'hold', R: 'point', nd: 12, facing: -0.3, look: -0.5 }, [4.6, 0, -11.3], 0.95, { px: 520, isi: 0, garis: 0 })];
};
const DIAM = { expr: 'ramah', facing: 0.2, look: 0.3, tR: [604, 712, 0, 98, 640], tL: [396, 712, 0, 98, 640] };
// posisi panggung pembuktian (kontinuitas)
const P_IBU = [-1.25, 0, -7.1], P_MAMAD = [-2.45, 0, -7.0], P_BRAM = [1.75, 0, -7.1], P_RUDI = [2.95, 0, -7.35], P_JURI = [0.35, 0, -7.05];
const poseIbuBuku = (hr) => ({ expr: 'tenang', facing: 0.35, look: 0.55, nd: 9, headTilt: 5, tR: [665, 600, 1, 168, 635], hr, tL: [430, 640, 1, 175, 675] });
const poseBram = (expr, f = -0.6) => ({ expr, facing: f, look: f * 1.5, nd: 7, headTilt: 4, nf: 3, tR: [680, 600, 1, 165, 635], tL: [396, 712, 0, 98, 640] });
const poseRudi = (expr, f = -0.55) => ({ expr, facing: f, look: f * 1.5, nd: 12, headTilt: 8, tR: [630, 680, 1, 155, 655], tL: [400, 700, 1, 145, 655] });
const poseJuri = (expr, f = -0.4) => ({ expr, facing: f, look: f * 1.5, nd: 9, headTilt: 5, tR: [690, 560, 1, 170, 625], tL: [400, 690, 1, 150, 660] });
const poseMamad = (expr, f = 0.5) => ({ expr, facing: f, look: f * 1.5, nd: 8, headTilt: 5, tR: [700, 560, 1, 170, 620], tL: [396, 712, 0, 98, 640] });
const posePanitia = (expr = 'ramah') => ({ expr, facing: 0.1, look: 0.2, nd: 6, headTilt: 3, tR: [700, 520, 1, 172, 608], hr: 'mikrofon', tL: [390, 680, 1, 152, 650] });
const N = {
  // 1A HOOK outcome: Ibu membuka buku, Bram tertawa lalu wajah berubah (3 detik pertama)
  '1A': (f, l, s) => { const poseB = pz(s, [[0, { ...poseBram('kagum'), open: 0.85, headTilt: -7, tR: [720, 500, 1, 175, 600] }],
      [T['01'] + 2.9, { ...poseBram('terkejut'), open: 0.45, headTilt: 2, ba: 4, tR: [650, 640, 1, 160, 645] }, 0.45]]);
    const poseI = pz(s, [[0, poseIbuBuku('bukuBungkus')], [T['01'] + 1.4, poseIbuBuku('bukuBiru'), 0.7],
      [B['2A'] - 0.3, poseIbuBuku('halamanCap'), 0.8]]);
    return { cam: K(s, [[0, cam([0.4, 2.05, 0.75], [0.2, 1.32, -8.6], 47, 1)], [B['2A'], cam([0.1, 2.0, -0.25], [0.15, 1.3, -8.6], 46, -0.5), 'lin']]),
      foc: [0.2, 1.25, -8.2], ap: 0.0005, sh: [0.2, 0, -8.4], light: ISTIMEWA, world: dunia(s),
      act: [rig(s, IBU, poseI, P_IBU, 1.08), rig(s, BRAM, poseB, P_BRAM, 1.1),
        rig(s, MAMAD, bicara(poseMamad('curiga'), 'MAMAD', s, 'curiga'), P_MAMAD, 1.02),
        rig(s, RUDI, poseRudi('bingung'), P_RUDI, 1.0), rig(s, JURI, poseJuri('oh'), P_JURI, 1.02),
        ...penonton(s, 1), ...daunJatuh(s), ...kartu('BUKU DIBUKA', s, T['01'] + 3.1, [0.2, 3.2, -8.2], 0.58, 128)] }; },
  // 2A rewind pagi pembuktian: wide arena, dua warung satu panggung, semua menunggu
  '2A': (f, l, s) => { const poseI = poseIbuBuku('bukuBungkus'); poseI.facing = 0.45; poseI.look = 0.7;
    return { cam: K(s, [[B['2A'], cam([0, 2.7, 4.55], [0, 1.4, -10.5], 50, 1)], [B['3A'], cam([-0.5, 2.25, 2.15], [-0.2, 1.35, -9.6], 48, -0.5), 'lin']]),
      foc: [0, 1.3, -8.8], ap: 0.0005, sh: [0, 0, -8.8], light: CAHAYA, world: dunia(s),
      act: [rig(s, IBU, poseI, P_IBU, 1.05), rig(s, MAMAD, bicara(poseMamad('oh', 0.4), 'MAMAD', s, 'oh'), P_MAMAD, 1.02),
        rig(s, BRAM, poseBram('stern'), P_BRAM, 1.08), rig(s, RUDI, poseRudi('bingung'), P_RUDI, 1.02),
        rig(s, JURI, poseJuri('fokus'), P_JURI, 1.02),
        rig(s, PANITIA, posePanitia(), [0, 0.42, -14.1], 1.0),
        ...penonton(s, 0), ...daunJatuh(s), ...kartu('HARI PEMBUKTIAN', s, T['02'] + 1.6, [0, 3.3, -8.6], 0.52, 104)] }; },
  // 3A Bram: buku bisa ditulis siapa saja, mana buktinya (menunjuk buku terbungkus)
  '3A': (f, l, s) => { const poseB = pz(s, [[B['3A'], { ...poseBram('curiga'), tR: [730, 500, 1, 176, 590] }],
      [B['4A'] - 0.3, { ...poseBram('marah'), nf: 4, tR: [745, 470, 1, 178, 575] }, 0.7]]);
    return { cam: K(s, [[B['3A'], cam([0.6, 2.0, 0.15], [0.7, 1.3, -8.8], 46, 1)], [B['4A'], cam([0.9, 1.94, -0.85], [0.7, 1.28, -8.8], 45, -0.5), 'lin']]),
      foc: [0.6, 1.25, -8.4], ap: 0.0006, sh: [0.6, 0, -8.4], light: CAHAYA, world: dunia(s),
      act: [rig(s, BRAM, bicara(poseB, 'PAK BRAM', s, 'marah'), P_BRAM, 1.1),
        rig(s, IBU, poseIbuBuku('bukuBungkus'), P_IBU, 1.08),
        rig(s, MAMAD, poseMamad('marah'), P_MAMAD, 1.0), rig(s, JURI, poseJuri('curiga', 0.45), P_JURI, 1.02),
        rig(s, RUDI, poseRudi('bingung'), P_RUDI, 1.0), ...penonton(s, 0), ...daunJatuh(s)] }; },
  // 4A Ibu tenang membuka bungkusan kain: buku ini tidak ditulis kemarin
  '4A': (f, l, s) => { const poseI = pz(s, [[B['4A'], poseIbuBuku('bukuBungkus')],
      [T['04'] + 0.7, { ...poseIbuBuku('bukuBiru'), expr: 'stern', facing: 0.55, look: 0.85, nd: 7 }, 0.8]]);
    return { cam: K(s, [[B['4A'], cam([-0.2, 2.0, 0.35], [-0.9, 1.3, -8.8], 46, -1)], [B['5A'], cam([-0.45, 1.94, -0.65], [-1.0, 1.28, -8.8], 45, 0.5), 'lin']]),
      foc: [-1.0, 1.25, -8.4], ap: 0.0006, sh: [-0.9, 0, -8.4], light: ISTIMEWA, world: dunia(s),
      act: [rig(s, IBU, bicara(poseI, 'IBU', s, 'stern'), P_IBU, 1.1),
        rig(s, MAMAD, poseMamad('oh'), P_MAMAD, 1.02), rig(s, BRAM, poseBram('curiga'), P_BRAM, 1.08),
        rig(s, JURI, poseJuri('fokus', -0.45), P_JURI, 1.02), rig(s, RUDI, poseRudi('bingung'), P_RUDI, 1.0),
        ...penonton(s, 0), ...daunJatuh(s)] }; },
  // 5A Ibu membuka halaman belakang; kamera mendekat secukupnya, halaman cap terbaca
  '5A': (f, l, s) => { const poseI = pz(s, [[B['5A'], { ...poseIbuBuku('bukuBiru'), nd: 12 }],
      [T['05'] + 1.8, { ...poseIbuBuku('halamanCap'), nd: 13, headTilt: 7 }, 0.9],
      [B['6A'] - 0.3, { ...poseIbuBuku('halamanCap'), facing: 0.5, look: 0.8, nd: 10 }, 0.8]]);
    const poseB = pz(s, [[B['5A'], poseBram('curiga')], [T['05'] + 4.6, { ...poseBram('terkejut'), open: 0.4, ba: 4 }, 0.6]]);
    return { cam: K(s, [[B['5A'], cam([-0.1, 1.98, -0.05], [-1.05, 1.28, -8.7], 46, 1)], [B['6A'], cam([-0.35, 1.86, -2.45], [-1.12, 1.22, -8.5], 45, -0.5), 'lin']]),
      foc: [-1.1, 1.2, -8.2], ap: 0.0007, sh: [-1.0, 0, -8.4], light: ISTIMEWA, world: dunia(s),
      act: [rig(s, IBU, poseI, P_IBU, 1.12),
        rig(s, MAMAD, bicara(poseMamad('stern', 0.45), 'MAMAD', s, 'stern'), P_MAMAD, 1.02),
        rig(s, BRAM, poseB, P_BRAM, 1.08), rig(s, JURI, poseJuri('oh', -0.5), P_JURI, 1.05),
        rig(s, RUDI, poseRudi('oh'), P_RUDI, 1.0),
        ...penonton(s, 1), ...daunJatuh(s), ...kartu('CAP 2006', s, T['05'] + 4.8, [-0.5, 3.15, -8.2], 0.6, 140)] }; },
  // 6A Juri mendekat menunjuk halaman: cap ini saya ingat, 2006 saya hadir
  '6A': (f, l, s) => { const u = E(s, B['6A'] + 0.2, B['6A'] + 1.6);
    const poseJ = pz(s, [[B['6A'], { ...poseJuri('oh', -0.5), nd: 11 }],
      [T['06'] + 1.2, { ...poseJuri('kagum', -0.55), nd: 8, tR: [720, 540, 1, 174, 618] }, 0.7]]);
    return { cam: K(s, [[B['6A'], cam([0.7, 2.0, 0.15], [-0.5, 1.3, -8.7], 46, -1)], [B['7A'], cam([0.35, 1.94, -0.85], [-0.6, 1.28, -8.7], 45, 0.5), 'lin']]),
      foc: [-0.6, 1.25, -8.3], ap: 0.0006, sh: [-0.5, 0, -8.4], light: SIANG2, world: dunia(s),
      act: [rig(s, JURI, bicara(poseJ, 'JURI', s, 'kagum'), [q(0.35 - 0.5 * u, 3), 0, q(-7.05 - 0.1 * u, 3)], 1.08),
        rig(s, IBU, poseIbuBuku('halamanCap'), P_IBU, 1.08),
        rig(s, MAMAD, poseMamad('kagum'), P_MAMAD, 1.0), rig(s, BRAM, poseBram('marah'), P_BRAM, 1.08),
        rig(s, RUDI, poseRudi('oh'), P_RUDI, 1.0), ...penonton(s, 1), ...daunJatuh(s)] }; },
  // 7A Bram menyangkal keras, penonton heboh
  '7A': (f, l, s) => { const poseB = pz(s, [[B['7A'], { ...poseBram('marah'), nf: 5, ba: -5, tR: [760, 430, 1, 180, 560], tL: [350, 640, 1, 155, 635] }],
      [B['8A'] - 0.3, { ...poseBram('marah'), nf: 4, ba: -4, tR: [730, 500, 1, 176, 590] }, 0.7]]);
    return { cam: K(s, [[B['7A'], cam([-0.4, 2.05, 0.95], [0.6, 1.3, -8.8], 47, 1)], [B['8A'], cam([-0.1, 2.0, -0.05], [0.7, 1.28, -8.8], 46, -0.5), 'lin']]),
      foc: [0.7, 1.25, -8.4], ap: 0.0005, sh: [0.6, 0, -8.4], light: SIANG2, world: dunia(s),
      act: [rig(s, BRAM, bicara(poseB, 'PAK BRAM', s, 'marah'), P_BRAM, 1.12),
        rig(s, IBU, { ...poseIbuBuku('halamanCap'), expr: 'stern', facing: 0.55, look: 0.85 }, P_IBU, 1.08),
        rig(s, MAMAD, poseMamad('marah'), P_MAMAD, 1.02), rig(s, JURI, poseJuri('stern', 0.5), [-0.15, 0, -7.0], 1.05),
        rig(s, RUDI, poseRudi('bingung'), P_RUDI, 1.02), ...penonton(s, 1), ...daunJatuh(s)] }; },
  // 8A Rudi melangkah maju mengaku: saya yang memotret buku itu
  '8A': (f, l, s) => { const u = E(s, B['8A'] + 0.15, B['8A'] + 1.7);
    const langkah = sin(s * 6.4) * 6 * (u > 0.02 && u < 0.98 ? 1 : 0.2);
    const poseR = pz(s, [[B['8A'], { ...poseRudi('bingung', -0.4), tR: [q(640 + langkah, 0), 680, 1, 155, 655], tL: [q(400 - langkah, 0), 700, 1, 145, 655] }],
      [T['08'] + 1.5, { expr: 'stern', facing: -0.25, look: -0.4, nd: 7, headTilt: 4, tR: [700, 540, 1, 172, 615], tL: [380, 690, 1, 150, 655] }, 0.7]]);
    return { cam: K(s, [[B['8A'], cam([0.9, 2.05, 1.15], [1.4, 1.3, -8.8], 47, -1)], [B['9A'], cam([0.5, 1.98, 0.05], [1.15, 1.28, -8.8], 46, 0.5), 'lin']]),
      foc: [1.2, 1.25, -8.4], ap: 0.0005, sh: [1.1, 0, -8.4], light: ISTIMEWA, world: dunia(s),
      act: [rig(s, RUDI, bicara(poseR, 'RUDI', s, 'stern'), [q(2.95 - 1.15 * u, 3), 0, q(-7.35 + 0.45 * u, 3)], 1.1),
        rig(s, BRAM, { ...poseBram('terkejut', 0.55), open: 0.4 }, P_BRAM, 1.1),
        rig(s, IBU, poseIbuBuku('halamanCap'), P_IBU, 1.05), rig(s, MAMAD, poseMamad('oh', 0.55), P_MAMAD, 1.0),
        rig(s, JURI, poseJuri('oh', 0.5), [-0.15, 0, -7.0], 1.02),
        ...penonton(s, 1), ...daunJatuh(s), ...kartu('RUDI MENGAKU', s, T['08'] + 1.7, [0.8, 3.2, -8.2], 0.54, 112)] }; },
  // 9A Bram menagih utang modal, menunjuk Rudi
  '9A': (f, l, s) => { const poseB = pz(s, [[B['9A'], { ...poseBram('marah', 0.45), nf: 4, tR: [745, 470, 1, 178, 575] }],
      [B['10A'] - 0.3, { ...poseBram('stern', 0.5), tR: [710, 560, 1, 172, 620] }, 0.6]]);
    return { cam: K(s, [[B['9A'], cam([0.2, 2.0, 0.15], [1.45, 1.3, -8.8], 46, 1)], [B['10A'], cam([0.5, 1.94, -0.85], [1.5, 1.28, -8.8], 45, -0.5), 'lin']]),
      foc: [1.5, 1.25, -8.4], ap: 0.0006, sh: [1.4, 0, -8.4], light: SIANG2, world: dunia(s),
      act: [rig(s, BRAM, bicara(poseB, 'PAK BRAM', s, 'marah'), P_BRAM, 1.12),
        rig(s, RUDI, { ...poseRudi('bingung', 0.5), nd: 13 }, [1.8, 0, -6.9], 1.1),
        rig(s, IBU, poseIbuBuku('halamanCap'), P_IBU, 1.02), rig(s, MAMAD, poseMamad('curiga', 0.55), P_MAMAD, 1.0),
        ...penonton(s, 0), ...daunJatuh(s)] }; },
  // 10A Rudi menolak membayar utang dengan mencuri, amplop cicilan ditunjukkan
  '10A': (f, l, s) => { const poseR = pz(s, [[B['10A'], { ...poseRudi('bingung', 0.5), nd: 13 }],
      [T['10'] + 1.4, { expr: 'stern', facing: 0.35, look: 0.55, nd: 7, headTilt: 4, tR: [665, 600, 1, 168, 635], hr: 'amplopUtang', tL: [420, 660, 1, 170, 670] }, 0.8]]);
    return { cam: K(s, [[B['10A'], cam([3.2, 2.0, -0.05], [1.55, 1.3, -8.8], 46, -1)], [B['11A'], cam([2.85, 1.94, -1.05], [1.5, 1.28, -8.8], 45, 0.5), 'lin']]),
      foc: [1.55, 1.25, -8.4], ap: 0.0006, sh: [1.4, 0, -8.4], light: ISTIMEWA, world: dunia(s),
      act: [rig(s, RUDI, bicara(poseR, 'RUDI', s, 'stern'), [1.8, 0, -6.9], 1.12),
        rig(s, BRAM, { ...poseBram('terkejut', 0.45), open: 0.35 }, P_BRAM, 1.1),
        rig(s, IBU, { ...poseIbuBuku('halamanCap'), expr: 'kagum' }, P_IBU, 1.02),
        rig(s, MAMAD, poseMamad('kagum', 0.55), P_MAMAD, 1.0), rig(s, JURI, poseJuri('kagum', 0.5), [-0.15, 0, -7.0], 1.02),
        ...penonton(s, 1), ...daunJatuh(s)] }; },
  // 11A Panitia mengumumkan pemenang dari panggung, Ibu mengangkat buku
  '11A': (f, l, s) => { const poseP = pz(s, [[B['11A'], posePanitia('stern')],
      [T['11'] + 2.7, { ...posePanitia('kagum'), tL: [330, 520, 1, 165, 600] }, 0.7]]);
    const poseI = pz(s, [[B['11A'], poseIbuBuku('halamanCap')],
      [T['11'] + 2.8, { ...poseIbuBuku('bukuBiru'), expr: 'kagum', tR: [700, 430, 1, 176, 565] }, 0.8]]);
    return { cam: K(s, [[B['11A'], cam([0.2, 2.35, -1.85], [0, 1.6, -13.2], 47, 1)], [B['12A'], cam([-0.4, 2.25, -0.25], [-0.3, 1.45, -11.5], 47, -0.5), 'lin']]),
      foc: [0, 1.5, -10.5], ap: 0.0005, sh: [0, 0, -10], light: ISTIMEWA, world: dunia(s),
      act: [rig(s, PANITIA, bicara(poseP, 'PANITIA', s, 'kagum'), [0, 0.42, -14.1], 1.08),
        rig(s, IBU, poseI, P_IBU, 1.08), rig(s, MAMAD, { ...poseMamad('kagum', 0.35), tR: [720, 460, 1, 176, 580] }, P_MAMAD, 1.05),
        rig(s, RUDI, { ...poseRudi('kagum', -0.4), hr: 'amplopUtang', tR: [665, 600, 1, 168, 635], tL: [420, 660, 1, 170, 670] }, [1.8, 0, -6.9], 1.05),
        rig(s, BRAM, { ...poseBram('terkejut', -0.4), open: 0.4 }, P_BRAM, 1.08),
        rig(s, JURI, poseJuri('kagum', -0.4), [-0.15, 0, -7.0], 1.02),
        ...penonton(s, 2), ...daunJatuh(s), ...kartu('IBU MENANG', s, T['11'] + 2.9, [0, 3.55, -10.2], 0.62, 128)] }; },
  // 12A penonton tepuk tangan, Bram pergi diam
  '12A': (f, l, s) => { const u = E(s, B['12A'] + 0.5, B['13A'] - 0.3);
    const langkah = sin(s * 6.4) * 6 * (u > 0.02 && u < 0.98 ? 1 : 0.2);
    const poseB = { expr: 'stern', facing: 0.7, look: 1.0, nd: 12, headTilt: 8, tR: [q(640 + langkah, 0), 700, 1, 152, 658], tL: [q(400 - langkah, 0), 705, 1, 148, 660] };
    return { cam: K(s, [[B['12A'], cam([-0.7, 2.1, 1.75], [0.3, 1.32, -8.8], 48, 1)], [B['13A'], cam([0.1, 2.05, 0.85], [0.7, 1.3, -8.6], 47, -0.5), 'lin']]),
      foc: [0.4, 1.25, -8.4], ap: 0.0005, sh: [0.3, 0, -8.4], light: SIANG2, world: dunia(s),
      act: [rig(s, BRAM, poseB, [q(1.75 + 2.3 * u, 3), 0, q(-7.1 + 1.5 * u, 3)], 1.08),
        rig(s, IBU, { ...poseIbuBuku('bukuBiru'), expr: 'kagum' }, P_IBU, 1.08),
        rig(s, MAMAD, bicara({ ...poseMamad('kagum', 0.5), tR: [700, 500, 1, 174, 600] }, 'MAMAD', s, 'kagum'), P_MAMAD, 1.05),
        rig(s, RUDI, { ...poseRudi('tenang', -0.4), hr: 'amplopUtang', tR: [665, 600, 1, 168, 635], tL: [420, 660, 1, 170, 670] }, [1.8, 0, -6.9], 1.05),
        rig(s, JURI, poseJuri('kagum', -0.4), [-0.15, 0, -7.0], 1.02),
        ...penonton(s, 2), ...daunJatuh(s)] }; },
  // 13A seminggu kemudian: banner turun di tanah, gerobak SOTO RUDI, Rudi melayani + cicilan
  '13A': (f, l, s) => { const poseR = pz(s, [[B['13A'], { expr: 'ramah', facing: -0.45, look: -0.7, nd: 9, headTilt: 5, tR: [665, 600, 1, 168, 635], hr: 'mangkukSoto', tL: [420, 660, 1, 170, 670] }],
      [T['13'] + 4.6, { expr: 'tenang', facing: -0.35, look: -0.55, nd: 10, headTilt: 6, tR: [665, 600, 1, 168, 635], hr: 'amplopUtang', tL: [420, 660, 1, 170, 670] }, 0.8]]);
    return { cam: K(s, [[B['13A'], cam([0.7, 2.2, 1.15], [3.0, 1.3, -8.2], 49, 1)], [B['14A'], cam([1.35, 2.1, 0.15], [3.25, 1.28, -8.2], 48, -0.5), 'lin']]),
      foc: [3.1, 1.25, -7.8], ap: 0.0005, sh: [3.0, 0, -7.8], light: CAHAYA, world: dunia(s),
      act: [rig(s, RUDI, poseR, [3.85, 0, -6.85], 1.08),
        rig(s, PEL5, { expr: 'ramah', facing: 0.5, look: 0.8, nd: 8, tR: [665, 600, 1, 168, 635], hr: 'mangkukSoto', tL: [420, 660, 1, 170, 670] }, [2.95, 0, -5.95], 0.88),
        rig(s, PEL2, { ...DIAM, expr: 'kepo', facing: 0.45, look: 0.7 }, [2.2, 0, -5.55], 0.85),
        rig(s, MAMAD, bicara(poseMamad('ramah', 0.55), 'MAMAD', s, 'ramah'), [0.9, 0, -6.6], 1.0),
        ...daunJatuh(s), ...kartu('SEMINGGU KEMUDIAN', s, T['13'] + 0.4, [2.2, 3.25, -8.2], 0.5, 96),
        ...kartu('NAMA SENDIRI', s, T['13'] + 4.8, [2.9, 3.25, -8.2], 0.54, 112)] }; },
  // 14A Ibu menyajikan soto di warungnya: rasa pulang tidak bisa ditiru
  '14A': (f, l, s) => { const poseI = pz(s, [[B['14A'], { expr: 'tenang', facing: 0.45, look: 0.7, nd: 10, headTilt: 6, tR: [665, 600, 1, 168, 635], hr: 'mangkukSoto', tL: [420, 660, 1, 170, 670] }],
      [B['15A'] - 0.3, { expr: 'tenang', facing: 0.55, look: 0.85, nd: 7, headTilt: 4, tR: [700, 560, 1, 170, 620], tL: [405, 660, 1, 180, 690] }, 0.9]]);
    const w = s * 3.9;
    const poseM = { expr: 'tenang', facing: -0.5, look: -0.8, nd: 11, headTilt: 6, tR: [q(640 + 14 * sin(w), 0), q(640 + 14 * Math.cos(w), 0), 1, 162, 650], hr: 'sendokCicip', tL: [420, 660, 1, 170, 670] };
    return { cam: K(s, [[B['14A'], cam([0.2, 2.0, 0.35], [-1.5, 1.3, -8.8], 46, -1)], [B['15A'], cam([-0.1, 1.94, -0.65], [-1.55, 1.28, -8.8], 45, 0.5), 'lin']]),
      foc: [-1.55, 1.25, -8.4], ap: 0.0006, sh: [-1.5, 0, -8.4], light: ISTIMEWA, world: dunia(s),
      act: [rig(s, IBU, bicara(poseI, 'IBU', s, 'tenang'), P_IBU, 1.1),
        rig(s, MAMAD, poseM, [-0.35, 0, -6.7], 1.05),
        rig(s, PEL3, { expr: 'ramah', facing: -0.4, look: -0.65, nd: 10, tR: [665, 600, 1, 168, 635], hr: 'mangkukSoto', tL: [420, 660, 1, 170, 670] }, [-2.9, 0, -6.5], 0.95),
        rig(s, PEL4, { ...DIAM, expr: 'kepo', facing: -0.45, look: -0.7 }, [-3.6, 0, -5.8], 0.9),
        ...daunJatuh(s)] }; },
  // 15A Mamad memegang buku biru tak terbungkus, warung ramai, gerobak Rudi di seberang
  '15A': (f, l, s) => { const poseM = pz(s, [[B['15A'], { ...poseMamad('tenang', 0.3), hr: 'bukuBiru', tR: [665, 600, 1, 168, 635], tL: [430, 640, 1, 175, 675] }],
      [B['16A'] - 0.3, { ...poseMamad('ramah', -0.1), hr: 'bukuBiru', tR: [665, 600, 1, 168, 635], tL: [430, 640, 1, 175, 675] }, 0.9]]);
    const poseI = { expr: 'tenang', facing: 0.4, look: 0.65, nd: 10, headTilt: 6, tR: [665, 600, 1, 168, 635], hr: 'mangkukSoto', tL: [420, 660, 1, 170, 670] };
    const poseR = { expr: 'ramah', facing: -0.45, look: -0.7, nd: 9, headTilt: 5, tR: [665, 600, 1, 168, 635], hr: 'mangkukSoto', tL: [420, 660, 1, 170, 670] };
    return { cam: K(s, [[B['15A'], cam([-0.2, 2.2, 2.15], [0.4, 1.35, -8.8], 48, 1)], [B['16A'], cam([-0.5, 2.12, 1.05], [0.3, 1.32, -8.8], 47, -0.5), 'lin']]),
      foc: [0.2, 1.28, -8.4], ap: 0.0005, sh: [0.1, 0, -8.4], light: CAHAYA, world: dunia(s),
      act: [rig(s, MAMAD, bicara(poseM, 'MAMAD', s, 'ramah'), [-0.55, 0, -6.9], 1.08),
        rig(s, IBU, poseI, P_IBU, 1.05), rig(s, RUDI, poseR, [4.05, 0, -7.75], 1.02),
        rig(s, PEL5, { expr: 'ramah', facing: 0.5, look: 0.8, nd: 8, tR: [665, 600, 1, 168, 635], hr: 'mangkukSoto', tL: [420, 660, 1, 170, 670] }, [3.15, 0, -6.15], 0.92),
        rig(s, PEL3, { expr: 'ramah', facing: -0.4, look: -0.65, nd: 10, tR: [665, 600, 1, 168, 635], hr: 'mangkukSoto', tL: [420, 660, 1, 170, 670] }, [-2.9, 0, -6.5], 0.92),
        ...penonton(s, 0), ...daunJatuh(s)] }; },
  // 16A penutup hidup: terima kasih + follow, kartu TAMAT
  '16A': (f, l, s) => { const poseM = pz(s, [[B['16A'], { ...poseMamad('ramah', -0.05), hr: 'bukuBiru', tR: [665, 600, 1, 168, 635], tL: [430, 640, 1, 175, 675] }],
      [TOTAL_S - 2.3, { ...poseMamad('santai', -0.3), hr: 'bukuBiru', tR: [655, 625, 1, 166, 645], tL: [440, 645, 1, 175, 678] }, 0.9]]);
    const poseI = { expr: 'tenang', facing: 0.4, look: 0.65, nd: 10, headTilt: 6, tR: [665, 600, 1, 168, 635], hr: 'mangkukSoto', tL: [420, 660, 1, 170, 670] };
    const poseR = { expr: 'ramah', facing: -0.45, look: -0.7, nd: 9, headTilt: 5, tR: [665, 600, 1, 168, 635], hr: 'mangkukSoto', tL: [420, 660, 1, 170, 670] };
    return { cam: K(s, [[B['16A'], cam([-0.5, 2.12, 1.05], [0.3, 1.32, -8.8], 47, -1)], [TOTAL_S, cam([-0.8, 2.2, 2.05], [0.35, 1.35, -8.9], 48, 0.5), 'lin']]),
      foc: [0.2, 1.28, -8.4], ap: 0.0005, sh: [0.1, 0, -8.4], light: ISTIMEWA, world: dunia(s),
      act: [rig(s, MAMAD, bicara(poseM, 'MAMAD', s, 'ramah'), [-0.55, 0, -6.9], 1.08),
        rig(s, IBU, poseI, P_IBU, 1.05), rig(s, RUDI, poseR, [4.05, 0, -7.75], 1.02),
        rig(s, PEL5, { expr: 'ramah', facing: 0.5, look: 0.8, nd: 8, tR: [665, 600, 1, 168, 635], hr: 'mangkukSoto', tL: [420, 660, 1, 170, 670] }, [3.15, 0, -6.15], 0.92),
        rig(s, PEL3, { expr: 'ramah', facing: -0.4, look: -0.65, nd: 10, tR: [665, 600, 1, 168, 635], hr: 'mangkukSoto', tL: [420, 660, 1, 170, 670] }, [-2.9, 0, -6.5], 0.92),
        ...penonton(s, 0), ...daunJatuh(s),
        ...kartu('TAMAT', s, TOTAL_S - 2.25, [0.2, 3.15, -7.6], 0.72, 210)] }; },
};
const LAIN = {
  THUMB: () => ({ cam: cam([0.3, 2.1, 1.15], [0.1, 1.32, -8.8], 47, -1), foc: [0.1, 1.25, -8.4], ap: 0.0006, hand: 0, sh: [0.1, 0, -8.4], light: ISTIMEWA, world: dunia(2),
    act: [rig(2, IBU, { ...poseIbuBuku('halamanCap'), expr: 'stern', facing: 0.5, look: 0.8, blink: 0 }, P_IBU, 1.1),
      rig(2, BRAM, { ...poseBram('terkejut'), open: 0.5, blink: 0 }, P_BRAM, 1.12),
      rig(2, MAMAD, { ...poseMamad('marah'), blink: 0, open: 0.5 }, P_MAMAD, 1.05),
      rig(2, RUDI, { ...poseRudi('oh'), blink: 0 }, P_RUDI, 1.02),
      rig(2, JURI, { ...poseJuri('oh'), blink: 0 }, P_JURI, 1.02),
      ...penonton(2, 1)] }),
  MAMAD: potret({ ...MAMAD, expr: 'ramah' }, [0.1, 0, -4.2]), IBU: potret({ ...IBU, expr: 'tenang' }, [0.1, 0, -4.2]),
  RUDI: potret({ ...RUDI, expr: 'ramah' }, [0.1, 0, -4.2]), BRAM: potret({ ...BRAM, expr: 'stern' }, [0.1, 0, -4.2]),
  JURI: potret({ ...JURI, expr: 'santai' }, [0.1, 0, -4.2]),
};
export const { SHOTS, shotAt, camAt, dofAt, lightFor, actorsAt, worldAt } = film({ TOTAL, ST, TR, N, cahaya: CAHAYA, lain: LAIN });
