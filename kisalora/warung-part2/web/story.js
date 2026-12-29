// story.js: Warung Sebelah PART 2 (kisalora 2.5D). 18 shot, VO ElevenLabs.
// Kamera lebih jauh dari Part 1 (permintaan Achmad): karakter 1/3–<1/2 frame,
// lingkungan terbaca, tidak ada kepotong tiang/tepi.
import { clamp, lerp, sin, q, E, pop, dip, cam, K, m, daun, potret, film, rig, pz, X } from './director.js';
import { PAGI, SIANG, SORE } from './lighting.js';
import { STARTS, TOTAL_S, AMP } from './vo-data.js';

export const TOTAL = Math.round(TOTAL_S * 30);
const T = STARTS;
const B = {}; for (let i = 1; i <= 18; i++) B[i + 'A'] = i === 1 ? 0 : T[String(i).padStart(2, '0')] - 0.32;
const ST = Object.entries(B).map(([id, s]) => [id, Math.round(s * 30)]);
const TR = { '2A': ['Z'], '3A': ['Z'], '4A': ['W', -1, 0], '5A': ['Z'], '6A': ['W', 1, 0], '7A': ['Z'], '8A': ['W', -1, 0], '9A': ['Z'], '10A': ['Z'], '11A': ['Z'], '12A': ['Z'], '13A': ['Z'], '14A': ['Z'], '15A': ['W', 1, 0], '16A': ['Z'], '17A': ['Z'], '18A': ['Z'] };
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
  // 1A HOOK viral: wide dua warung, Mamad pegang ponsel menunjuk seberang, Ibu tenang
  '1A': (f, l, s) => { const pose = pz(s, [
      [0, { ...DIAM_M, expr: 'oh', facing: 0.35, look: 0.6, hr: 'ponsel', tR: [660, 600, 1, 160, 650] }],
      [T['01'] + 1.9, { ...TUNJUK, hr: 'ponsel', tL: [360, 640, 1, 155, 645], hl: 'ponsel' }, 0.45],
      [B['2A'] - 0.25, { expr: 'stern', facing: 0.45, look: 0.75, nd: 4, tR: [700, 520, 1, 172, 610], tL: [360, 640, 1, 155, 645], hl: 'ponsel' }, 0.6]]);
    return { cam: K(s, [[0, cam([-0.15, 1.85, 3.6], [-0.1, 1.3, -8.5], 46, 1.5)], [B['2A'], cam([-0.3, 1.78, 2.7], [-0.12, 1.28, -8.5], 45, -0.5), 'lin']]),
      foc: [0.1, 1.2, -6], ap: 0.0006, sh: [0, 0, -7.5], light: ISTIMEWA, world: dunia(s),
      act: [rig(s, IBU, poseIbuSendok(s), [-0.78, 0, -6.58], 1.1), rig(s, MAMAD, bicara(pose, 'MAMAD', s, 'marah'), [0.42, 0, -5.2]),
        rig(s, RUDI, RUDI_DIAM, [1.36, 0, -12.72], 1.05), ...pelanggan(s, 1), ...daunJatuh(s),
] }; },
  // 2A Rudi membuat video viral: merekam diri dengan ponsel, pelanggan menonton/menyebarkan
  '2A': (f, l, s) => { const pose = { expr: 'curiga', facing: 0.55, look: 0.85, nd: 5, headTilt: -3, tR: [604, 712, 0, 98, 640], tL: [370, 660, 1, 150, 645], hl: 'ponsel' };
    const poseR = pz(s, [[B['2A'], { expr: 'ramah', facing: -0.25, look: -0.4, headTilt: -3, tR: [735, 405, 1, 180, 545], hr: 'ponsel', tL: [380, 700, 1, 145, 650] }],
      [B['3A'] - 0.3, { expr: 'ramah', facing: -0.2, look: -0.3, tR: [700, 500, 1, 175, 600], hr: 'ponsel', tL: [380, 700, 1, 145, 650] }, 0.7]]);
    return { cam: K(s, [[B['2A'], cam([0.15, 1.95, -3.2], [1.05, 1.32, -11.2], 46, -1)], [B['3A'], cam([0.25, 1.9, -4.1], [1.1, 1.32, -11.4], 45, 0.5), 'lin']]),
      foc: [1.3, 1.3, -12], ap: 0.0006, sh: [0.8, 0, -10.5], light: CAHAYA, world: dunia(s),
      act: [rig(s, RUDI, poseR, [1.25, 0, -11.35], 1.05),
        ...pelanggan(s, 1).filter((_, i) => i === 4), ...daunJatuh(s),
        ...kartu('VIRAL', s, T['02'] + 2.2, [0.75, 2.72, -9.2], 0.72, 190)] }; },
  // 3A Rudi bicara ke pelanggan (video viralnya), wide warung rival
  '3A': (f, l, s) => { const w = sin(s * 4.6);
    const poseR = pz(s, [[B['3A'], { expr: 'ramah', facing: -0.2, look: -0.3, tR: [700, 500, 1, 175, 600], tL: [380, 700, 1, 145, 650] }],
      [T['03'] + 2.0, { expr: 'stern', facing: 0.15, look: 0.3, nf: 3, tR: [745, 440, 1, 178, 560], tL: [380, 700, 1, 145, 650] }, 0.5],
      [B['4A'] - 0.25, { expr: 'ramah', facing: -0.15, look: -0.3, nd: 6, tR: [650, 640, 1, 165, 690], tL: [380, 700, 1, 145, 650] }, 0.6]]);
    poseR.tR = [q(poseR.tR[0] + 18 * w, 0), poseR.tR[1], 1, poseR.tR[3], poseR.tR[4]];
    return { cam: K(s, [[B['3A'], cam([0.35, 2.0, -4.8], [1.35, 1.35, -12.3], 46, 1)], [B['4A'], cam([0.45, 1.96, -5.6], [1.36, 1.34, -12.3], 45, -0.5), 'lin']]),
      foc: [1.36, 1.35, -12.4], ap: 0.0007, sh: [1, 0, -11], light: CAHAYA, world: dunia(s),
      act: [rig(s, RUDI, bicara({ ...poseR, hr: 'ponsel' }, 'RUDI', s, 'ramah'), [1.25, 0, -11.35], 1.05), ...pelanggan(s, 1).filter((_, i) => i === 4), ...daunJatuh(s)] }; },
  // 4A komentar menyerang Ibu: Mamad marah, Ibu tetap menyendok di latar
  '4A': (f, l, s) => { const pose = pz(s, [[B['4A'], { ...TUNJUK, hl: 'ponsel', tL: [360, 640, 1, 155, 645] }],
      [B['5A'] - 0.3, { expr: 'bingung', facing: -0.35, look: -0.65, nd: 8, headTilt: 6, tR: [640, 640, 1, 150, 640], tL: [370, 660, 1, 150, 645], hl: 'ponsel' }, 0.7]]);
    return { cam: K(s, [[B['4A'], cam([1.7, 1.95, 0.9], [-0.2, 1.3, -7.2], 46, -1)], [B['5A'], cam([1.55, 1.9, 0.0], [-0.25, 1.28, -7.3], 45, 0.5), 'lin']]),
      foc: [0, 1.25, -6.5], ap: 0.0006, sh: [0, 0, -7.5], light: CAHAYA, world: dunia(s),
      act: [rig(s, IBU, poseIbuSendok(s), [-0.78, 0, -6.58], 1.1), rig(s, MAMAD, bicara(pose, 'MAMAD', s, 'marah'), [0.42, 0, -5.2]),
        ...pelanggan(s, 1), ...daunJatuh(s)] }; },
  // 5A Ibu tenang bicara, wide warung Ibu
  '5A': (f, l, s) => { const poseI = pz(s, [[B['5A'], { expr: 'tenang', facing: 0.5, look: 0.8, nd: 5, headTilt: -3, tR: [668, 560, 1, 172, 640], tL: [405, 640, 1, 188, 700], hl: 'sendokSayur' }],
      [B['6A'] - 0.3, { expr: 'santai', facing: 0.3, look: 0.5, nd: 11, headTilt: 3, tR: [640, 668, 1, 170, 700], tL: [405, 640, 1, 188, 700], hl: 'sendokSayur' }, 0.8]]);
    const poseM = { expr: 'bingung', facing: -0.55, look: -0.85, nd: 9, headTilt: 6, tR: [604, 712, 0, 98, 640], tL: [396, 712, 0, 98, 640] };
    return { cam: K(s, [[B['5A'], cam([1.05, 1.92, 0.3], [-0.55, 1.3, -7.3], 46, 1)], [B['6A'], cam([0.9, 1.87, -0.6], [-0.6, 1.28, -7.3], 45, -0.5), 'lin']]),
      foc: [-0.6, 1.25, -6.9], ap: 0.0007, sh: [-0.4, 0, -7.5], light: CAHAYA, world: dunia(s),
      act: [rig(s, IBU, bicara(poseI, 'IBU', s, 'tenang'), [-0.78, 0, -6.58], 1.1), rig(s, MAMAD, poseM, [0.42, 0, -5.2]),
        ...pelanggan(s, 1), ...daunJatuh(s)] }; },
  // 6A Pak Tua DI SAMPING papan menu, menghadap & menatap tulisan menu (bukan membelakangi)
  '6A': (f, l, s) => { const poseP = pz(s, [[B['6A'], { expr: 'curiga', facing: 0.95, look: 1.35, nd: -2, headTilt: -6, tR: [735, 470, 1, 175, 575], tL: [396, 712, 0, 98, 640], hr: 'tongkat' }],
      [B['7A'] - 0.3, { expr: 'curiga', facing: 0.9, look: 1.25, nd: 0, headTilt: -4, tR: [720, 500, 1, 172, 600], tL: [396, 712, 0, 98, 640], hr: 'tongkat' }, 0.7]]);
    const poseM = { expr: 'curiga', facing: 0.6, look: 0.9, nd: 6, headTilt: 4, tR: [604, 712, 0, 98, 640], tL: [396, 712, 0, 98, 640] };
    return { cam: K(s, [[B['6A'], cam([0.1, 1.98, -5.0], [1.95, 1.35, -10.9], 46, 1)], [B['7A'], cam([0.18, 1.94, -5.8], [1.98, 1.35, -10.9], 45, -0.5), 'lin']]),
      foc: [2.1, 1.35, -10.9], ap: 0.0007, sh: [1.2, 0, -10.5], light: CAHAYA, world: dunia(s),
      act: [rig(s, MAMAD, bicara(poseM, 'MAMAD', s), [0.78, 0, -9.7], 0.8),
        rig(s, PAKTUA, poseP, [1.62, 0, -10.72], 0.98), rig(s, RUDI, RUDI_DIAM, [1.36, 0, -12.72], 1.05),
        ...daunJatuh(s)] }; },
  // 7A Pak Tua: itu tulisan Bapakmu
  '7A': (f, l, s) => { const poseP = pz(s, [[B['7A'], { expr: 'curiga', facing: 0.9, look: 1.25, nd: 0, headTilt: -4, tR: [720, 500, 1, 172, 600], tL: [396, 712, 0, 98, 640], hr: 'tongkat' }],
      [B['7A'] + 0.65, { expr: 'stern', facing: -0.35, look: -0.6, nd: 6, headTilt: 3, tR: [612, 700, 1, 130, 655], tL: [360, 620, 1, 155, 630], hr: 'tongkat' }, 0.65],
      [B['8A'] - 0.3, { expr: 'santai', facing: -0.45, look: -0.75, nd: 12, headTilt: 6, tR: [612, 700, 1, 130, 655], tL: [396, 712, 0, 98, 640], hr: 'tongkat' }, 0.8]]);
    const poseM = pz(s, [[B['7A'], { expr: 'curiga', facing: 0.6, look: 0.9, nd: 6, headTilt: 4, tR: [604, 712, 0, 98, 640], tL: [396, 712, 0, 98, 640] }],
      [T['07'] + 1.2, { expr: 'oh', facing: 0.55, look: 0.85, headTilt: -4, tR: [640, 640, 1, 150, 635], tL: [396, 712, 0, 98, 640] }, 0.5]]);
    return { cam: K(s, [[B['7A'], cam([0.18, 1.94, -5.8], [1.98, 1.35, -10.9], 45, -1)], [B['8A'], cam([0.26, 1.91, -6.5], [2.0, 1.35, -10.9], 45, 0.5), 'lin']]),
      foc: [1.9, 1.35, -10.7], ap: 0.0008, sh: [1.4, 0, -10.5], light: CAHAYA, world: dunia(s),
      act: [rig(s, PAKTUA, bicara(poseP, 'PAK TUA', s, 'stern'), [1.62, 0, -10.72], 0.98),
        rig(s, MAMAD, poseM, [0.78, 0, -9.7], 0.8), ...daunJatuh(s),
        ...kartu('TULISAN BAPAK', s, T['07'] + 1.0, [1.15, 2.35, -9.4], 0.34, 104)] }; },
  // 8A salinannya cuma satu: Mamad menatap buku biru di meja Ibu
  '8A': (f, l, s) => { const poseM = { expr: 'oh', facing: -0.5, look: -0.8, nd: 14, headTilt: 8, tR: [640, 660, 1, 150, 640], tL: [396, 712, 0, 98, 640] };
    return { cam: K(s, [[B['8A'], cam([1.85, 1.95, 0.1], [-0.45, 1.25, -7.2], 46, -1)], [B['9A'], cam([1.7, 1.9, -0.8], [-0.5, 1.22, -7.2], 45, 0.5), 'lin']]),
      foc: [-0.4, 1.15, -6.7], ap: 0.0007, sh: [-0.4, 0, -7.5], light: CAHAYA, world: dunia(s),
      act: [rig(s, IBU, poseIbuSendok(s, 0.4), [-0.78, 0, -6.58], 1.1), rig(s, MAMAD, bicara(poseM, 'MAMAD', s), [0.42, 0, -5.2]),
        ...pelanggan(s), ...daunJatuh(s)] }; },
  // 9A Ibu: di buku biru ini, tidak pernah dipinjamkan
  '9A': (f, l, s) => { const poseI = pz(s, [[B['9A'], { expr: 'tenang', facing: 0.55, look: 0.85, nd: 8, headTilt: 2, tR: [640, 668, 1, 170, 700], tL: [405, 640, 1, 188, 700], hl: 'sendokSayur' }],
      [T['09'] + 2.0, { expr: 'stern', facing: 0.6, look: 0.9, nd: 2, headTilt: -3, nf: 3, tR: [640, 668, 1, 170, 700], tL: [405, 640, 1, 188, 700], hl: 'sendokSayur' }, 0.6],
      [B['10A'] - 0.3, { expr: 'santai', facing: 0.4, look: 0.6, nd: 11, headTilt: 4, tR: [640, 668, 1, 170, 700], tL: [405, 640, 1, 188, 700], hl: 'sendokSayur' }, 0.8]]);
    const poseM = { expr: 'curiga', facing: -0.6, look: -0.9, nd: 12, headTilt: 7, tR: [610, 690, 1, 140, 655], tL: [396, 712, 0, 98, 640] };
    return { cam: K(s, [[B['9A'], cam([1.25, 1.94, -0.1], [-0.55, 1.28, -7.2], 46, 1)], [B['10A'], cam([1.1, 1.89, -1.0], [-0.6, 1.26, -7.2], 45, -0.5), 'lin']]),
      foc: [-0.55, 1.2, -6.9], ap: 0.0008, sh: [-0.4, 0, -7.5], light: ISTIMEWA, world: dunia(s),
      act: [rig(s, IBU, bicara(poseI, 'IBU', s, 'tenang'), [-0.78, 0, -6.58], 1.1), rig(s, MAMAD, poseM, [0.42, 0, -5.2]),
        ...pelanggan(s), ...daunJatuh(s),
        ...kartu('BUKU BIRU', s, T['09'] + 0.6, [0.05, 2.62, -6.2], 0.68)] }; },
  // 10A artinya seseorang membuka buku itu: Mamad menunjuk buku, lalu seberang
  '10A': (f, l, s) => { const poseM = pz(s, [[B['10A'], { expr: 'oh', facing: -0.55, look: -0.85, nd: 12, headTilt: 7, tR: [700, 560, 1, 170, 620], tL: [396, 712, 0, 98, 640] }],
      [T['10'] + 1.8, { ...TUNJUK }, 0.55],
      [B['11A'] - 0.3, { expr: 'stern', facing: 0.5, look: 0.8, nd: 5, tR: [720, 480, 1, 175, 580], tL: [396, 712, 0, 98, 640] }, 0.6]]);
    return { cam: K(s, [[B['10A'], cam([-1.35, 1.96, 1.1], [0.05, 1.3, -7.6], 46, 1)], [B['11A'], cam([-1.2, 1.91, 0.2], [0.15, 1.3, -8], 45, -0.5), 'lin']]),
      foc: [0.1, 1.25, -7], ap: 0.0006, sh: [0, 0, -7.5], light: CAHAYA, world: dunia(s),
      act: [rig(s, IBU, poseIbuSendok(s, 0.5), [-0.78, 0, -6.58], 1.1), rig(s, MAMAD, bicara(poseM, 'MAMAD', s, 'stern'), [0.42, 0, -5.2]),
        rig(s, RUDI, RUDI_DIAM, [1.36, 0, -12.72], 1.05), ...pelanggan(s), ...daunJatuh(s)] }; },
  // 11A Mamad mencari bon di laci kasir
  '11A': (f, l, s) => { const w = sin(s * 6.0);
    const poseM = { expr: 'fokus', facing: -0.45, look: -0.7, nd: 18, headTilt: 10,
      tR: [q(660 + 34 * w, 0), 660, 1, 165, 690], tL: [q(380 - 26 * w, 0), 680, 1, 150, 660] };
    return { cam: K(s, [[B['11A'], cam([2.0, 1.98, -0.7], [-0.5, 1.2, -7.2], 46, -1)], [B['12A'], cam([1.85, 1.93, -1.6], [-0.55, 1.18, -7.2], 45, 0.5), 'lin']]),
      foc: [-0.5, 1.1, -6.8], ap: 0.0007, sh: [-0.4, 0, -7.5], light: SIANG2, world: dunia(s),
      act: [rig(s, IBU, poseIbuSendok(s, 0.6), [-0.78, 0, -6.58], 1.1), rig(s, MAMAD, bicara(poseM, 'MAMAD', s), [0.15, 0, -5.6]),
        ...pelanggan(s), ...daunJatuh(s)] }; },
  // 12A nama di bon: Rudi
  '12A': (f, l, s) => { const poseM = pz(s, [[B['12A'], { expr: 'fokus', facing: -0.2, look: -0.35, nd: 16, headTilt: 9, tR: [650, 620, 1, 165, 660], hr: 'bon', tL: [396, 712, 0, 98, 640] }],
      [T['12'] + 2.5, { expr: 'oh', facing: 0.3, look: 0.55, nd: 2, headTilt: -5, tR: [680, 540, 1, 172, 620], hr: 'bon', tL: [396, 712, 0, 98, 640] }, 0.45],
      [B['13A'] - 0.3, { expr: 'stern', facing: 0.55, look: 0.85, nd: 4, tR: [700, 500, 1, 175, 600], hr: 'bon', tL: [396, 712, 0, 98, 640] }, 0.6]]);
    return { cam: K(s, [[B['12A'], cam([-1.45, 1.96, 0.5], [-0.05, 1.28, -7.0], 46, 1)], [B['13A'], cam([-1.3, 1.91, -0.4], [0.05, 1.28, -7.3], 45, -0.5), 'lin']]),
      foc: [0.05, 1.25, -6.2], ap: 0.0008, sh: [-0.2, 0, -7.5], light: SIANG2, world: dunia(s),
      act: [rig(s, IBU, poseIbuSendok(s, 0.6), [-0.78, 0, -6.58], 1.1), rig(s, MAMAD, bicara(poseM, 'MAMAD', s, 'oh'), [0.15, 0, -5.6]),
        ...pelanggan(s), ...daunJatuh(s),
        ...kartu('BON BELANJA', s, T['12'] + 2.6, [0.0, 2.62, -6.2], 0.66, 150)] }; },
  // 13A isi bon: buku tulis biru + spidol hitam
  '13A': (f, l, s) => { const poseM = pz(s, [[B['13A'], { expr: 'stern', facing: 0.2, look: 0.4, nd: 12, headTilt: 7, tR: [660, 580, 1, 168, 640], hr: 'bon', tL: [380, 690, 1, 150, 650] }],
      [B['14A'] - 0.3, { expr: 'marah', facing: 0.55, look: 0.85, nf: 5, bb: 5, tR: [720, 470, 1, 176, 575], hr: 'bon', tL: [380, 690, 1, 150, 650] }, 0.6]]);
    return { cam: K(s, [[B['13A'], cam([1.8, 1.97, 0.3], [-0.25, 1.3, -7.3], 46, -1)], [B['14A'], cam([1.65, 1.92, -0.6], [-0.3, 1.28, -7.3], 45, 0.5), 'lin']]),
      foc: [-0.2, 1.25, -6.8], ap: 0.0007, sh: [-0.3, 0, -7.5], light: CAHAYA, world: dunia(s),
      act: [rig(s, IBU, poseIbuSendok(s, 0.5), [-0.78, 0, -6.58], 1.1), rig(s, MAMAD, bicara(poseM, 'MAMAD', s, 'stern'), [0.15, 0, -5.6]),
        rig(s, RUDI, RUDI_DIAM, [1.36, 0, -12.72], 1.05), ...pelanggan(s), ...daunJatuh(s)] }; },
  // 14A Ibu: jangan menuduh dulu
  '14A': (f, l, s) => { const poseI = pz(s, [[B['14A'], { expr: 'tenang', facing: 0.55, look: 0.85, nd: 5, headTilt: -3, tR: [668, 560, 1, 172, 640], tL: [405, 640, 1, 188, 700], hl: 'sendokSayur' }],
      [B['15A'] - 0.3, { expr: 'santai', facing: 0.35, look: 0.55, nd: 11, headTilt: 3, tR: [640, 668, 1, 170, 700], tL: [405, 640, 1, 188, 700], hl: 'sendokSayur' }, 0.8]]);
    const poseM = pz(s, [[B['14A'], { expr: 'marah', facing: -0.5, look: -0.8, nf: 4, tR: [700, 520, 1, 172, 610], hr: 'bon', tL: [396, 712, 0, 98, 640] }],
      [T['14'] + 1.6, { expr: 'bingung', facing: -0.6, look: -0.9, nd: 9, headTilt: 6, tR: [640, 660, 1, 155, 650], hr: 'bon', tL: [396, 712, 0, 98, 640] }, 0.8]]);
    return { cam: K(s, [[B['14A'], cam([1.2, 1.95, 0.2], [-0.55, 1.3, -7.2], 46, 1)], [B['15A'], cam([1.05, 1.9, -0.7], [-0.6, 1.28, -7.2], 45, -0.5), 'lin']]),
      foc: [-0.55, 1.25, -6.9], ap: 0.0007, sh: [-0.4, 0, -7.5], light: SIANG2, world: dunia(s),
      act: [rig(s, IBU, bicara(poseI, 'IBU', s, 'tenang'), [-0.78, 0, -6.58], 1.1), rig(s, MAMAD, poseM, [0.15, 0, -5.6]),
        ...pelanggan(s), ...daunJatuh(s)] }; },
  // 15A sore: Rudi datang sendiri, tangan gemetar
  '15A': (f, l, s) => { const u = E(s, B['15A'] + 0.3, B['16A'] - 0.3);
    const px = lerp(1.1, 0.55, u), pz_ = lerp(-11.2, -7.6, u);
    const gem = sin(s * 22) * 7;
    const poseR = { expr: 'bingung', facing: q(lerp(-0.3, -0.55, u)), look: q(lerp(-0.5, -0.85, u)), nd: q(lerp(8, 16, u)), headTilt: 8,
      jln: q(u * 10, 3), ljk: u < 0.94 ? 0.8 : 0.15, lat: -0.4,
      tR: [q(620 + gem, 0), 690, 1, 150, 660], tL: [q(400 - gem, 0), 700, 1, 145, 655] };
    const poseM = { expr: 'oh', facing: 0.55, look: 0.85, nd: 4, headTilt: -3, tR: [640, 660, 1, 155, 645], hr: 'bon', tL: [396, 712, 0, 98, 640] };
    return { cam: K(s, [[B['15A'], cam([-1.7, 2.0, -0.4], [0.4, 1.3, -8.5], 46, 1)], [B['16A'], cam([-1.55, 1.95, -1.3], [0.35, 1.3, -8.2], 45, -0.5), 'lin']]),
      foc: [px, 1.25, pz_], ap: 0.0006, sh: [0.3, 0, -8.5], light: SORE2, world: dunia(s),
      act: [rig(s, IBU, poseIbuSendok(s, 0.4), [-0.78, 0, -6.58], 1.1), rig(s, MAMAD, bicara(poseM, 'MAMAD', s), [0.15, 0, -5.6]),
        rig(s, RUDI, poseR, [q(px), 0, q(pz_)], 1.05), ...pelanggan(s), ...daunJatuh(s),
        ...kartu('SORE ITU', s, B['15A'] + 0.3, [0.0, 2.95, -6.4], 0.82, 190)] }; },
  // 16A Rudi mengaku: tidak pernah membuka buku itu, yang menyuruh saya...
  '16A': (f, l, s) => { const gem = sin(s * 20) * 6;
    const poseR = pz(s, [[B['16A'], { expr: 'bingung', facing: -0.55, look: -0.85, nd: 16, headTilt: 9, tR: [620, 690, 1, 150, 660], tL: [400, 700, 1, 145, 655] }],
      [T['16'] + 2.0, { expr: 'oh', facing: -0.35, look: -0.6, nd: 6, headTilt: -2, tR: [680, 580, 1, 165, 630], tL: [380, 680, 1, 150, 650] }, 0.55],
      [B['17A'] - 0.25, { expr: 'curiga', facing: 0.45, look: 0.75, nd: 4, headTilt: -4, tR: [720, 500, 1, 172, 600], tL: [380, 690, 1, 150, 650] }, 0.5]]);
    poseR.tR = [q(poseR.tR[0] + gem, 0), poseR.tR[1], 1, poseR.tR[3], poseR.tR[4]];
    const poseM = { expr: 'curiga', facing: 0.55, look: 0.85, nd: 6, headTilt: 4, tR: [640, 660, 1, 155, 645], hr: 'bon', tL: [396, 712, 0, 98, 640] };
    const poseI = poseIbuSendok(s, 0.7); poseI.facing = 0.5; poseI.look = 0.8; poseI.nd = 6;
    return { cam: K(s, [[B['16A'], cam([2.3, 2.0, -1.0], [-0.2, 1.3, -7.6], 46, -1)], [B['17A'], cam([2.15, 1.95, -1.9], [-0.25, 1.3, -7.6], 45, 0.5), 'lin']]),
      foc: [0.1, 1.25, -7], ap: 0.0007, sh: [0, 0, -7.5], light: SORE2, world: dunia(s),
      act: [rig(s, IBU, poseI, [-0.78, 0, -6.58], 1.1), rig(s, MAMAD, poseM, [0.15, 0, -5.6]),
        rig(s, RUDI, bicara(poseR, 'RUDI', s, 'bingung'), [0.55, 0, -7.6], 1.05), ...pelanggan(s), ...daunJatuh(s)] }; },
  // 17A cliffhanger: lalu siapa yang membuka buku biru Ibu?
  '17A': (f, l, s) => { const poseM = pz(s, [[B['17A'], { expr: 'oh', facing: 0.35, look: 0.6, nd: 4, headTilt: -4, tR: [680, 560, 1, 168, 625], hr: 'bon', tL: [396, 712, 0, 98, 640] }],
      [B['18A'] - 0.3, { expr: 'stern', facing: 0.1, look: 0.2, nd: 8, headTilt: 5, tR: [640, 660, 1, 155, 645], hr: 'bon', tL: [396, 712, 0, 98, 640] }, 0.8]]);
    const poseI = poseIbuSendok(s, 0.8); poseI.facing = 0.45; poseI.look = 0.75; poseI.nd = 8; poseI.expr = 'curiga';
    const poseR = { expr: 'curiga', facing: 0.5, look: 0.8, nd: 5, headTilt: -4, tR: [720, 500, 1, 172, 600], tL: [380, 690, 1, 150, 650] };
    return { cam: K(s, [[B['17A'], cam([-0.55, 1.88, 0.6], [0.05, 1.32, -7.6], 46, 1.5)], [B['18A'], cam([-0.65, 1.83, -0.2], [0.0, 1.3, -7.6], 45, -0.5), 'lin']]),
      foc: [0.05, 1.25, -6.8], ap: 0.0007, sh: [0, 0, -7.5], light: SORE2, world: dunia(s), hand: 0.5,
      act: [rig(s, IBU, poseI, [-0.78, 0, -6.58], 1.1), rig(s, MAMAD, bicara(poseM, 'MAMAD', s, 'oh'), [0.15, 0, -5.6]),
        rig(s, RUDI, poseR, [0.55, 0, -7.6], 1.05), rig(s, PAKTUA, { ...PAK_DIAM, facing: 0.85, look: 1.2 }, [1.62, 0, -10.72], 0.98),
        ...pelanggan(s), ...daunJatuh(s)] }; },
  // 18A CTA follow + BERSAMBUNG di scene hidup wide
  '18A': (f, l, s) => { const poseM = pz(s, [[B['18A'], { expr: 'oh', facing: 0.15, look: 0.3, headTilt: -2, tR: [660, 580, 1, 165, 630], hr: 'bon', tL: [396, 712, 0, 98, 640] }],
      [T['18'] + 0.5, { expr: 'ramah', facing: -0.05, look: -0.1, headTilt: 2, tR: [700, 520, 1, 175, 610], tL: [396, 712, 0, 98, 640] }, 0.6],
      [TOTAL_S - 2.2, { expr: 'santai', facing: -0.25, look: -0.45, nd: 8, headTilt: 5, tR: [604, 712, 0, 98, 640], tL: [396, 712, 0, 98, 640] }, 0.9]]);
    const u = pop(s, TOTAL_S - 2.1, 0.5, 1.5);
    return { cam: K(s, [[B['18A'], cam([-0.35, 1.9, 2.2], [0, 1.32, -8], 46, 1.5)], [TOTAL_S, cam([-0.5, 1.84, 1.4], [-0.1, 1.3, -8], 46, -0.5), 'lin']]),
      foc: [0.1, 1.25, -6.5], ap: 0.0006, sh: [0, 0, -7.5], light: SORE2, world: dunia(s),
      act: [rig(s, IBU, poseIbuSendok(s, 0.3), [-0.78, 0, -6.58], 1.1),
        rig(s, MAMAD, bicara(poseM, 'MAMAD', s, 'ramah'), [0.3, 0, -5.4]),
        rig(s, RUDI, { expr: 'curiga', facing: -0.4, look: -0.7, nd: 10, tR: [640, 660, 1, 160, 700], tL: [380, 700, 1, 145, 650] }, [0.95, 0, -8.6], 1.05),
        rig(s, PAKTUA, { ...PAK_DIAM, facing: 0.85, look: 1.2 }, [1.62, 0, -10.72], 0.98),
        ...pelanggan(s), ...daunJatuh(s),
        ...(u > 0.02 ? [X('fxBersambung', {}, [0.3, 2.5, -5.2], 0.55 * Math.min(u, 1.1), { order: 7 })] : [])] }; },
};
const LAIN = {
  THUMB: () => ({ cam: cam([-0.15, 1.85, 2.6], [-0.1, 1.32, -8.5], 46, -1), foc: [0.1, 1.2, -6], ap: 0.0007, hand: 0, sh: [0, 0, -7.5], light: ISTIMEWA, world: dunia(2),
    act: [rig(2, IBU, { ...poseIbuSendok(2), blink: 0 }, [-0.78, 0, -6.58], 1.1),
      rig(2, MAMAD, { ...TUNJUK, blink: 0, open: 0.55, hl: 'ponsel', tL: [360, 640, 1, 155, 645] }, [0.42, 0, -5.2]),
      rig(2, RUDI, { ...RUDI_DIAM, blink: 0 }, [1.36, 0, -12.72], 1.05), ...pelanggan(2, 1)] }),
  MAMAD: potret({ ...MAMAD, expr: 'ramah' }, [0.1, 0, -4.2]), MAMAD_MARAH: potret({ ...MAMAD, expr: 'marah', R: 'point' }, [0.1, 0, -4.2]),
  IBU: potret({ ...IBU, expr: 'tenang' }, [0.1, 0, -4.2]), RUDI: potret({ ...RUDI, expr: 'ramah' }, [0.1, 0, -4.2]),
  PAKTUA: potret({ ...PAKTUA, expr: 'santai', hr: 'tongkat' }, [0.1, 0, -4.2]),
};
export const { SHOTS, shotAt, camAt, dofAt, lightFor, actorsAt, worldAt } = film({ TOTAL, ST, TR, N, cahaya: CAHAYA, lain: LAIN });
