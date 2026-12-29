// story.js: Warung Sebelah PART 4 "Resep yang Sama" (kisalora 2.5D). 22 shot, VO ElevenLabs.
// Naskah persis Achmad. Arena lomba kuliner kota; kamera dinamis natural
// wide/medium/tracking/pan, close-up/zoom seperlunya, aksi benar-benar dianimasikan.
import { clamp, sin, q, E, pop, cam, K, m, daun, potret, film, rig, pz, X } from './director.js';
import { PAGI, SIANG } from './lighting.js';
import { STARTS, TOTAL_S, AMP } from './vo-data.js';

export const TOTAL = Math.round(TOTAL_S * 30);
const T = STARTS;
const B = {}; for (let i = 1; i <= 22; i++) B[i + 'A'] = i === 1 ? 0 : T[String(i).padStart(2, '0')] - 0.32;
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
const kartu = (t, s, t0, pos, skala = 1, z = 168) => {
  const u = pop(s, t0, 0.45, 1.5); if (u <= 0.02) return [];
  return [X('fxKartu', { t, z }, pos, skala * Math.min(u, 1.12), { order: 7 })];
};
const daunJatuh = (s) => [0, 1, 2].map((i) => { const u = ((s * 0.16 + i * 0.37) % 1);
  return daun(0, [-2.2 + i * 2.1, 3.4 - u * 3.1, -6.4 - i * 1.8], [0.16, 0, 0], i * 2.4 + s, 0.09, i % 2 ? '#7bab4c' : '#a8c256'); }).flat();
// peserta lain memasak di meja samping + penonton bereaksi (hidup, bukan diam)
const keramaian = (s, heboh = 0) => [
  m({ ...PEL1, expr: 'fokus', L: 'hold', R: 'hold', nd: 14, headTilt: q(4 * sin(s * 1.6)) }, [-4.6, 0, -11.3], 0.95, { px: 520, isi: 0, garis: 0 }),
  m({ ...PEL4, expr: 'fokus', L: 'hold', R: 'point', nd: 12, facing: -0.3, look: -0.5 }, [4.6, 0, -11.3], 0.95, { px: 520, isi: 0, garis: 0 }),
  m({ ...PEL5, expr: heboh ? 'oh' : 'kepo', L: 'down', R: heboh ? 'point' : 'down', facing: 0.45, look: 0.75, headTilt: q(4 * sin(s * 1.4 + 1)) }, [-4.1, 0, -5.6], 0.88, { px: 520, isi: 0, garis: 0 }),
  m({ ...PEL2, expr: heboh ? 'oh' : 'kepo', L: 'down', R: 'down', facing: -0.45, look: -0.75, headTilt: q(4 * sin(s * 1.5 + 2)) }, [4.1, 0, -5.6], 0.88, { px: 520, isi: 0, garis: 0 }),
  m({ ...PEL3, expr: heboh ? 'curiga' : 'ramah', L: 'down', R: 'down', facing: 0.3, look: 0.5 }, [-3.7, 0, -4.9], 0.85, { px: 520, isi: 0, garis: 0 }),
  m({ ...PEL6, expr: heboh ? 'oh' : 'kagum', L: 'down', R: heboh ? 'point' : 'down', facing: -0.3, look: -0.55 }, [3.7, 0, -4.9], 0.85, { px: 520, isi: 0, garis: 0 }),
];
const poseIbuMasak = (s, lambat = 0) => {
  const p = { expr: 'tenang', facing: 0.25, look: 0.4, nd: 13, headTilt: 3 };
  const amp = lambat ? Math.max(0.3, 1 - lambat) : 1, w = s * 3.9;
  p.tL = [q(405 + 16 * amp * sin(w), 0), q(618 + 18 * amp * Math.cos(w), 0), 1, 188, q(692 + 8 * amp * sin(w + 1), 0)];
  p.hl = 'sendokSayur'; p.tR = [640, 668, 1, 170, 700];
  return p;
};
const DIAM = { expr: 'ramah', facing: 0.2, look: 0.3, tR: [604, 712, 0, 98, 640], tL: [396, 712, 0, 98, 640] };
// posisi tetap (kontinuitas): Ibu belakang meja kiri, Rudi belakang meja kanan
const P_IBU = [-2.1, 0, -7.45], P_RUDI = [2.35, 0, -7.45], P_BRAM = [3.05, 0, -7.35];

