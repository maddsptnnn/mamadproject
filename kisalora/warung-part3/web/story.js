// story.js: Warung Sebelah PART 3 (kisalora 2.5D). 18 shot, VO ElevenLabs.
// Kamera lebih jauh dari Part 1 (permintaan Achmad): karakter 1/3–<1/2 frame,
// lingkungan terbaca, tidak ada kepotong tiang/tepi.
import { clamp, lerp, sin, q, E, pop, dip, cam, K, m, daun, potret, film, rig, pz, X } from './director.js';
import { PAGI, SIANG, SORE } from './lighting.js';
import { STARTS, TOTAL_S, AMP } from './vo-data.js';

export const TOTAL = Math.round(TOTAL_S * 30);
const T = STARTS;
const B = {}; for (let i = 0; i <= 18; i++) B[i + 'A'] = i === 0 ? 0 : T[String(i).padStart(2, '0')] - 0.32;
const ST = Object.entries(B).map(([id, s]) => [id, Math.round(s * 30)]);
const TR = { '5A': ['W', 1, 0], '11A': ['W', -1, 0], '14A': ['W', 1, 0] };
// cahaya hangat + mutu istimewa di shot kunci: sinar (udara bercahaya), pendar (bloom),
// licin (pantulan planar lantai), env (pantulan lingkungan). Mesin: bayangan directional
// PCFSoft, AO sudut, fog jarak, normal map + roughness di tekstur dunia.
const CAHAYA = { ...PAGI, az: 58, kartu: 1.55, hemi: 2.15, el: 34, ex: 1.0, sat: 1.12, kx: 0.78, bay: 12, top: '#2f8fd8', hor: '#ffdfae', fog: '#f2dfc6', fogD: 0.0085, cov: 0.16, awS: '#d8e4ee' };
const ISTIMEWA = { ...CAHAYA, mutu: { sinar: 0.7, pendar: 0.8, licin: 0.35, env: 1.0 } };
const SIANG2 = { ...CAHAYA, ...SIANG, az: 58, kartu: 1.55, hemi: 1.95, kx: 0.64, sat: 1.1, top: '#2f8fd8', hor: '#ffe9c4' };
const SORE2 = { ...CAHAYA, ...SORE, az: 62, kartu: 1.6, el: 30, ex: 1.02, kx: 0.88, sat: 1.08, mutu: { sinar: 0.8, pendar: 0.9, licin: 0.3, env: 1.0 } };

const MAMAD = { cloth: '#e8a91c', pant: '#2e3448', skin: '#d99a6c', hat: 'none', h1: 'topiBis', hb: 'topiBisB', topi: '#22355e', lidah: '#182747', hair: '#2a2230', bx: 'kaosMamad', lengan: 'pendek', mid: 'panjangKets', ks: ['#f7f4ee', '#ffffff', '#22355e'], seed: 3 };
const IBU = { cloth: '#c65a3a', pant: '#4a2f2a', skin: '#e2a878', hat: 'none', h0: 'sanggulRendah', h1: 'rambut', hb: 'rambutB', rb: 'J', hair: '#6a574c', bx: 'blusIbu', apron: '#f6ead2', mid: 'batikRok', seed: 5 };
const RUDI = { cloth: '#2e7d4f', pant: '#6a4a34', skin: '#d8a078', hat: 'none', h1: 'rambut', hb: 'rambutB', rb: 'E', hair: '#241d28', apron: '#22242c', lengan: 'pendek', seed: 11 };
const PAKTUA = { cloth: '#7fb2d9', pant: '#5a4a3a', skin: '#e2a878', hat: 'none', h1: 'perak', hb: 'perakB', bx: 'rompiTua', specs: 1, stache: '#e8e4da', seed: 13 };
const PEL1 = { cloth: '#3f8f7a', pant: '#4a4460', skin: '#c98a5e', hat: 'cap', cap: '#c9342c', shoe: '#2b2140', seed: 8 };
const PEL2 = { cloth: '#8a6fc9', pant: '#3b3f5e', skin: '#e8b488', hat: 'hair', hair: '#2a2230', seed: 6 };
const PEL3 = { cloth: '#e8e2d2', pant: '#5a4a3a', skin: '#d8a078', hat: 'bald', stache: '#e8e4da', shoe: '#7a4a2c', seed: 9 };
const PEL4 = { cloth: '#c95a7a', pant: '#4a3a4a', skin: '#e8b488', hat: 'hijab', scarf: '#f2d8e2', seed: 7 };
const PEL5 = { cloth: '#4a8fd0', pant: '#3b3f5e', skin: '#d99a6c', hat: 'hair', hair: '#2a2230', seed: 12 };

const mulut = (who, s) => { const a = (AMP[who] || [])[clamp(Math.floor(s * 12), 0, 99999)] || 0; return a > 0.1 ? q(0.15 + a * 0.95) : undefined; };
const bicara = (p, who, s, expr) => { p.open = mulut(who, s); if (p.open !== undefined && expr) p.expr = expr; return p; };
const DIAM_M = { expr: 'ramah', facing: 0.2, look: 0.3, tR: [604, 712, 0, 98, 640], tL: [396, 712, 0, 98, 640] };
const TUNJUK = { expr: 'marah', facing: 0.55, look: 0.9, headTilt: -4, nf: 4, ba: -4, bb: 5, tR: [752, 428, 1, 178, 552], tL: [382, 700, 1, 152, 648] };