const N = {
  // 1A wide arena: peserta menyiapkan makanan, kamera bergerak perlahan ke meja Ibu+Mamad
  '1A': (f, l, s) => { const poseM = pz(s, [[0, { expr: 'oh', facing: -0.4, look: -0.65, nd: 8, headTilt: 4, tR: [700, 560, 1, 170, 620], tL: [396, 712, 0, 98, 640] }],
      [T['01'] + 3.2, { expr: 'curiga', facing: 0.55, look: 0.85, nd: 5, headTilt: -3, tR: [720, 520, 1, 172, 610], tL: [396, 712, 0, 98, 640] }, 0.8]]);
    const poseR = { expr: 'fokus', facing: -0.3, look: -0.5, nd: 14, headTilt: 7, tR: [640, 640, 1, 158, 645], hr: 'daftarBahan', tL: [405, 660, 1, 180, 690] };
    return { cam: K(s, [[0, cam([0, 2.6, 2.8], [0, 1.35, -10.5], 50, 1)], [B['2A'], cam([-1.1, 2.1, 0.5], [-1.15, 1.3, -9.2], 47, -0.5), 'lin']]),
      foc: [-0.8, 1.25, -8.6], ap: 0.0005, sh: [0, 0, -8.6], light: CAHAYA, world: dunia(s),
      act: [rig(s, IBU, poseIbuMasak(s), P_IBU, 1.05), rig(s, MAMAD, bicara(poseM, 'MAMAD', s, 'oh'), [-0.85, 0, -7.35]),
        rig(s, RUDI, poseR, P_RUDI, 1.05), rig(s, BRAM, { expr: 'stern', facing: -0.5, look: -0.8, nd: 6, tR: [620, 700, 1, 150, 660], tL: [400, 700, 1, 145, 655] }, P_BRAM, 1.05),
        ...keramaian(s), ...daunJatuh(s),
        ...kartu('RESEP SAMA', s, T['01'] + 3.4, [0, 3.15, -8.2], 0.62, 140)] }; },
  // 2A Ibu menyiapkan bahan, bicara ke Mamad sambil tetap mengaduk
  '2A': (f, l, s) => { const poseI = poseIbuMasak(s, 0.35); poseI.facing = 0.55; poseI.look = 0.85; poseI.nd = 7;
    const poseM = pz(s, [[B['2A'], { expr: 'oh', facing: -0.55, look: -0.85, nd: 9, headTilt: 5, tR: [640, 660, 1, 155, 645], tL: [396, 712, 0, 98, 640] }],
      [B['3A'] - 0.3, { expr: 'fokus', facing: -0.35, look: -0.6, nd: 13, headTilt: 7, tR: [675, 600, 1, 168, 635], tL: [420, 675, 1, 160, 665] }, 0.7]]);
    return { cam: K(s, [[B['2A'], cam([-0.15, 2.0, -0.5], [-1.35, 1.3, -9.0], 46, 1)], [B['3A'], cam([-0.45, 1.94, -1.4], [-1.4, 1.28, -9.0], 45, -0.5), 'lin']]),
      foc: [-1.35, 1.25, -8.8], ap: 0.0006, sh: [-1.2, 0, -8.6], light: CAHAYA, world: dunia(s),
      act: [rig(s, IBU, bicara(poseI, 'IBU', s, 'tenang'), P_IBU, 1.08), rig(s, MAMAD, poseM, [-0.85, 0, -7.35]),
        rig(s, RUDI, { expr: 'fokus', facing: -0.3, look: -0.5, nd: 14, tR: [640, 640, 1, 158, 645], hr: 'daftarBahan', tL: [405, 660, 1, 180, 690] }, P_RUDI, 1.0),
        ...keramaian(s), ...daunJatuh(s)] }; },
  // 3A Mamad memeriksa bahan di meja (menunjuk mangkuk/bahan satu-satu), Ibu mengangguk
  '3A': (f, l, s) => { const poseM = pz(s, [[B['3A'], { expr: 'fokus', facing: -0.35, look: -0.6, nd: 14, headTilt: 7, tR: [700, 580, 1, 170, 625], tL: [420, 675, 1, 160, 665] }],
      [T['03'] + 1.0, { expr: 'ramah', facing: -0.55, look: -0.85, nd: 7, headTilt: 3, tR: [720, 520, 1, 175, 605], tL: [396, 712, 0, 98, 640] }, 0.55]]);
    const poseI = poseIbuMasak(s, 0.55); poseI.facing = 0.55; poseI.look = 0.85; poseI.nd = 9;
    return { cam: K(s, [[B['3A'], cam([0.55, 1.98, -1.1], [-1.3, 1.28, -9.0], 46, -1)], [B['4A'], cam([0.85, 1.94, -2.0], [-1.1, 1.28, -9.0], 45, 0.5), 'lin']]),
      foc: [-1.2, 1.22, -8.8], ap: 0.0006, sh: [-1.2, 0, -8.6], light: CAHAYA, world: dunia(s),
      act: [rig(s, IBU, poseI, P_IBU, 1.08), rig(s, MAMAD, bicara(poseM, 'MAMAD', s, 'ramah'), [-0.85, 0, -7.35]),
        rig(s, RUDI, { expr: 'fokus', facing: -0.3, look: -0.5, nd: 14, tR: [640, 640, 1, 158, 645], hr: 'daftarBahan', tL: [405, 660, 1, 180, 690] }, P_RUDI, 1.0),
        ...keramaian(s), ...daunJatuh(s)] }; },
  // 4A medium Pak Bram menekan Rudi; Rudi memegang daftar bahan, gelisah
  '4A': (f, l, s) => { const gem = sin(s * 18) * 4;
    const poseB = pz(s, [[B['4A'], { expr: 'stern', facing: -0.6, look: -0.9, nd: 7, headTilt: 4, nf: 3, tR: [700, 560, 1, 170, 620], tL: [396, 712, 0, 98, 640] }],
      [B['5A'] - 0.3, { expr: 'marah', facing: -0.65, look: -0.95, nd: 9, headTilt: 5, nf: 4, ba: -3, tR: [730, 500, 1, 176, 590], tL: [396, 712, 0, 98, 640] }, 0.7]]);
    const poseR = { expr: 'bingung', facing: 0.55, look: 0.85, nd: 13, headTilt: 8, tR: [q(640 + gem, 0), 640, 1, 158, 645], hr: 'daftarBahan', tL: [q(405 - gem, 0), 660, 1, 180, 690] };
    return { cam: K(s, [[B['4A'], cam([0.55, 2.0, -1.3], [1.95, 1.3, -9.0], 46, 1)], [B['5A'], cam([0.95, 1.94, -2.3], [2.0, 1.28, -9.0], 45, -0.5), 'lin']]),
      foc: [2.0, 1.25, -8.8], ap: 0.0006, sh: [1.9, 0, -8.6], light: CAHAYA, world: dunia(s),
      act: [rig(s, RUDI, poseR, P_RUDI, 1.08), rig(s, BRAM, bicara(poseB, 'PAK BRAM', s, 'marah'), P_BRAM, 1.08),
        rig(s, IBU, poseIbuMasak(s, 0.4), P_IBU, 1.0), ...keramaian(s), ...daunJatuh(s)] }; },
  // 5A Rudi: resep itu bukan milik kita (menggeleng, daftar bahan diturunkan)
  '5A': (f, l, s) => { const gel = sin(s * 7) * 6;
    const poseR = pz(s, [[B['5A'], { expr: 'bingung', facing: 0.55, look: 0.85, nd: 13, headTilt: q(8 + gel), tR: [640, 640, 1, 158, 645], hr: 'daftarBahan', tL: [405, 660, 1, 180, 690] }],
      [B['6A'] - 0.3, { expr: 'bingung', facing: 0.5, look: 0.8, nd: 15, headTilt: 9, tR: [630, 680, 1, 155, 655], hr: 'daftarBahan', tL: [400, 690, 1, 150, 665] }, 0.7]]);
    const poseB = { expr: 'stern', facing: -0.6, look: -0.9, nd: 8, headTilt: 5, nf: 3, tR: [700, 560, 1, 170, 620], tL: [396, 712, 0, 98, 640] };
    return { cam: K(s, [[B['5A'], cam([3.6, 1.98, -2.1], [2.05, 1.28, -9.0], 46, -1)], [B['6A'], cam([3.35, 1.93, -2.9], [2.05, 1.26, -9.0], 45, 0.5), 'lin']]),
      foc: [2.05, 1.22, -8.8], ap: 0.0006, sh: [1.9, 0, -8.6], light: CAHAYA, world: dunia(s),
      act: [rig(s, RUDI, bicara(poseR, 'RUDI', s, 'bingung'), P_RUDI, 1.08), rig(s, BRAM, poseB, P_BRAM, 1.08),
        rig(s, IBU, poseIbuMasak(s, 0.4), P_IBU, 1.0), ...keramaian(s), ...daunJatuh(s)] }; },
  // 6A Pak Bram mengingatkan utang modal (menunjuk Rudi, lalu meja)
  '6A': (f, l, s) => { const poseB = pz(s, [[B['6A'], { expr: 'marah', facing: -0.65, look: -0.95, nd: 9, headTilt: 5, nf: 4, ba: -3, tR: [745, 470, 1, 178, 575], tL: [396, 712, 0, 98, 640] }],
      [T['06'] + 2.0, { expr: 'stern', facing: -0.6, look: -0.9, nd: 12, headTilt: 7, nf: 3, tR: [710, 610, 1, 170, 640], tL: [396, 712, 0, 98, 640] }, 0.6]]);
    const poseR = { expr: 'bingung', facing: 0.5, look: 0.8, nd: 15, headTilt: 9, tR: [630, 680, 1, 155, 655], hr: 'daftarBahan', tL: [400, 690, 1, 150, 665] };
    return { cam: K(s, [[B['6A'], cam([0.7, 2.0, -1.5], [2.05, 1.3, -9.0], 46, 1)], [B['7A'], cam([1.0, 1.94, -2.5], [2.05, 1.28, -9.0], 45, -0.5), 'lin']]),
      foc: [2.05, 1.25, -8.8], ap: 0.0006, sh: [1.9, 0, -8.6], light: CAHAYA, world: dunia(s),
      act: [rig(s, RUDI, poseR, P_RUDI, 1.08), rig(s, BRAM, bicara(poseB, 'PAK BRAM', s, 'marah'), P_BRAM, 1.08),
        rig(s, IBU, poseIbuMasak(s, 0.4), P_IBU, 1.0), ...keramaian(s), ...daunJatuh(s)] }; },
  // 7A Rudi menunduk, menoleh jauh ke Ibu yang menyiapkan soto, wajah bersalah
  '7A': (f, l, s) => { const poseR = pz(s, [[B['7A'], { expr: 'bingung', facing: 0.5, look: 0.8, nd: 16, headTilt: 10, tR: [630, 680, 1, 155, 655], hr: 'daftarBahan', tL: [400, 690, 1, 150, 665] }],
      [B['8A'] - 0.4, { expr: 'bingung', facing: -0.75, look: -1.1, nd: 11, headTilt: 7, tR: [620, 690, 1, 150, 660], hr: 'daftarBahan', tL: [400, 700, 1, 145, 655] }, 0.9]]);
    const poseB = { expr: 'stern', facing: -0.55, look: -0.85, nd: 7, headTilt: 4, tR: [620, 700, 1, 150, 660], tL: [396, 712, 0, 98, 640] };
    return { cam: K(s, [[B['7A'], cam([3.3, 1.96, -2.3], [1.5, 1.28, -9.2], 47, -1)], [B['8A'], cam([2.2, 2.05, -0.3], [0.2, 1.3, -9.4], 48, 0.5), 'lin']]),
      foc: [1.2, 1.22, -9.0], ap: 0.0005, sh: [1.4, 0, -8.8], light: CAHAYA, world: dunia(s),
      act: [rig(s, RUDI, bicara(poseR, 'RUDI', s, 'bingung'), P_RUDI, 1.08), rig(s, BRAM, poseB, P_BRAM, 1.05),
        rig(s, IBU, poseIbuMasak(s, 0.3), P_IBU, 1.05), rig(s, MAMAD, { ...DIAM, facing: -0.5, look: -0.8 }, [-0.85, 0, -7.35]),
        ...keramaian(s), ...daunJatuh(s)] }; },
  // 8A juri berkeliling bersama panitia, kamera tracking mengikuti sampai meja warung sebelah
  '8A': (f, l, s) => { const u = E(s, B['8A'] + 0.2, B['9A'] - 0.3);
    const jx = -3.4 + 5.15 * u, jz = -6.6 - 0.5 * u;
    const langkah = sin(s * 6.4) * 5;
    const poseJ = { expr: 'fokus', facing: 0.45, look: 0.7, nd: 9, headTilt: q(4 + langkah * 0.3), tR: [q(640 + langkah, 0), 660, 1, 160, 640], hr: 'sendokCicip', tL: [q(400 - langkah, 0), 690, 1, 150, 660] };
    const poseP = { expr: 'ramah', facing: 0.4, look: 0.65, nd: 6, headTilt: q(3 - langkah * 0.3), tR: [q(630 - langkah, 0), 640, 1, 165, 630], hr: 'mikrofon', tL: [q(410 + langkah, 0), 690, 1, 150, 660] };
    const poseM = { expr: 'oh', facing: 0.5, look: 0.8, nd: 6, headTilt: -2, tR: [700, 560, 1, 170, 620], tL: [396, 712, 0, 98, 640] };
    return { cam: K(s, [[B['8A'], cam([-2.6, 2.15, 0.3], [-1.8, 1.3, -8.2], 48, 1)], [B['9A'], cam([0.9, 2.0, -0.5], [1.75, 1.3, -8.6], 46, -0.5), 'lin']]),
      foc: [jx * 0.6, 1.25, -7.6], ap: 0.0005, sh: [0, 0, -8.4], light: SIANG2, world: dunia(s),
      act: [rig(s, JURI, poseJ, [q(jx, 3), 0, q(jz, 3)], 1.05), rig(s, PANITIA, poseP, [q(jx - 0.85, 3), 0, q(jz + 0.55, 3)], 1.0),
        rig(s, IBU, poseIbuMasak(s, 0.35), P_IBU, 1.05), rig(s, MAMAD, bicara(poseM, 'MAMAD', s, 'oh'), [-0.85, 0, -7.35]),
        rig(s, RUDI, { expr: 'fokus', facing: -0.35, look: -0.55, nd: 13, tR: [640, 640, 1, 158, 645], hr: 'daftarBahan', tL: [405, 660, 1, 180, 690] }, P_RUDI, 1.05),
        rig(s, BRAM, { expr: 'stern', facing: -0.5, look: -0.8, nd: 6, tR: [620, 700, 1, 150, 660], tL: [396, 712, 0, 98, 640] }, P_BRAM, 1.05),
        ...keramaian(s), ...daunJatuh(s),
        ...kartu('GURU LAMA', s, T['08'] + 2.6, [0, 3.2, -8.4], 0.6, 140)] }; },
  // 9A juri berhenti di meja warung sebelah, bertanya sambil menunjuk mangkuk
  '9A': (f, l, s) => { const poseJ = pz(s, [[B['9A'], { expr: 'fokus', facing: 0.35, look: 0.55, nd: 11, headTilt: 6, tR: [665, 600, 1, 168, 635], hr: 'sendokCicip', tL: [400, 690, 1, 150, 660] }],
      [B['10A'] - 0.3, { expr: 'curiga', facing: 0.5, look: 0.8, nd: 8, headTilt: 4, tR: [700, 560, 1, 170, 620], hr: 'sendokCicip', tL: [400, 690, 1, 150, 660] }, 0.6]]);
    const poseR = { expr: 'oh', facing: -0.4, look: -0.65, nd: 9, headTilt: 5, tR: [640, 640, 1, 158, 645], hr: 'daftarBahan', tL: [405, 660, 1, 180, 690] };
    return { cam: K(s, [[B['9A'], cam([0.55, 1.98, -1.1], [1.85, 1.3, -8.8], 46, 1)], [B['10A'], cam([0.85, 1.93, -2.0], [1.9, 1.28, -8.8], 45, -0.5), 'lin']]),
      foc: [1.9, 1.25, -8.4], ap: 0.0006, sh: [1.8, 0, -8.4], light: SIANG2, world: dunia(s),
      act: [rig(s, JURI, bicara(poseJ, 'JURI', s, 'curiga'), [1.85, 0, -6.95], 1.08),
        rig(s, PANITIA, { expr: 'ramah', facing: 0.45, look: 0.7, nd: 6, tR: [630, 640, 1, 165, 630], hr: 'mikrofon', tL: [410, 690, 1, 150, 660] }, [0.95, 0, -6.4], 0.98),
        rig(s, RUDI, poseR, P_RUDI, 1.08), rig(s, BRAM, { expr: 'stern', facing: -0.55, look: -0.85, nd: 7, tR: [620, 700, 1, 150, 660], tL: [396, 712, 0, 98, 640] }, P_BRAM, 1.05),
        ...keramaian(s), ...daunJatuh(s)] }; },
  // 10A Rudi menyajikan: mengulurkan mangkuk ke juri; juri mengambil sendok, mencicipi, berhenti
  '10A': (f, l, s) => { const poseR = pz(s, [[B['10A'], { expr: 'ramah', facing: -0.4, look: -0.65, nd: 9, headTilt: 5, tR: [665, 600, 1, 168, 635], hr: 'mangkukSoto', tL: [405, 660, 1, 180, 690] }],
      [B['11A'] - 0.3, { expr: 'oh', facing: -0.45, look: -0.7, nd: 10, headTilt: 6, tR: [665, 600, 1, 168, 635], hr: 'mangkukSoto', tL: [405, 660, 1, 180, 690] }, 0.7]]);
    const poseJ = pz(s, [[B['10A'], { expr: 'fokus', facing: 0.4, look: 0.65, nd: 13, headTilt: 7, tR: [660, 640, 1, 165, 645], hr: 'sendokCicip', tL: [400, 690, 1, 150, 660] }],
      [T['10'] + 1.1, { expr: 'fokus', facing: 0.3, look: 0.5, nd: 16, headTilt: 9, tR: [700, 500, 1, 172, 600], hr: 'sendokCicip', tL: [400, 690, 1, 150, 660] }, 0.7],
      [B['11A'] - 0.25, { expr: 'oh', facing: 0.2, look: 0.35, nd: 6, headTilt: -3, tR: [690, 545, 1, 170, 620], hr: 'sendokCicip', tL: [400, 690, 1, 150, 660] }, 0.55]]);
    return { cam: K(s, [[B['10A'], cam([3.7, 1.98, -1.9], [1.85, 1.28, -8.8], 46, -1)], [B['11A'], cam([3.4, 1.93, -2.8], [1.85, 1.26, -8.8], 45, 0.5), 'lin']]),
      foc: [1.85, 1.22, -8.4], ap: 0.0006, sh: [1.8, 0, -8.4], light: SIANG2, world: dunia(s),
      act: [rig(s, JURI, poseJ, [1.85, 0, -6.95], 1.08),
        rig(s, PANITIA, { expr: 'ramah', facing: 0.45, look: 0.7, nd: 6, tR: [630, 640, 1, 165, 630], hr: 'mikrofon', tL: [410, 690, 1, 150, 660] }, [0.95, 0, -6.4], 0.98),
        rig(s, RUDI, bicara(poseR, 'RUDI', s, 'ramah'), P_RUDI, 1.08),
        rig(s, BRAM, { expr: 'curiga', facing: -0.55, look: -0.85, nd: 8, tR: [620, 700, 1, 150, 660], tL: [396, 712, 0, 98, 640] }, P_BRAM, 1.05),
        ...keramaian(s), ...daunJatuh(s)] }; },
  // 11A juri berhenti, menatap mangkuk lalu Rudi: siapa yang mengajarkan resep ini
  '11A': (f, l, s) => { const poseJ = pz(s, [[B['11A'], { expr: 'oh', facing: 0.2, look: 0.35, nd: 12, headTilt: 7, tR: [690, 545, 1, 170, 620], hr: 'sendokCicip', tL: [400, 690, 1, 150, 660] }],
      [T['11'] + 0.9, { expr: 'curiga', facing: 0.5, look: 0.8, nd: 5, headTilt: -2, nf: 2, tR: [710, 530, 1, 172, 615], hr: 'sendokCicip', tL: [400, 690, 1, 150, 660] }, 0.6]]);
    const poseR = { expr: 'oh', facing: -0.45, look: -0.7, nd: 10, headTilt: 6, tR: [665, 600, 1, 168, 635], hr: 'mangkukSoto', tL: [405, 660, 1, 180, 690] };
    return { cam: K(s, [[B['11A'], cam([0.6, 1.98, -1.3], [1.85, 1.3, -8.8], 46, 1)], [B['12A'], cam([0.9, 1.93, -2.2], [1.9, 1.28, -8.8], 45, -0.5), 'lin']]),
      foc: [1.9, 1.25, -8.4], ap: 0.0006, sh: [1.8, 0, -8.4], light: SIANG2, world: dunia(s),
      act: [rig(s, JURI, bicara(poseJ, 'JURI', s, 'curiga'), [1.85, 0, -6.95], 1.08),
        rig(s, RUDI, poseR, P_RUDI, 1.08),
        rig(s, BRAM, { expr: 'curiga', facing: -0.6, look: -0.9, nd: 8, headTilt: 5, tR: [650, 660, 1, 160, 645], tL: [396, 712, 0, 98, 640] }, P_BRAM, 1.08),
        rig(s, PANITIA, { expr: 'oh', facing: 0.45, look: 0.7, nd: 7, tR: [630, 640, 1, 165, 630], hr: 'mikrofon', tL: [410, 690, 1, 150, 660] }, [0.95, 0, -6.4], 0.98),
        ...keramaian(s), ...daunJatuh(s)] }; },
  // 12A Rudi gugup menunjuk Pak Bram; Bram memperhatikan tajam
  '12A': (f, l, s) => { const gem = sin(s * 18) * 4;
    const poseR = pz(s, [[B['12A'], { expr: 'bingung', facing: -0.45, look: -0.7, nd: 12, headTilt: 7, tR: [q(665 + gem, 0), 600, 1, 168, 635], hr: 'mangkukSoto', tL: [405, 660, 1, 180, 690] }],
      [T['12'] + 1.6, { expr: 'bingung', facing: 0.55, look: 0.85, nd: 9, headTilt: 6, tR: [q(665 + gem, 0), 600, 1, 168, 635], hr: 'mangkukSoto', tL: [330, 560, 1, 165, 610] }, 0.6]]);
    const poseJ = { expr: 'curiga', facing: 0.55, look: 0.85, nd: 6, headTilt: 2, tR: [690, 545, 1, 170, 620], hr: 'sendokCicip', tL: [400, 690, 1, 150, 660] };
    const poseB = { expr: 'stern', facing: -0.65, look: -0.95, nd: 8, headTilt: 5, nf: 3, tR: [680, 600, 1, 165, 635], tL: [396, 712, 0, 98, 640] };
    return { cam: K(s, [[B['12A'], cam([3.8, 2.0, -1.7], [1.95, 1.3, -8.9], 46, -1)], [B['13A'], cam([3.3, 1.95, -2.7], [1.9, 1.28, -8.9], 45, 0.5), 'lin']]),
      foc: [2.0, 1.25, -8.6], ap: 0.0006, sh: [1.9, 0, -8.6], light: SIANG2, world: dunia(s),
      act: [rig(s, JURI, poseJ, [1.85, 0, -6.95], 1.05), rig(s, RUDI, bicara(poseR, 'RUDI', s, 'bingung'), P_RUDI, 1.08),
        rig(s, BRAM, poseB, P_BRAM, 1.08), ...keramaian(s), ...daunJatuh(s)] }; },
  // 13A juri berpindah ke meja Ibu (tracking), Ibu menyajikan soto dengan tenang
  '13A': (f, l, s) => { const u = E(s, B['13A'] + 0.15, B['13A'] + 1.5);
    const jx = 1.75 - 3.5 * u;
    const langkah = sin(s * 6.4) * 5 * (u > 0.02 && u < 0.98 ? 1 : 0.25);
    const poseJ = pz(s, [[B['13A'], { expr: 'curiga', facing: -0.5, look: -0.8, nd: 9, headTilt: q(5 + langkah * 0.3), tR: [q(660 + langkah, 0), 620, 1, 165, 635], hr: 'sendokCicip', tL: [q(400 - langkah, 0), 690, 1, 150, 660] }],
      [B['14A'] - 0.3, { expr: 'fokus', facing: -0.35, look: -0.55, nd: 13, headTilt: 7, tR: [665, 600, 1, 168, 635], hr: 'sendokCicip', tL: [400, 690, 1, 150, 660] }, 0.7]]);
    const poseI = pz(s, [[B['13A'], poseIbuMasak(s, 0.5)],
      [T['13'] - 0.2, { expr: 'tenang', facing: 0.45, look: 0.7, nd: 8, headTilt: 4, tR: [665, 600, 1, 168, 635], hr: 'mangkukSoto', tL: [405, 660, 1, 180, 690] }, 0.7]]);
    return { cam: K(s, [[B['13A'], cam([1.6, 2.05, -0.7], [1.2, 1.3, -8.6], 47, 1)], [B['14A'], cam([-0.5, 1.98, -1.3], [-1.55, 1.3, -8.9], 46, -0.5), 'lin']]),
      foc: [-1.2, 1.25, -8.5], ap: 0.0005, sh: [-1.2, 0, -8.5], light: SIANG2, world: dunia(s),
      act: [rig(s, JURI, poseJ, [q(jx, 3), 0, -7.1], 1.08),
        rig(s, PANITIA, { expr: 'ramah', facing: -0.4, look: -0.65, nd: 6, tR: [630, 640, 1, 165, 630], hr: 'mikrofon', tL: [410, 690, 1, 150, 660] }, [q(jx + 0.9, 3), 0, -6.55], 0.98),
        rig(s, IBU, bicara(poseI, 'IBU', s, 'tenang'), P_IBU, 1.08),
        rig(s, MAMAD, { ...DIAM, facing: -0.45, look: -0.7, expr: 'oh' }, [-0.85, 0, -7.35]),
        rig(s, RUDI, { expr: 'bingung', facing: -0.6, look: -0.9, nd: 11, headTilt: 7, tR: [640, 650, 1, 158, 650], tL: [400, 700, 1, 145, 655] }, P_RUDI, 1.02),
        ...keramaian(s), ...daunJatuh(s)] }; },
  // 14A juri mencicipi soto Ibu, terdiam, menatap Ibu terkejut
  '14A': (f, l, s) => { const poseJ = pz(s, [[B['14A'], { expr: 'fokus', facing: -0.35, look: -0.55, nd: 15, headTilt: 8, tR: [700, 500, 1, 172, 600], hr: 'sendokCicip', tL: [400, 690, 1, 150, 660] }],
      [T['14'] + 1.2, { expr: 'oh', facing: -0.45, look: -0.7, nd: 4, headTilt: -4, tR: [690, 545, 1, 170, 620], hr: 'sendokCicip', tL: [400, 690, 1, 150, 660] }, 0.65],
      [B['15A'] - 0.3, { expr: 'kagum', facing: -0.5, look: -0.8, nd: 6, headTilt: 2, tR: [700, 540, 1, 172, 618], hr: 'sendokCicip', tL: [400, 690, 1, 150, 660] }, 0.7]]);
    const poseI = { expr: 'tenang', facing: 0.45, look: 0.7, nd: 8, headTilt: 4, tR: [665, 600, 1, 168, 635], hr: 'mangkukSoto', tL: [405, 660, 1, 180, 690] };
    return { cam: K(s, [[B['14A'], cam([0.35, 1.98, -1.5], [-1.6, 1.3, -8.9], 46, -1)], [B['15A'], cam([0.1, 1.93, -2.4], [-1.6, 1.28, -8.9], 45, 0.5), 'lin']]),
      foc: [-1.6, 1.25, -8.6], ap: 0.0006, sh: [-1.5, 0, -8.6], light: ISTIMEWA, world: dunia(s),
      act: [rig(s, JURI, bicara(poseJ, 'JURI', s, 'kagum'), [-1.85, 0, -6.95], 1.08),
        rig(s, IBU, poseI, P_IBU, 1.08),
        rig(s, MAMAD, { ...DIAM, facing: -0.5, look: -0.8, expr: 'oh' }, [-0.85, 0, -7.35]),
        rig(s, PANITIA, { expr: 'oh', facing: -0.45, look: -0.7, nd: 7, tR: [630, 640, 1, 165, 630], hr: 'mikrofon', tL: [410, 690, 1, 150, 660] }, [-0.95, 0, -6.4], 0.98),
        ...keramaian(s), ...daunJatuh(s),
        ...kartu('RASA LAMA', s, T['14'] + 1.3, [-0.7, 3.15, -8.2], 0.6, 140)] }; },
  // 15A Ibu menjawab tenang; Pak Bram gelisah di seberang mulai maju
  '15A': (f, l, s) => { const u = E(s, T['15'] + 2.2, B['16A'] - 0.2);
    const poseI = pz(s, [[B['15A'], { expr: 'tenang', facing: 0.45, look: 0.7, nd: 8, headTilt: 4, tR: [665, 600, 1, 168, 635], hr: 'mangkukSoto', tL: [405, 660, 1, 180, 690] }],
      [B['16A'] - 0.3, { expr: 'stern', facing: 0.55, look: 0.85, nd: 6, headTilt: 2, tR: [660, 620, 1, 165, 642], hr: 'mangkukSoto', tL: [405, 660, 1, 180, 690] }, 0.8]]);
    const poseB = { expr: 'marah', facing: -0.7, look: -1.05, nd: 8, headTilt: 5, nf: 4, ba: -4, tR: [700, 560, 1, 170, 620], tL: [396, 712, 0, 98, 640] };
    const poseJ = { expr: 'kagum', facing: -0.5, look: -0.8, nd: 7, headTilt: 3, tR: [690, 545, 1, 170, 620], hr: 'sendokCicip', tL: [400, 690, 1, 150, 660] };
    return { cam: K(s, [[B['15A'], cam([-0.15, 2.05, -0.5], [-0.9, 1.3, -9.0], 47, 1)], [B['16A'], cam([0.55, 2.0, -0.1], [-0.2, 1.3, -9.0], 47, -0.5), 'lin']]),
      foc: [-0.7, 1.25, -8.7], ap: 0.0005, sh: [-0.8, 0, -8.7], light: SIANG2, world: dunia(s),
      act: [rig(s, JURI, poseJ, [-1.85, 0, -6.95], 1.05), rig(s, IBU, bicara(poseI, 'IBU', s, 'tenang'), P_IBU, 1.08),
        rig(s, MAMAD, { ...DIAM, facing: 0.5, look: 0.8, expr: 'curiga' }, [-0.85, 0, -7.35]),
        rig(s, BRAM, poseB, [q(2.85 - 1.15 * u, 3), 0, q(-8.15 + 0.55 * u, 3)], 1.08),
        rig(s, RUDI, { expr: 'bingung', facing: -0.6, look: -0.9, nd: 12, headTilt: 8, tR: [640, 650, 1, 158, 650], tL: [400, 700, 1, 145, 655] }, P_RUDI, 1.02),
        ...keramaian(s), ...daunJatuh(s)] }; },
  // 16A Pak Bram menuduh keras; penonton menoleh/berbisik, Rudi tidak nyaman, Ibu+Mamad menatap
  '16A': (f, l, s) => { const poseB = pz(s, [[B['16A'], { expr: 'marah', facing: -0.75, look: -1.1, nd: 6, headTilt: 2, nf: 5, ba: -5, bb: 4, tR: [760, 430, 1, 180, 560], tL: [350, 640, 1, 155, 635] }],
      [B['17A'] - 0.3, { expr: 'marah', facing: -0.7, look: -1.05, nd: 8, headTilt: 4, nf: 4, ba: -4, tR: [730, 500, 1, 176, 590], tL: [380, 690, 1, 150, 655] }, 0.7]]);
    const poseI = { expr: 'stern', facing: 0.6, look: 0.9, nd: 6, headTilt: 2, tR: [660, 620, 1, 165, 642], hr: 'mangkukSoto', tL: [405, 660, 1, 180, 690] };
    const poseM = { expr: 'marah', facing: 0.6, look: 0.9, nd: 7, headTilt: 4, nf: 3, tR: [700, 560, 1, 170, 620], tL: [396, 712, 0, 98, 640] };
    const poseR = { expr: 'bingung', facing: -0.65, look: -0.95, nd: 14, headTilt: 9, tR: [630, 680, 1, 155, 655], tL: [400, 700, 1, 145, 655] };
    const poseJ = { expr: 'oh', facing: 0.55, look: 0.85, nd: 6, headTilt: 2, tR: [690, 545, 1, 170, 620], hr: 'sendokCicip', tL: [400, 690, 1, 150, 660] };
    return { cam: K(s, [[B['16A'], cam([0.15, 2.2, 1.5], [0.1, 1.32, -9.2], 48, 1)], [B['17A'], cam([0.35, 2.1, 0.4], [0.05, 1.3, -9.2], 47, -0.5), 'lin']]),
      foc: [0.1, 1.25, -8.8], ap: 0.0005, sh: [0, 0, -8.8], light: SIANG2, world: dunia(s),
      act: [rig(s, BRAM, bicara(poseB, 'PAK BRAM', s, 'marah'), [1.7, 0, -7.6], 1.1),
        rig(s, IBU, poseI, P_IBU, 1.05), rig(s, MAMAD, poseM, [-0.85, 0, -7.35]),
        rig(s, JURI, poseJ, [-1.85, 0, -6.95], 1.02), rig(s, RUDI, poseR, P_RUDI, 1.02),
        rig(s, PANITIA, { expr: 'oh', facing: 0.55, look: 0.85, nd: 7, tR: [650, 600, 1, 168, 628], hr: 'mikrofon', tL: [410, 690, 1, 150, 660] }, [-0.95, 0, -6.4], 0.98),
        ...keramaian(s, 1), ...daunJatuh(s),
        ...kartu('DITUDUH', s, T['16'] + 1.4, [0.2, 3.25, -8.4], 0.66, 160)] }; },
  // 17A medium-wide Ibu+Mamad+Pak Bram: Ibu tenang, melihat buku terbungkus di tangan Mamad
  '17A': (f, l, s) => { const poseI = pz(s, [[B['17A'], { expr: 'stern', facing: 0.6, look: 0.9, nd: 6, headTilt: 2, tR: [660, 620, 1, 165, 642], tL: [405, 660, 1, 180, 690] }],
      [T['17'] + 1.9, { expr: 'tenang', facing: 0.55, look: 0.85, nd: 10, headTilt: 5, tR: [700, 560, 1, 170, 620], tL: [405, 660, 1, 180, 690] }, 0.7]]);
    const poseM = pz(s, [[B['17A'], { expr: 'curiga', facing: 0.55, look: 0.85, nd: 8, headTilt: 5, tR: [665, 600, 1, 168, 635], hr: 'bukuBungkus', tL: [430, 640, 1, 175, 675] }],
      [B['18A'] - 0.3, { expr: 'stern', facing: 0.5, look: 0.8, nd: 11, headTilt: 6, tR: [660, 615, 1, 166, 640], hr: 'bukuBungkus', tL: [445, 630, 1, 178, 670] }, 0.8]]);
    const poseB = { expr: 'curiga', facing: -0.7, look: -1.05, nd: 8, headTilt: 5, nf: 3, tR: [680, 600, 1, 165, 635], tL: [396, 712, 0, 98, 640] };
    return { cam: K(s, [[B['17A'], cam([0.45, 2.05, 0.2], [-0.35, 1.3, -8.9], 47, -1)], [B['18A'], cam([0.2, 1.98, -0.8], [-0.45, 1.28, -8.9], 46, 0.5), 'lin']]),
      foc: [-0.5, 1.25, -8.6], ap: 0.0005, sh: [-0.6, 0, -8.6], light: ISTIMEWA, world: dunia(s),
      act: [rig(s, IBU, bicara(poseI, 'IBU', s, 'tenang'), P_IBU, 1.08), rig(s, MAMAD, poseM, [-0.85, 0, -7.35], 1.05),
        rig(s, BRAM, poseB, [1.7, 0, -7.6], 1.08),
        rig(s, JURI, { expr: 'curiga', facing: 0.5, look: 0.8, nd: 8, headTilt: 4, tR: [690, 545, 1, 170, 620], hr: 'sendokCicip', tL: [400, 690, 1, 150, 660] }, [-1.85, 0, -6.95], 1.0),
        rig(s, RUDI, { expr: 'bingung', facing: -0.65, look: -0.95, nd: 13, headTilt: 8, tR: [630, 680, 1, 155, 655], tL: [400, 700, 1, 145, 655] }, P_RUDI, 1.0),
        ...keramaian(s, 1), ...daunJatuh(s),
        ...kartu('BUKU BICARA', s, T['17'] + 2.0, [-0.4, 3.2, -8.2], 0.56, 120)] }; },
  // 18A Mamad narasi menggenggam buku lebih erat; Ibu tenang, Bram menatap buku
  '18A': (f, l, s) => { const poseM = pz(s, [[B['18A'], { expr: 'stern', facing: 0.5, look: 0.8, nd: 11, headTilt: 6, tR: [660, 615, 1, 166, 640], hr: 'bukuBungkus', tL: [445, 630, 1, 178, 670] }],
      [B['19A'] - 0.3, { expr: 'curiga', facing: -0.35, look: -0.55, nd: 8, headTilt: 4, tR: [660, 615, 1, 166, 640], hr: 'bukuBungkus', tL: [445, 630, 1, 178, 670] }, 0.9]]);
    const poseI = poseIbuMasak(s, 0.8); poseI.facing = 0.55; poseI.look = 0.85; poseI.expr = 'tenang'; poseI.nd = 9;
    const poseB = { expr: 'curiga', facing: -0.7, look: -1.05, nd: 10, headTilt: 6, nf: 3, tR: [660, 640, 1, 162, 648], tL: [396, 712, 0, 98, 640] };
    return { cam: K(s, [[B['18A'], cam([-1.9, 2.0, -0.5], [-0.35, 1.3, -8.8], 47, 1)], [B['19A'], cam([-1.55, 1.95, -1.5], [-0.3, 1.28, -8.8], 46, -0.5), 'lin']]),
      foc: [-0.6, 1.22, -8.4], ap: 0.0005, sh: [-0.6, 0, -8.5], light: ISTIMEWA, world: dunia(s),
      act: [rig(s, IBU, poseI, P_IBU, 1.05), rig(s, MAMAD, bicara(poseM, 'MAMAD', s, 'stern'), [-0.85, 0, -7.35], 1.05),
        rig(s, BRAM, poseB, [1.7, 0, -7.6], 1.05),
        rig(s, RUDI, { expr: 'bingung', facing: -0.65, look: -0.95, nd: 13, headTilt: 8, tR: [630, 680, 1, 155, 655], tL: [400, 700, 1, 145, 655] }, P_RUDI, 1.0),
        ...keramaian(s), ...daunJatuh(s)] }; },
  // 19A panitia naik panggung ber-mikrofon mengumumkan penundaan; penonton ramai, Rudi menatap Ibu, Bram senyum tipis
  '19A': (f, l, s) => { const u = E(s, B['19A'] + 0.1, B['19A'] + 1.3);
    const poseP = pz(s, [[B['19A'], { expr: 'ramah', facing: -0.2, look: -0.35, nd: 7, headTilt: 4, tR: [680, 560, 1, 170, 620], hr: 'mikrofon', tL: [410, 690, 1, 150, 660] }],
      [T['19'] + 0.4, { expr: 'stern', facing: 0.05, look: 0.1, nd: 4, headTilt: -2, tR: [715, 470, 1, 176, 585], hr: 'mikrofon', tL: [360, 640, 1, 158, 635] }, 0.6],
      [B['20A'] - 0.3, { expr: 'ramah', facing: 0.15, look: 0.3, nd: 6, headTilt: 2, tR: [700, 520, 1, 172, 608], hr: 'mikrofon', tL: [390, 680, 1, 152, 650] }, 0.8]]);
    const poseB = { expr: 'ramah', facing: -0.65, look: -1.0, nd: 7, headTilt: 4, tR: [640, 680, 1, 158, 652], tL: [396, 712, 0, 98, 640] };
    const poseR = { expr: 'bingung', facing: -0.75, look: -1.1, nd: 10, headTilt: 6, tR: [630, 680, 1, 155, 655], tL: [400, 700, 1, 145, 655] };
    return { cam: K(s, [[B['19A'], cam([0.2, 2.35, -3.4], [0, 1.6, -13.5], 47, 1)], [B['20A'], cam([-0.35, 2.28, -4.4], [-0.1, 1.55, -13.8], 46, -0.5), 'lin']]),
      foc: [0, 1.5, -11], ap: 0.0005, sh: [0, 0, -10], light: SIANG2, world: dunia(s),
      act: [rig(s, PANITIA, bicara(poseP, 'PANITIA', s, 'stern'), [q(-1.6 + 1.6 * u, 3), 0.42, q(-13.6 - 0.5 * u, 3)], 1.05),
        rig(s, IBU, poseIbuMasak(s, 0.85), P_IBU, 1.0),
        rig(s, MAMAD, { expr: 'oh', facing: -0.3, look: -0.5, nd: 7, tR: [660, 615, 1, 166, 640], hr: 'bukuBungkus', tL: [445, 630, 1, 178, 670] }, [-0.85, 0, -7.35]),
        rig(s, BRAM, poseB, [1.7, 0, -7.6], 1.05), rig(s, RUDI, poseR, P_RUDI, 1.02),
        rig(s, JURI, { expr: 'curiga', facing: -0.3, look: -0.5, nd: 8, headTilt: 4, tR: [690, 545, 1, 170, 620], hr: 'sendokCicip', tL: [400, 690, 1, 150, 660] }, [-1.85, 0, -6.95], 1.0),
        ...keramaian(s, 1), ...daunJatuh(s),
        ...kartu('DITUNDA', s, T['19'] + 2.2, [0, 3.6, -10.5], 0.66, 160)] }; },
  // 20A Pak Bram percaya diri berjalan meninggalkan arena; Rudi diam menatap
  '20A': (f, l, s) => { const u = E(s, T['20'] + 1.4, B['21A'] - 0.2);
    const langkah = sin(s * 6.4) * 6 * (u > 0.02 && u < 0.98 ? 1 : 0.2);
    const poseB = pz(s, [[B['20A'], { expr: 'ramah', facing: -0.65, look: -1.0, nd: 6, headTilt: 3, tR: [700, 560, 1, 170, 620], tL: [396, 712, 0, 98, 640] }],
      [T['20'] + 1.2, { expr: 'santai', facing: 0.65, look: 0.95, nd: 4, headTilt: -2, tR: [q(640 + langkah, 0), 690, 1, 155, 655], tL: [q(400 - langkah, 0), 700, 1, 148, 658] }, 0.7]]);
    const poseR = { expr: 'bingung', facing: 0.55, look: 0.85, nd: 12, headTilt: 8, tR: [630, 690, 1, 152, 658], tL: [400, 700, 1, 145, 655] };
    const poseM = { expr: 'curiga', facing: 0.55, look: 0.85, nd: 8, headTilt: 5, tR: [660, 615, 1, 166, 640], hr: 'bukuBungkus', tL: [445, 630, 1, 178, 670] };
    return { cam: K(s, [[B['20A'], cam([-0.6, 2.05, 0.2], [0.5, 1.3, -8.8], 47, 1)], [B['21A'], cam([0.3, 2.0, -0.6], [0.9, 1.3, -8.6], 47, -0.5), 'lin']]),
      foc: [0.6, 1.25, -8.4], ap: 0.0005, sh: [0.5, 0, -8.4], light: SIANG2, world: dunia(s),
      act: [rig(s, BRAM, bicara(poseB, 'PAK BRAM', s, 'ramah'), [q(1.7 + 1.9 * u, 3), 0, q(-7.6 + 1.15 * u, 3)], 1.08),
        rig(s, RUDI, poseR, P_RUDI, 1.05), rig(s, MAMAD, poseM, [-0.85, 0, -7.35], 1.02),
        rig(s, IBU, poseIbuMasak(s, 0.85), P_IBU, 1.02),
        rig(s, PANITIA, { expr: 'ramah', facing: 0.3, look: 0.5, nd: 6, tR: [700, 520, 1, 172, 608], hr: 'mikrofon', tL: [390, 680, 1, 152, 650] }, [0, 0.42, -14.1], 1.0),
        ...keramaian(s), ...daunJatuh(s)] }; },
  // 21A kamera bergerak perlahan menuju buku terbungkus di tangan Mamad (tidak dibuka), dramatis
  '21A': (f, l, s) => { const poseM = pz(s, [[B['21A'], { expr: 'curiga', facing: 0.45, look: 0.7, nd: 10, headTilt: 6, tR: [660, 615, 1, 166, 640], hr: 'bukuBungkus', tL: [445, 630, 1, 178, 670] }],
      [B['22A'] - 0.3, { expr: 'stern', facing: 0.1, look: 0.2, nd: 12, headTilt: 7, tR: [655, 605, 1, 166, 638], hr: 'bukuBungkus', tL: [450, 622, 1, 178, 666] }, 1.0]]);
    const poseI = poseIbuMasak(s, 0.9); poseI.facing = 0.55; poseI.look = 0.85; poseI.expr = 'tenang'; poseI.nd = 10;
    return { cam: K(s, [[B['21A'], cam([0.7, 2.0, -0.8], [-0.55, 1.3, -8.4], 46, -1)], [B['22A'], cam([0.05, 1.82, -2.8], [-0.68, 1.22, -7.9], 45, 0.5), 'lin']]),
      foc: [-0.7, 1.18, -7.7], ap: 0.0007, sh: [-0.7, 0, -7.8], light: ISTIMEWA, world: dunia(s),
      act: [rig(s, MAMAD, bicara(poseM, 'MAMAD', s, 'stern'), [-0.85, 0, -7.35], 1.08),
        rig(s, IBU, poseI, P_IBU, 1.02),
        rig(s, RUDI, { expr: 'bingung', facing: -0.65, look: -0.95, nd: 12, headTilt: 8, tR: [630, 690, 1, 152, 658], tL: [400, 700, 1, 145, 655] }, P_RUDI, 1.0),
        ...keramaian(s), ...daunJatuh(s)] }; },
  // 22A CTA follow + BERSAMBUNG PART 5 di scene hidup, buku tetap terbungkus
  '22A': (f, l, s) => { const poseM = pz(s, [[B['22A'], { expr: 'stern', facing: 0.1, look: 0.2, nd: 10, headTilt: 6, tR: [655, 605, 1, 166, 638], hr: 'bukuBungkus', tL: [450, 622, 1, 178, 666] }],
      [T['22'] + 0.6, { expr: 'ramah', facing: -0.05, look: -0.1, nd: 5, headTilt: 2, tR: [655, 605, 1, 166, 638], hr: 'bukuBungkus', tL: [450, 622, 1, 178, 666] }, 0.7],
      [TOTAL_S - 2.2, { expr: 'santai', facing: -0.25, look: -0.45, nd: 9, headTilt: 5, tR: [650, 630, 1, 162, 650], hr: 'bukuBungkus', tL: [440, 645, 1, 175, 678] }, 0.9]]);
    const u = pop(s, TOTAL_S - 2.1, 0.5, 1.5);
    return { cam: K(s, [[B['22A'], cam([-0.15, 1.95, -1.5], [-0.45, 1.3, -8.6], 46, 1)], [TOTAL_S, cam([-0.45, 1.9, -0.5], [-0.5, 1.32, -8.8], 47, -0.5), 'lin']]),
      foc: [-0.6, 1.25, -8.2], ap: 0.0006, sh: [-0.6, 0, -8.4], light: ISTIMEWA, world: dunia(s),
      act: [rig(s, MAMAD, bicara(poseM, 'MAMAD', s, 'ramah'), [-0.85, 0, -7.35], 1.05),
        rig(s, IBU, poseIbuMasak(s, 0.5), P_IBU, 1.05),
        rig(s, RUDI, { expr: 'bingung', facing: -0.6, look: -0.9, nd: 12, headTilt: 8, tR: [630, 690, 1, 152, 658], tL: [400, 700, 1, 145, 655] }, P_RUDI, 1.02),
        rig(s, JURI, { expr: 'curiga', facing: 0.4, look: 0.65, nd: 8, headTilt: 4, tR: [690, 545, 1, 170, 620], hr: 'sendokCicip', tL: [400, 690, 1, 150, 660] }, [-1.85, 0, -6.95], 1.0),
        ...keramaian(s), ...daunJatuh(s),
        ...(u > 0.02 ? [X('fxBersambung', { t2: 'PART 5 TAMAT' }, [-0.3, 2.75, -6.9], 0.55 * Math.min(u, 1.1), { order: 7 })] : [])] }; },
};
const LAIN = {
  THUMB: () => ({ cam: cam([0.15, 2.1, 0.2], [-0.35, 1.32, -9.0], 47, -1), foc: [-0.5, 1.25, -8.4], ap: 0.0006, hand: 0, sh: [-0.6, 0, -8.4], light: ISTIMEWA, world: dunia(2),
    act: [rig(2, IBU, { expr: 'stern', facing: 0.55, look: 0.85, nd: 6, blink: 0, tR: [660, 620, 1, 165, 642], hr: 'mangkukSoto', tL: [405, 660, 1, 180, 690] }, P_IBU, 1.08),
      rig(2, MAMAD, { expr: 'marah', facing: 0.55, look: 0.85, nd: 7, blink: 0, open: 0.55, tR: [655, 605, 1, 166, 638], hr: 'bukuBungkus', tL: [450, 622, 1, 178, 666] }, [-0.85, 0, -7.35], 1.08),
      rig(2, BRAM, { expr: 'marah', facing: -0.75, look: -1.1, nd: 6, blink: 0, open: 0.5, nf: 5, ba: -5, tR: [760, 430, 1, 180, 560], tL: [350, 640, 1, 155, 635] }, [1.7, 0, -7.6], 1.1),
      rig(2, JURI, { expr: 'oh', facing: 0.45, look: 0.7, nd: 8, blink: 0, tR: [690, 545, 1, 170, 620], hr: 'sendokCicip', tL: [400, 690, 1, 150, 660] }, [-1.85, 0, -6.95], 1.02),
      ...keramaian(2, 1)] }),
  MAMAD: potret({ ...MAMAD, expr: 'ramah' }, [0.1, 0, -4.2]), IBU: potret({ ...IBU, expr: 'tenang' }, [0.1, 0, -4.2]),
  RUDI: potret({ ...RUDI, expr: 'ramah' }, [0.1, 0, -4.2]), BRAM: potret({ ...BRAM, expr: 'stern' }, [0.1, 0, -4.2]),
  JURI: potret({ ...JURI, expr: 'santai' }, [0.1, 0, -4.2]),
};
export const { SHOTS, shotAt, camAt, dofAt, lightFor, actorsAt, worldAt } = film({ TOTAL, ST, TR, N, cahaya: CAHAYA, lain: LAIN });