const poseIbuSendok = (s, lambat = 0) => {
  const p = { expr: 'tenang', facing: -0.1, look: -0.15, nd: 13, headTilt: 3 };
  const amp = lambat ? Math.max(0.3, 1 - lambat) : 1, w = s * 3.9;
  p.tL = [q(405 + 16 * amp * sin(w), 0), q(618 + 18 * amp * Math.cos(w), 0), 1, 188, q(692 + 8 * amp * sin(w + 1), 0)];
  p.hl = 'sendokSayur'; p.tR = [640, 668, 1, 170, 700];
  return p;
};
const BG = { px: 520, isi: 0, garis: 0 };
const pelanggan = (s, hp = 0) => [
  m({ ...PEL1, expr: 'kepo', L: 'down', R: hp ? 'hold' : 'down', hr: hp ? 'ponsel' : undefined, facing: 0.3, look: 0.55, headTilt: q(3 * sin(s * 1.3)) }, [1.95, 0, -11.4], 1, BG),
  m({ ...PEL2, expr: 'kepo', L: 'down', R: hp ? 'hold' : 'down', hr: hp ? 'ponsel' : undefined, facing: -0.35, look: -0.6, headTilt: q(4 * sin(s * 1.4 + 1)) }, [2.55, 0, -10.4], 1, BG),
  m({ ...PEL3, back: true, L: 'down', R: 'down' }, [-1.95, 0, -5.25], 0.96, BG),
  m({ ...PEL4, expr: 'kepo', L: 'down', R: 'down', facing: -0.4, look: -0.7, headTilt: q(3 * sin(s * 1.1 + 2)) }, [1.15, 0, -10.15], 1, BG),
  m({ ...PEL5, expr: 'kagum', L: 'down', R: 'point', facing: 0.5, look: 0.8 }, [0.62, 0, -10.7], 0.62, BG),
];
const daunJatuh = (s) => [0, 1, 2].map((i) => { const u = ((s * 0.16 + i * 0.37) % 1);
  return daun(0, [-1.6 + i * 1.5, 3.1 - u * 2.9, -5.2 - i * 1.6], [0.16, 0, 0], i * 2.4 + s, 0.09, i % 2 ? '#7bab4c' : '#a8c256'); }).flat();
const dunia = (s) => ({ p: {}, t: s });
const kartu = (t, s, t0, pos, skala = 1, z = 168) => {
  const u = pop(s, t0, 0.45, 1.5); if (u <= 0.02) return [];
  return [X('fxKartu', { t, z }, pos, skala * Math.min(u, 1.12), { order: 7 })];
};
const RUDI_DIAM = { expr: 'ramah', facing: -0.3, look: -0.5, tR: [650, 640, 1, 165, 690], tL: [380, 700, 1, 145, 650] };
const PAK_DIAM = { expr: 'stern', facing: -0.3, look: -0.55, nd: 10, tR: [612, 700, 1, 130, 655], tL: [396, 712, 0, 98, 640], hr: 'tongkat' };

const N = {
  // 0A PEMBUKA: poster lomba kuliner kota terbaca di tiang gang, Ibu menunjuk poster
  '0A': (f, l, s) => { const poseI = pz(s, [[0, { expr: 'tenang', facing: -0.55, look: -0.85, nd: 2, headTilt: -4, tL: [300, 470, 1, 170, 575], tR: [640, 668, 1, 170, 700] }],
      [B['1A'] - 0.35, { expr: 'stern', facing: 0.5, look: 0.8, nd: 6, headTilt: 3, tL: [405, 660, 1, 180, 690], tR: [640, 668, 1, 170, 700] }, 0.7]]);
    const poseM = pz(s, [[0, { expr: 'oh', facing: -0.6, look: -0.9, nd: 3, headTilt: -4, tR: [640, 660, 1, 155, 645], tL: [396, 712, 0, 98, 640] }],
      [B['1A'] - 0.35, { expr: 'curiga', facing: 0.5, look: 0.8, nd: 6, headTilt: 4, tR: [680, 560, 1, 168, 625], tL: [396, 712, 0, 98, 640] }, 0.7]]);
    const gem = sin(s * 20) * 6;
    return { cam: K(s, [[0, cam([-1.55, 2.05, 3.1], [-0.85, 1.35, -7.2], 47, 1)], [B['1A'], cam([-0.7, 1.95, 1.6], [-0.1, 1.32, -7.6], 46, -0.5), 'lin']]),
      foc: [-0.3, 1.25, -6.8], ap: 0.0006, sh: [0, 0, -7.5], light: SORE2, world: dunia(s),
      act: [rig(s, IBU, bicara(poseI, 'IBU', s, 'tenang'), [-0.78, 0, -6.58], 1.1), rig(s, MAMAD, poseM, [0.15, 0, -5.6]),
        rig(s, RUDI, { expr: 'bingung', facing: -0.5, look: -0.8, nd: 14, headTilt: 8, tR: [q(620 + gem, 0), 690, 1, 150, 660], tL: [q(400 - gem, 0), 700, 1, 145, 655] }, [0.55, 0, -7.6], 1.05),
        ...pelanggan(s), ...daunJatuh(s),
        ...kartu('LOMBA BESOK', s, T['00'] + 0.5, [-0.25, 2.95, -6.2], 0.58, 125)] }; },
  // 1A HOOK sore, nyambung cliffhanger Part 2: Rudi gemetar di depan warung Ibu
  '1A': (f, l, s) => { const gem = sin(s * 20) * 6;
    const poseR = { expr: 'bingung', facing: -0.5, look: -0.8, nd: 14, headTilt: 8, tR: [q(620 + gem, 0), 690, 1, 150, 660], tL: [q(400 - gem, 0), 700, 1, 145, 655] };
    const poseM = pz(s, [[0, { expr: 'oh', facing: 0.5, look: 0.8, nd: 5, tR: [680, 560, 1, 168, 625], tL: [396, 712, 0, 98, 640] }],
      [T['01'] + 2.0, { expr: 'curiga', facing: 0.15, look: 0.25, nd: 7, headTilt: 4, tR: [640, 660, 1, 155, 645], tL: [396, 712, 0, 98, 640] }, 0.6]]);
    const poseI = poseIbuSendok(s, 0.7); poseI.facing = 0.5; poseI.look = 0.8; poseI.nd = 6;
    return { cam: K(s, [[0, cam([-0.55, 1.9, 1.2], [0.05, 1.32, -7.6], 46, 1)], [B['2A'], cam([-0.65, 1.86, 0.4], [0.0, 1.3, -7.6], 45, -0.5), 'lin']]),
      foc: [0.05, 1.25, -6.8], ap: 0.0007, sh: [0, 0, -7.5], light: SORE2, world: dunia(s),
      act: [rig(s, IBU, poseI, [-0.78, 0, -6.58], 1.1), rig(s, MAMAD, bicara(poseM, 'MAMAD', s, 'oh'), [0.15, 0, -5.6]),
        rig(s, RUDI, poseR, [0.55, 0, -7.6], 1.05), ...pelanggan(s), ...daunJatuh(s),
        ...kartu('NAMA ITU', s, T['01'] + 2.1, [0.0, 2.72, -6.4], 0.7, 170)] }; },
  // 2A Rudi menyebut Pak Bram, menunjuk warung sebelah (banner terlihat)
  '2A': (f, l, s) => { const gem = sin(s * 18) * 5;
    const poseR = pz(s, [[B['2A'], { expr: 'bingung', facing: -0.45, look: -0.7, nd: 13, headTilt: 8, tR: [620, 690, 1, 150, 660], tL: [400, 700, 1, 145, 655] }],
      [T['02'] + 1.6, { expr: 'oh', facing: 0.55, look: 0.9, nd: 2, headTilt: -4, tR: [745, 445, 1, 178, 560], tL: [360, 650, 1, 158, 635], hl: 'amplopUtang' }, 0.55],
      [B['3A'] - 0.3, { expr: 'bingung', facing: 0.4, look: 0.65, nd: 8, headTilt: 5, tR: [690, 560, 1, 168, 620], tL: [360, 650, 1, 158, 635], hl: 'amplopUtang' }, 0.6]]);
    poseR.tL = [q(poseR.tL[0] + gem, 0), poseR.tL[1], 1, poseR.tL[3], poseR.tL[4]];
    const poseM = { expr: 'oh', facing: 0.55, look: 0.85, nd: 4, headTilt: -3, tR: [640, 660, 1, 155, 645], tL: [396, 712, 0, 98, 640] };
    const poseI = poseIbuSendok(s, 0.8); poseI.facing = 0.5; poseI.look = 0.8; poseI.expr = 'curiga';
    return { cam: K(s, [[B['2A'], cam([2.3, 2.0, -1.0], [-0.2, 1.3, -7.6], 46, -1)], [B['3A'], cam([2.15, 1.95, -1.9], [-0.25, 1.3, -7.6], 45, 0.5), 'lin']]),
      foc: [0.1, 1.25, -7], ap: 0.0007, sh: [0, 0, -7.5], light: SORE2, world: dunia(s),
      act: [rig(s, IBU, poseI, [-0.78, 0, -6.58], 1.1), rig(s, MAMAD, poseM, [-0.12, 0, -5.55], 0.92),
        rig(s, RUDI, bicara(poseR, 'RUDI', s, 'bingung'), [0.55, 0, -7.6], 1.05), ...pelanggan(s), ...daunJatuh(s),
        ...kartu('PAK BRAM', s, T['02'] + 1.7, [0.35, 2.72, -6.6], 0.7, 170)] }; },
  // 3A Mamad: tidak menyuruh membuka buku biru — Ibu memegang buku biru, Rudi geleng
  '3A': (f, l, s) => { const gel = sin(s * 7) * 6;
    const poseI = { expr: 'curiga', facing: 0.55, look: 0.85, nd: 8, headTilt: q(3 + gel * 0.4), tR: [665, 600, 1, 168, 640], hr: 'bukuBiru', tL: [405, 660, 1, 180, 690] };
    const poseM = pz(s, [[B['3A'], { expr: 'curiga', facing: -0.5, look: -0.8, nd: 10, headTilt: 6, tR: [700, 560, 1, 170, 620], tL: [396, 712, 0, 98, 640] }],
      [B['4A'] - 0.3, { expr: 'oh', facing: 0.5, look: 0.8, nd: 5, headTilt: -3, tR: [680, 580, 1, 168, 630], tL: [396, 712, 0, 98, 640] }, 0.6]]);
    const poseR = { expr: 'bingung', facing: -0.55, look: -0.85, nd: 12, headTilt: q(7 + gel), tR: [620, 690, 1, 150, 660], tL: [400, 700, 1, 145, 655] };
    return { cam: K(s, [[B['3A'], cam([1.25, 1.94, -0.1], [-0.55, 1.28, -7.2], 46, 1)], [B['4A'], cam([1.1, 1.89, -1.0], [-0.6, 1.26, -7.2], 45, -0.5), 'lin']]),
      foc: [-0.55, 1.2, -6.9], ap: 0.0008, sh: [-0.4, 0, -7.5], light: SORE2, world: dunia(s),
      act: [rig(s, IBU, poseI, [-0.78, 0, -6.58], 1.1), rig(s, MAMAD, bicara(poseM, 'MAMAD', s), [0.15, 0, -5.6]),
        rig(s, RUDI, poseR, [0.72, 0, -7.9], 1.0), ...pelanggan(s), ...daunJatuh(s)] }; },
  // 4A Rudi: cuma menukar, buku kosong sama persis — DUA BUKU ditunjukkan berdampingan
  '4A': (f, l, s) => { const poseR = pz(s, [[B['4A'], { expr: 'bingung', facing: -0.55, look: -0.85, nd: 12, headTilt: 7, tR: [640, 640, 1, 158, 645], hr: 'bukuKosong', tL: [400, 700, 1, 145, 655] }],
      [T['04'] + 1.8, { expr: 'oh', facing: -0.5, look: -0.8, nd: 8, headTilt: 4, tR: [665, 580, 1, 165, 625], hr: 'bukuKosong', tL: [380, 680, 1, 150, 650] }, 0.5]]);
    const poseI = { expr: 'oh', facing: 0.6, look: 0.9, nd: 6, headTilt: -2, tR: [665, 600, 1, 168, 640], hr: 'bukuBiru', tL: [405, 660, 1, 180, 690] };
    const poseM = { expr: 'oh', facing: 0.45, look: 0.7, nd: 7, headTilt: 4, tR: [640, 660, 1, 155, 645], tL: [396, 712, 0, 98, 640] };
    return { cam: K(s, [[B['4A'], cam([-1.45, 1.96, 0.5], [-0.05, 1.28, -7.0], 46, 1)], [B['5A'], cam([-1.2, 1.9, -0.4], [0.0, 1.26, -7.2], 45, -0.5), 'lin']]),
      foc: [0.05, 1.25, -6.2], ap: 0.0008, sh: [-0.2, 0, -7.5], light: SORE2, world: dunia(s),
      act: [rig(s, IBU, poseI, [-0.78, 0, -6.58], 1.1), rig(s, MAMAD, poseM, [-0.18, 0, -5.9], 0.85),
        rig(s, RUDI, bicara(poseR, 'RUDI', s, 'bingung'), [q(1.02 - 0.3 * E(s, B['4A'] + 0.3, B['5A'] - 0.4), 3), 0, -7.7], 1.02), ...pelanggan(s), ...daunJatuh(s),
        ...kartu('BUKU DITUKAR', s, T['04'] + 1.9, [0.0, 2.78, -6.4], 0.62, 140)] }; },
  // 5A kilas balik malam: buku asli difoto HP (flash), pagi kembali ke laci meja Ibu
  '5A': (f, l, s) => { const u = E(s, B['5A'] + 0.4, B['6A'] - 0.4);
    const poseM = pz(s, [[B['5A'], { expr: 'curiga', facing: -0.45, look: -0.7, nd: 14, headTilt: 8, tR: [675, 560, 1, 170, 620], hr: 'hpRekam', tL: [380, 690, 1, 150, 650] }],
      [B['5A'] + (B['6A'] - B['5A']) * 0.55, { expr: 'fokus', facing: -0.55, look: -0.85, nd: 17, headTilt: 10, tR: [660, 640, 1, 165, 650], hr: 'bukuBiru', tL: [380, 690, 1, 150, 650] }, 0.7]]);
    const poseI = poseIbuSendok(s, 0.6); poseI.facing = 0.4; poseI.look = 0.65; poseI.expr = 'curiga';
    const flash = (s > T['05'] + 1.1 && s < T['05'] + 1.32) || (s > T['05'] + 2.0 && s < T['05'] + 2.22);
    return { cam: K(s, [[B['5A'], cam([1.85, 1.95, 0.1], [-0.45, 1.25, -7.2], 46, -1)], [B['6A'], cam([1.7, 1.9, -0.8], [-0.5, 1.22, -7.2], 45, 0.5), 'lin']]),
      foc: [-0.4, 1.15, -6.7], ap: 0.0007, sh: [-0.4, 0, -7.5], light: flash ? ISTIMEWA : { ...SORE2, ex: 0.82, hemi: 1.5 }, world: dunia(s),
      act: [rig(s, IBU, poseI, [-0.78, 0, -6.58], 1.1), rig(s, MAMAD, bicara(poseM, 'MAMAD', s), [0.15, 0, -5.6]),
        ...pelanggan(s), ...daunJatuh(s),
        ...kartu('SEMALAMAN', s, B['5A'] + 0.35, [0.0, 2.78, -6.4], 0.66, 150)] }; },
  // 6A Ibu: dicuri tanpa membuka warung kita — memegang buku biru erat
  '6A': (f, l, s) => { const poseI = pz(s, [[B['6A'], { expr: 'oh', facing: 0.55, look: 0.85, nd: 7, headTilt: 2, tR: [665, 600, 1, 168, 640], hr: 'bukuBiru', tL: [430, 640, 1, 175, 675] }],
      [B['7A'] - 0.3, { expr: 'stern', facing: 0.6, look: 0.9, nd: 3, headTilt: -3, nf: 3, tR: [665, 600, 1, 168, 640], hr: 'bukuBiru', tL: [430, 640, 1, 175, 675] }, 0.7]]);
    const poseM = { expr: 'bingung', facing: -0.55, look: -0.85, nd: 10, headTilt: 6, tR: [640, 660, 1, 155, 645], tL: [396, 712, 0, 98, 640] };
    const poseR = { expr: 'bingung', facing: -0.55, look: -0.85, nd: 15, headTilt: 9, tR: [620, 690, 1, 150, 660], tL: [400, 700, 1, 145, 655] };
    return { cam: K(s, [[B['6A'], cam([1.05, 1.92, 0.3], [-0.55, 1.3, -7.3], 46, 1)], [B['7A'], cam([0.9, 1.87, -0.6], [-0.6, 1.28, -7.3], 45, -0.5), 'lin']]),
      foc: [-0.6, 1.25, -6.9], ap: 0.0007, sh: [-0.4, 0, -7.5], light: CAHAYA, world: dunia(s),
      act: [rig(s, IBU, bicara(poseI, 'IBU', s, 'stern'), [-0.78, 0, -6.58], 1.1), rig(s, MAMAD, poseM, [0.38, 0, -5.8], 0.88),
        rig(s, RUDI, poseR, [0.55, 0, -7.6], 1.05), ...pelanggan(s), ...daunJatuh(s)] }; },
  // 7A Mamad: lupa satu halaman, halaman paling belakang — Ibu membuka halaman cap
  '7A': (f, l, s) => { const poseI = pz(s, [[B['7A'], { expr: 'curiga', facing: 0.55, look: 0.85, nd: 10, headTilt: 5, tR: [665, 600, 1, 168, 640], hr: 'bukuBiru', tL: [405, 660, 1, 180, 690] }],
      [T['07'] + 1.7, { expr: 'oh', facing: 0.55, look: 0.85, nd: 8, headTilt: 3, tR: [670, 575, 1, 170, 630], hr: 'halamanCap', tL: [405, 660, 1, 180, 690] }, 0.55]]);
    const poseM = pz(s, [[B['7A'], { expr: 'stern', facing: -0.4, look: -0.65, nd: 9, headTilt: 6, tR: [700, 560, 1, 170, 620], tL: [396, 712, 0, 98, 640] }],
      [T['07'] + 1.8, { expr: 'oh', facing: -0.55, look: -0.85, nd: 12, headTilt: 7, tR: [720, 520, 1, 172, 610], tL: [396, 712, 0, 98, 640] }, 0.5]]);
    return { cam: K(s, [[B['7A'], cam([1.8, 1.97, 0.3], [-0.25, 1.3, -7.3], 46, -1)], [B['8A'], cam([1.45, 1.9, -0.7], [-0.35, 1.26, -7.2], 45, 0.5), 'lin']]),
      foc: [-0.2, 1.25, -6.8], ap: 0.0007, sh: [-0.3, 0, -7.5], light: ISTIMEWA, world: dunia(s),
      act: [rig(s, IBU, poseI, [-0.78, 0, -6.58], 1.1), rig(s, MAMAD, bicara(poseM, 'MAMAD', s, 'oh'), [0.42, 0, -5.9], 0.85),
        rig(s, PAKTUA, { ...PAK_DIAM, facing: -0.6, look: -0.9 }, [1.05, 0, -8.2], 0.95), ...pelanggan(s), ...daunJatuh(s),
        ...kartu('CAP BAPAK', s, T['07'] + 1.9, [0.05, 2.78, -6.4], 0.68, 160)] }; },
  // 8A Pak Tua menunjuk halaman cap yang dipegang Ibu, menghadap halaman itu
  '8A': (f, l, s) => { const poseP = pz(s, [[B['8A'], { expr: 'curiga', facing: -0.75, look: -1.15, nd: 9, headTilt: 6, tR: [612, 700, 1, 130, 655], hr: 'tongkat', tL: [330, 560, 1, 165, 610] }],
      [B['9A'] - 0.3, { expr: 'stern', facing: -0.6, look: -0.9, nd: 6, headTilt: 3, tR: [612, 700, 1, 130, 655], hr: 'tongkat', tL: [360, 620, 1, 155, 630] }, 0.7]]);
    const poseI = { expr: 'oh', facing: 0.6, look: 0.9, nd: 8, headTilt: 3, tR: [670, 575, 1, 170, 630], hr: 'halamanCap', tL: [405, 660, 1, 180, 690] };
    const poseM = { expr: 'oh', facing: -0.55, look: -0.85, nd: 12, headTilt: 7, tR: [640, 660, 1, 155, 645], tL: [396, 712, 0, 98, 640] };
    return { cam: K(s, [[B['8A'], cam([1.75, 1.94, -0.5], [-0.45, 1.26, -7.2], 46, -1)], [B['9A'], cam([1.35, 1.86, -1.2], [-0.45, 1.22, -7.2], 45, 0.5), 'lin']]),
      foc: [-0.5, 1.1, -6.8], ap: 0.0007, sh: [-0.4, 0, -7.5], light: CAHAYA, world: dunia(s),
      act: [rig(s, IBU, poseI, [-0.78, 0, -6.58], 1.1), rig(s, MAMAD, poseM, [-0.05, 0, -5.85], 0.78),
        rig(s, PAKTUA, bicara(poseP, 'PAK TUA', s, 'stern'), [0.92, 0, -8.15], 1.02), ...pelanggan(s), ...daunJatuh(s)] }; },
  // 9A Mamad: tanggal 20 tahun sebelum warung sebelah — menunjuk halaman cap lalu banner
  '9A': (f, l, s) => { const poseM = pz(s, [[B['9A'], { expr: 'oh', facing: -0.55, look: -0.85, nd: 12, headTilt: 7, tR: [720, 520, 1, 172, 610], tL: [396, 712, 0, 98, 640] }],
      [T['09'] + 2.0, { ...TUNJUK }, 0.55],
      [B['10A'] - 0.3, { expr: 'stern', facing: 0.5, look: 0.8, nd: 5, tR: [720, 480, 1, 175, 580], tL: [396, 712, 0, 98, 640] }, 0.6]]);
    const poseI = { expr: 'tenang', facing: 0.55, look: 0.85, nd: 7, headTilt: 3, tR: [670, 575, 1, 170, 630], hr: 'halamanCap', tL: [405, 660, 1, 180, 690] };
    return { cam: K(s, [[B['9A'], cam([-1.35, 1.96, 1.1], [0.05, 1.3, -7.6], 46, 1)], [B['10A'], cam([-1.2, 1.91, 0.2], [0.15, 1.3, -8], 45, -0.5), 'lin']]),
      foc: [0.1, 1.25, -7], ap: 0.0006, sh: [0, 0, -7.5], light: CAHAYA, world: dunia(s),
      act: [rig(s, IBU, poseI, [-0.78, 0, -6.58], 1.1), rig(s, MAMAD, bicara(poseM, 'MAMAD', s, 'stern'), [0.15, 0, -5.6]),
        rig(s, RUDI, { expr: 'bingung', facing: -0.55, look: -0.85, nd: 13, headTilt: 8, tR: [620, 690, 1, 150, 660], tL: [400, 700, 1, 145, 655] }, [0.55, 0, -7.6], 1.05),
        ...pelanggan(s), ...daunJatuh(s)] }; },
  // 10A Mamad merekam semuanya: HP REC mengarah buku cap + Rudi mengaku di samping
  '10A': (f, l, s) => { const poseM = { expr: 'fokus', facing: -0.35, look: -0.55, nd: 9, headTilt: 5, tR: [680, 545, 1, 172, 615], hr: 'hpRekam', tL: [396, 712, 0, 98, 640] };
    const poseI = { expr: 'tenang', facing: 0.55, look: 0.85, nd: 7, headTilt: 3, tR: [670, 575, 1, 170, 630], hr: 'halamanCap', tL: [405, 660, 1, 180, 690] };
    const poseR = { expr: 'bingung', facing: -0.5, look: -0.8, nd: 13, headTilt: 8, tR: [640, 650, 1, 155, 650], tL: [400, 700, 1, 145, 655] };
    return { cam: K(s, [[B['10A'], cam([1.7, 1.95, 0.9], [-0.2, 1.3, -7.2], 46, -1)], [B['11A'], cam([1.4, 1.9, -0.5], [-0.25, 1.28, -7.2], 45, 0.5), 'lin']]),
      foc: [0, 1.25, -6.5], ap: 0.0006, sh: [0, 0, -7.5], light: CAHAYA, world: dunia(s),
      act: [rig(s, IBU, poseI, [-0.78, 0, -6.58], 1.1), rig(s, MAMAD, bicara(poseM, 'MAMAD', s, 'fokus'), [0.4, 0, -5.9], 0.88),
        rig(s, RUDI, poseR, [0.55, 0, -7.6], 1.05), ...pelanggan(s, 1), ...daunJatuh(s),
        ...kartu('DIREKAM', s, T['10'] + 0.7, [0.0, 2.78, -6.4], 0.7, 170)] }; },
  // 11A sore video kami viral, komentar berbalik: HP komentar + pelanggan menonton
  '11A': (f, l, s) => { const poseM = pz(s, [[B['11A'], { expr: 'oh', facing: 0.3, look: 0.5, nd: 8, headTilt: 5, tR: [675, 560, 1, 170, 620], hr: 'hpKomentar', tL: [396, 712, 0, 98, 640] }],
      [B['12A'] - 0.3, { expr: 'ramah', facing: 0.1, look: 0.2, nd: 5, headTilt: 2, tR: [680, 545, 1, 172, 615], hr: 'hpKomentar', tL: [396, 712, 0, 98, 640] }, 0.7]]);
    const poseI = poseIbuSendok(s, 0.3); poseI.facing = 0.45; poseI.look = 0.7; poseI.expr = 'tenang';
    return { cam: K(s, [[B['11A'], cam([-0.15, 1.85, 3.6], [-0.1, 1.3, -8.5], 46, 1.5)], [B['12A'], cam([-0.3, 1.78, 2.7], [-0.12, 1.28, -8.5], 45, -0.5), 'lin']]),
      foc: [0.1, 1.2, -6], ap: 0.0006, sh: [0, 0, -7.5], light: SORE2, world: dunia(s),
      act: [rig(s, IBU, poseI, [-0.78, 0, -6.58], 1.1), rig(s, MAMAD, bicara(poseM, 'MAMAD', s, 'ramah'), [0.42, 0, -5.2]),
        rig(s, RUDI, { expr: 'bingung', facing: -0.4, look: -0.65, nd: 11, headTilt: 7, tR: [620, 690, 1, 150, 660], tL: [400, 700, 1, 145, 655] }, [0.95, 0, -8.6], 1.05),
        ...pelanggan(s, 1), ...daunJatuh(s),
        ...kartu('VIRAL BALIK', s, T['11'] + 1.6, [0.0, 2.85, -6.6], 0.62, 140)] }; },
  // 12A Rudi minta maaf, menunjuk banner wajah Ibu di warungnya
  '12A': (f, l, s) => { const poseR = pz(s, [[B['12A'], { expr: 'bingung', facing: -0.55, look: -0.85, nd: 15, headTilt: 9, tR: [620, 690, 1, 150, 660], tL: [400, 700, 1, 145, 655] }],
      [T['12'] + 1.9, { expr: 'oh', facing: 0.5, look: 0.85, nd: 0, headTilt: -6, tR: [745, 420, 1, 180, 545], tL: [380, 700, 1, 145, 650] }, 0.55]]);
    const poseI = poseIbuSendok(s, 0.7); poseI.facing = 0.55; poseI.look = 0.85; poseI.expr = 'stern';
    const poseM = { expr: 'curiga', facing: 0.5, look: 0.8, nd: 6, headTilt: 4, tR: [640, 660, 1, 155, 645], tL: [396, 712, 0, 98, 640] };
    return { cam: K(s, [[B['12A'], cam([2.3, 2.0, -1.0], [-0.2, 1.3, -7.6], 46, -1)], [B['13A'], cam([2.15, 1.95, -1.9], [-0.25, 1.3, -7.6], 45, 0.5), 'lin']]),
      foc: [0.1, 1.25, -7], ap: 0.0007, sh: [0, 0, -7.5], light: SORE2, world: dunia(s),
      act: [rig(s, IBU, poseI, [-0.78, 0, -6.58], 1.1), rig(s, MAMAD, poseM, [0.15, 0, -5.6]),
        rig(s, RUDI, bicara(poseR, 'RUDI', s, 'bingung'), [0.55, 0, -7.6], 1.05), ...pelanggan(s), ...daunJatuh(s)] }; },
  // 13A Ibu: turunkan, jangan kabur
  '13A': (f, l, s) => { const poseI = pz(s, [[B['13A'], { expr: 'stern', facing: 0.6, look: 0.9, nd: 3, headTilt: -3, nf: 3, tR: [700, 540, 1, 172, 620], tL: [405, 660, 1, 180, 690] }],
      [B['14A'] - 0.3, { expr: 'tenang', facing: 0.55, look: 0.85, nd: 7, headTilt: 2, tR: [668, 580, 1, 170, 640], tL: [405, 660, 1, 180, 690] }, 0.8]]);
    const poseR = { expr: 'bingung', facing: -0.55, look: -0.85, nd: 14, headTilt: 8, tR: [620, 690, 1, 150, 660], tL: [400, 700, 1, 145, 655] };
    const poseM = { expr: 'oh', facing: -0.5, look: -0.8, nd: 8, headTilt: 5, tR: [640, 660, 1, 155, 645], tL: [396, 712, 0, 98, 640] };
    return { cam: K(s, [[B['13A'], cam([1.2, 1.95, 0.2], [-0.55, 1.3, -7.2], 46, 1)], [B['14A'], cam([1.05, 1.9, -0.7], [-0.6, 1.28, -7.2], 45, -0.5), 'lin']]),
      foc: [-0.55, 1.25, -6.9], ap: 0.0007, sh: [-0.4, 0, -7.5], light: SORE2, world: dunia(s),
      act: [rig(s, IBU, bicara(poseI, 'IBU', s, 'stern'), [-0.78, 0, -6.58], 1.1), rig(s, MAMAD, poseM, [0.15, 0, -5.6]),
        rig(s, RUDI, poseR, [0.55, 0, -7.6], 1.05), ...pelanggan(s), ...daunJatuh(s)] }; },
  // 14A banner turun sebelum magrib: Rudi menarik banner di warung rival, gang ramai
  '14A': (f, l, s) => { const u = E(s, B['14A'] + 0.3, B['15A'] - 0.5);
    const poseR = { expr: 'fokus', facing: 0.35, look: 0.6, nd: -2, headTilt: -6, tR: [q(730 - 40 * u, 0), q(430 + 190 * u, 0), 1, 178, q(555 + 90 * u, 0)], tL: [q(400 + 60 * u, 0), q(560 + 120 * u, 0), 1, 160, q(620 + 60 * u, 0)] };
    const poseM = { expr: 'ramah', facing: 0.55, look: 0.85, nd: 4, headTilt: -2, tR: [680, 560, 1, 168, 625], tL: [396, 712, 0, 98, 640] };
    const poseI = poseIbuSendok(s, 0.3); poseI.facing = 0.5; poseI.look = 0.8; poseI.expr = 'tenang';
    return { cam: K(s, [[B['14A'], cam([-0.45, 1.95, 1.6], [0.4, 1.42, -9.5], 46, 1.5)], [B['15A'], cam([0.35, 1.92, 0.2], [0.7, 1.5, -10.5], 46, -0.5), 'lin']]),
      foc: [0.1, 1.25, -6.5], ap: 0.0006, sh: [0, 0, -7.5], light: SORE2,
      world: { p: { bannerTurun: { p: [0, 0, 0], s: q(u, 3) } }, t: s },
      act: [rig(s, IBU, poseI, [-0.78, 0, -6.58], 1.1), rig(s, MAMAD, bicara(poseM, 'MAMAD', s, 'ramah'), [-0.28, 0, -5.45], 0.92),
        rig(s, RUDI, poseR, [1.12, 0, -9.55], 1.12), ...pelanggan(s).slice(3), ...daunJatuh(s),
        ...kartu('BANNER TURUN', s, T['14'] + 0.6, [0.45, 2.95, -6.6], 0.54, 115)] }; },
  // 15A HP Rudi berdering: getar di saku -> dikeluarkan -> lihat layar PAK BRAM -> diangkat ke telinga
  '15A': (f, l, s) => { const getar = sin(s * 34) * 7;
    const poseR = pz(s, [[B['15A'], { expr: 'ramah', facing: -0.35, look: -0.55, nd: 8, headTilt: 5, tR: [620, 700, 1, 150, 660], tL: [400, 700, 1, 145, 655] }],
      [B['15A'] + 0.55, { expr: 'oh', facing: -0.3, look: -0.5, nd: 13, headTilt: 8, tR: [q(648 + getar, 0), 712, 1, 148, 668], hr: 'hpBram', tL: [400, 700, 1, 145, 655] }, 0.35],
      [T['15'] + 1.15, { expr: 'oh', facing: -0.25, look: -0.4, nd: 16, headTilt: 10, tR: [q(668 + getar * 0.6, 0), 592, 1, 168, 632], hr: 'hpBram', tL: [392, 698, 1, 146, 652] }, 0.55],
      [B['16A'] - 0.42, { expr: 'bingung', facing: -0.45, look: -0.7, nd: 12, headTilt: 9, tR: [748, 402, 1, 176, 520], hr: 'hpBram', tL: [392, 698, 1, 146, 652] }, 0.5]]);
    const poseM = pz(s, [[B['15A'], { expr: 'ramah', facing: 0.5, look: 0.8, nd: 5, tR: [680, 560, 1, 168, 625], tL: [396, 712, 0, 98, 640] }],
      [T['15'] + 1.5, { expr: 'oh', facing: 0.55, look: 0.85, nd: 3, headTilt: -4, tR: [700, 520, 1, 172, 610], tL: [396, 712, 0, 98, 640] }, 0.5]]);
    const poseI = poseIbuSendok(s, 0.6); poseI.facing = 0.55; poseI.look = 0.85; poseI.expr = 'curiga';
    return { cam: K(s, [[B['15A'], cam([-0.7, 1.95, 1.2], [0.3, 1.32, -8.0], 46, 1)], [B['16A'], cam([0.05, 1.88, -0.6], [0.55, 1.3, -8.0], 45, -0.5), 'lin']]),
      foc: [0.35, 1.25, -7.8], ap: 0.0006, sh: [0.3, 0, -8.2], light: SORE2,
      world: { p: { bannerTurun: { p: [0, 0, 0], s: 1 } }, t: s },
      act: [rig(s, IBU, poseI, [-0.78, 0, -6.58], 1.1), rig(s, MAMAD, bicara(poseM, 'MAMAD', s, 'oh'), [-0.18, 0, -5.55], 0.92),
        rig(s, RUDI, poseR, [0.78, 0, -7.75], 1.12), ...pelanggan(s), ...daunJatuh(s)] }; },
  // 16A Pak Bram di telepon: HP di telinga Rudi, Rudi mengangguk gemetar
  '16A': (f, l, s) => { const gem = sin(s * 22) * 4;
    const poseR = pz(s, [[B['16A'], { expr: 'bingung', facing: -0.45, look: -0.7, nd: 12, headTilt: 9, tR: [748, 402, 1, 176, 520], hr: 'hpBram', tL: [392, 698, 1, 146, 652] }],
      [T['16'] + 1.7, { expr: 'bingung', facing: -0.5, look: -0.8, nd: 16, headTilt: 11, tR: [q(748 + gem, 0), 412, 1, 176, 528], hr: 'hpBram', tL: [q(392 - gem, 0), 698, 1, 146, 652] }, 0.6]]);
    const poseM = { expr: 'oh', facing: 0.55, look: 0.85, nd: 4, headTilt: -3, tR: [640, 660, 1, 155, 645], tL: [396, 712, 0, 98, 640] };
    const poseI = poseIbuSendok(s, 0.9); poseI.facing = 0.55; poseI.look = 0.85; poseI.expr = 'stern'; poseI.nd = 9;
    return { cam: K(s, [[B['16A'], cam([1.65, 1.95, -0.2], [0.25, 1.32, -8.0], 46, -1)], [B['17A'], cam([1.35, 1.9, -1.0], [0.3, 1.3, -8.0], 45, 0.5), 'lin']]),
      foc: [0.2, 1.25, -7.6], ap: 0.0006, sh: [0.2, 0, -8.0], light: SORE2,
      world: { p: { bannerTurun: { p: [0, 0, 0], s: 1 } }, t: s },
      act: [rig(s, IBU, poseI, [-0.78, 0, -6.58], 1.1), rig(s, MAMAD, poseM, [-0.18, 0, -5.55], 0.92),
        rig(s, RUDI, poseR, [0.78, 0, -7.75], 1.12), ...pelanggan(s), ...daunJatuh(s),
        ...kartu('UTANG RUDI', s, T['16'] + 1.8, [0.2, 2.85, -6.6], 0.64, 150)] }; },
  // 17A cliffhanger: utang apa, besok lomba kuliner kota — kertas lomba ditunjukkan, Ibu diam
  '17A': (f, l, s) => { const poseM = pz(s, [[B['17A'], { expr: 'oh', facing: 0.5, look: 0.8, nd: 5, headTilt: -3, tR: [680, 560, 1, 168, 625], hr: 'kertasLomba', tL: [396, 712, 0, 98, 640] }],
      [B['18A'] - 0.3, { expr: 'curiga', facing: -0.45, look: -0.7, nd: 9, headTilt: 5, tR: [665, 585, 1, 168, 635], hr: 'kertasLomba', tL: [396, 712, 0, 98, 640] }, 0.8]]);
    const poseI = poseIbuSendok(s, 0.95); poseI.facing = 0.5; poseI.look = 0.8; poseI.expr = 'stern'; poseI.nd = 11;
    const poseR = pz(s, [[B['17A'], { expr: 'bingung', facing: -0.45, look: -0.7, nd: 13, headTilt: 9, tR: [748, 402, 1, 176, 520], hr: 'hpBram', tL: [392, 698, 1, 146, 652] }], [B['18A'] - 0.4, { expr: 'bingung', facing: -0.5, look: -0.8, nd: 15, headTilt: 9, tR: [665, 595, 1, 166, 638], hr: 'hpBram', tL: [400, 700, 1, 145, 655] }, 0.8]]);
    return { cam: K(s, [[B['17A'], cam([-0.55, 1.88, 0.6], [0.05, 1.32, -7.6], 46, 1.5)], [B['18A'], cam([-0.55, 1.86, -0.2], [0.0, 1.3, -7.5], 45, -0.5), 'lin']]),
      foc: [0.05, 1.25, -6.8], ap: 0.0007, sh: [0, 0, -7.5], light: SORE2, hand: 0.5,
      world: { p: { bannerTurun: { p: [0, 0, 0], s: 1 } }, t: s },
      act: [rig(s, IBU, poseI, [-0.78, 0, -6.58], 1.1), rig(s, MAMAD, bicara(poseM, 'MAMAD', s, 'oh'), [0.15, 0, -5.6]),
        rig(s, RUDI, poseR, [0.78, 0, -7.75], 1.12), rig(s, PAKTUA, { ...PAK_DIAM, facing: -0.7, look: -1.05 }, [1.62, 0, -10.72], 0.98),
        ...pelanggan(s), ...daunJatuh(s)] }; },
  // 18A CTA follow + BERSAMBUNG PART 4 di scene hidup wide
  '18A': (f, l, s) => { const poseM = pz(s, [[B['18A'], { expr: 'oh', facing: 0.15, look: 0.3, headTilt: -2, tR: [665, 585, 1, 168, 635], hr: 'kertasLomba', tL: [396, 712, 0, 98, 640] }],
      [T['18'] + 0.5, { expr: 'ramah', facing: -0.05, look: -0.1, headTilt: 2, tR: [700, 520, 1, 175, 610], tL: [396, 712, 0, 98, 640] }, 0.6],
      [TOTAL_S - 2.2, { expr: 'santai', facing: -0.25, look: -0.45, nd: 8, headTilt: 5, tR: [604, 712, 0, 98, 640], tL: [396, 712, 0, 98, 640] }, 0.9]]);
    const u = pop(s, TOTAL_S - 2.1, 0.5, 1.5);
    return { cam: K(s, [[B['18A'], cam([-0.35, 1.9, 2.2], [0, 1.32, -8], 46, 1.5)], [TOTAL_S, cam([-0.5, 1.84, 1.4], [-0.1, 1.3, -8], 46, -0.5), 'lin']]),
      foc: [0.1, 1.25, -6.5], ap: 0.0006, sh: [0, 0, -7.5], light: SORE2,
      world: { p: { bannerTurun: { p: [0, 0, 0], s: 1 } }, t: s },
      act: [rig(s, IBU, poseIbuSendok(s, 0.3), [-0.78, 0, -6.58], 1.1),
        rig(s, MAMAD, bicara(poseM, 'MAMAD', s, 'ramah'), [0.3, 0, -5.4]),
        rig(s, RUDI, { expr: 'bingung', facing: -0.45, look: -0.7, nd: 13, headTilt: 8, tR: [660, 600, 1, 165, 640], hr: 'hpBram', tL: [380, 700, 1, 145, 650] }, [0.95, 0, -8.6], 1.05),
        rig(s, PAKTUA, { ...PAK_DIAM, facing: -0.7, look: -1.05 }, [1.62, 0, -10.72], 0.98),
        ...pelanggan(s), ...daunJatuh(s),
        ...(u > 0.02 ? [X('fxBersambung', { t2: 'PART 4 SEGERA' }, [0.3, 2.5, -5.2], 0.55 * Math.min(u, 1.1), { order: 7 })] : [])] }; },
};
const LAIN = {
  THUMB: () => ({ cam: cam([-0.15, 1.85, 2.6], [-0.1, 1.32, -8.5], 46, -1), foc: [0.1, 1.2, -6], ap: 0.0007, hand: 0, sh: [0, 0, -7.5], light: ISTIMEWA, world: dunia(2),
    act: [rig(2, IBU, { expr: 'stern', facing: 0.55, look: 0.85, nd: 6, blink: 0, tR: [670, 575, 1, 170, 630], hr: 'halamanCap', tL: [405, 660, 1, 180, 690] }, [-0.78, 0, -6.58], 1.1),
      rig(2, MAMAD, { ...TUNJUK, blink: 0, open: 0.55, hl: 'ponsel', tL: [360, 640, 1, 155, 645] }, [0.42, 0, -5.2]),
      rig(2, RUDI, { expr: 'bingung', facing: -0.5, look: -0.8, nd: 13, headTilt: 8, blink: 0, tR: [660, 600, 1, 165, 640], hr: 'hpBram', tL: [400, 700, 1, 145, 655] }, [0.95, 0, -8.6], 1.05), ...pelanggan(2, 1)] }),
  MAMAD: potret({ ...MAMAD, expr: 'ramah' }, [0.1, 0, -4.2]), MAMAD_MARAH: potret({ ...MAMAD, expr: 'marah', R: 'point' }, [0.1, 0, -4.2]),
  IBU: potret({ ...IBU, expr: 'tenang' }, [0.1, 0, -4.2]), RUDI: potret({ ...RUDI, expr: 'ramah' }, [0.1, 0, -4.2]),
  PAKTUA: potret({ ...PAKTUA, expr: 'santai', hr: 'tongkat' }, [0.1, 0, -4.2]),
};
export const { SHOTS, shotAt, camAt, dofAt, lightFor, actorsAt, worldAt } = film({ TOTAL, ST, TR, N, cahaya: CAHAYA, lain: LAIN });
