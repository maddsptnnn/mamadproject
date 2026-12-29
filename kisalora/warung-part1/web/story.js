// story.js: Warung Sebelah PART 1 full (kisalora 2.5D). 16 shot, VO ElevenLabs.
import { clamp, lerp, sin, q, E, pop, dip, cam, K, m, daun, potret, film, rig, pz, X } from './director.js';
import { PAGI, SIANG, SORE } from './lighting.js';
import { STARTS, TOTAL_S, AMP } from './vo-data.js';

export const TOTAL = Math.round(TOTAL_S * 30);
const T = STARTS;
const B = {
  '1A': 0, '1B': T['01'] + 3.6, '2A': T['02'] - 0.35, '3A': T['03'] - 0.3, '4A': T['04'] - 0.3,
  '5A': T['05'] - 0.3, '6A': T['06'] - 0.3, '7A': T['07'] - 0.3, '8A': T['08'] - 0.35,
  '9A': T['09'] - 0.3, '10A': T['10'] - 0.3, '11A': T['11'] - 0.35, '12A': T['12a'] - 0.3,
  '13A': T['13a'] - 0.35, '13B': T['13b'] - 0.25, '14A': T['14a'] - 0.3, '14B': T['14b'] - 0.3,
};
const ST = Object.entries(B).map(([id, s]) => [id, Math.round(s * 30)]);
const TR = { '1B': ['Z'], '3A': ['W', 1, 0], '4A': ['Z'], '7A': ['Z'], '9A': ['Z'], '13B': ['Z'], '14A': ['Z'] };
const CAHAYA = { ...PAGI, az: 128, el: 34, ex: 0.93, sat: 1.12, kx: 0.64, bay: 12, top: '#2f8fd8', hor: '#ffdfae', fog: '#f2dfc6', cov: 0.16, awS: '#d8e4ee' };
const SIANG2 = { ...CAHAYA, ...SIANG, az: 128, kx: 0.64, sat: 1.1, top: '#2f8fd8', hor: '#ffe9c4' };
const SORE2 = { ...CAHAYA, ...SORE, az: 132, el: 30, ex: 1.02, kx: 0.88, sat: 1.08 };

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
const TUNJUK = { expr: 'marah', facing: 0.55, look: 0.9, headTilt: -4, nf: 4, ba: -4, bb: 5, tR: [752, 428, 1, 178, 552], tL: [382, 700, 1, 152, 648] };
const DIAM_M = { expr: 'ramah', facing: 0.2, look: 0.3, tR: [604, 712, 0, 98, 640], tL: [396, 712, 0, 98, 640] };

const poseMamadHook = (s) => {
  const p = pz(s, [
    [0, { ...DIAM_M, facing: 0.35, look: 0.55, headTilt: -2 }],
    [T['01'] - 0.25, { expr: 'oh', facing: 0.62, look: 0.95, headTilt: -6, nf: 7, bb: -4, tR: [640, 660, 1, 150, 630], tL: [370, 690, 1, 140, 640] }, 0.35],
    [T['01'] + 0.35, TUNJUK, 0.4],
    [T['01'] + 2.2, { ...TUNJUK, tR: [765, 412, 1, 182, 545] }, 0.35],
    [T['01'] + 3.9, { expr: 'stern', facing: 0.3, look: 0.5, nf: 2, bb: 3, tR: [700, 470, 1, 172, 565] }, 0.7],
    [T['01'] + 5.0, { expr: 'bingung', facing: -0.4, look: -0.7, nd: 10, headTilt: 7, tR: [640, 620, 1, 150, 635], tL: [396, 712, 0, 98, 640] }, 0.9],
  ]);
  p.py = q((p.py || 0) - 10 * dip(s, T['01'] - 0.1, 8));
  return bicara(p, 'MAMAD', s, s < T['01'] + 3.9 ? 'marah' : undefined);
};
const poseIbuSendok = (s, lambat = 0) => {
  const p = pz(s, [
    [0, { expr: 'tenang', facing: -0.28, look: -0.4, nd: 15, headTilt: 3 }],
    [T['01'] + 3.2, { expr: 'tenang', facing: 0.45, look: 0.8, nd: 5, headTilt: -3 }, 0.55],
    [T['01'] + 4.6, { expr: 'santai', facing: 0.25, look: 0.5, nd: 10, headTilt: 2 }, 0.8],
  ]);
  const amp = lambat ? Math.max(0.3, 1 - lambat) : 1, w = s * 3.9;
  p.tL = [q(405 + 16 * amp * sin(w), 0), q(618 + 18 * amp * Math.cos(w), 0), 1, 188, q(692 + 8 * amp * sin(w + 1), 0)];
  p.hl = 'sendokSayur'; p.tR = [640, 668, 1, 170, 700];
  return p;
};
const BG = { px: 520, isi: 0, garis: 0 };
const pelanggan = (s, ramai = 1) => [
  m({ ...PEL1, expr: s < T['01'] + 0.6 ? 'santai' : 'kepo', L: 'down', R: 'hold', hr: 'kopi', facing: q(-0.5 * E(s, T['01'], T['01'] + 0.8)), look: q(-0.8 * E(s, T['01'], T['01'] + 0.8)) }, [1.95, 0, -11.4], 1, BG),
  m({ ...PEL2, expr: 'kepo', L: 'down', R: 'down', facing: 0.4, look: 0.7, headTilt: q(4 * sin(s * 1.4)) }, [2.55, 0, -10.4], 1, BG),
  m({ ...PEL3, back: true, L: 'down', R: 'down' }, [-1.95, 0, -5.25], 0.96, BG),
  ...(ramai ? [m({ ...PEL4, expr: 'kepo', L: 'down', R: 'down', facing: -0.4, look: -0.7, headTilt: q(3 * sin(s * 1.1 + 2)) }, [1.15, 0, -10.15], 1, BG),
               m({ ...PEL5, expr: 'kagum', L: 'down', R: 'point', facing: 0.5, look: 0.8 }, [0.62, 0, -10.7], 0.62, BG)] : []),
];
const daunJatuh = (s) => [0, 1, 2].map((i) => { const u = ((s * 0.16 + i * 0.37) % 1);
  return daun(0, [-1.6 + i * 1.5, 3.1 - u * 2.9, -5.2 - i * 1.6], [0.16, 0, 0], i * 2.4 + s, 0.09, i % 2 ? '#7bab4c' : '#a8c256'); }).flat();
const dunia = (s) => ({ p: {}, t: s });
const kartu = (t, s, t0, pos, skala = 1, z = 168) => {
  const u = pop(s, t0, 0.45, 1.5); if (u <= 0.02) return [];
  return [X('fxKartu', { t, z }, pos, skala * Math.min(u, 1.12), { order: 7 })];
};
const RUDI_DIAM = { expr: 'ramah', facing: -0.3, look: -0.5, tR: [650, 640, 1, 165, 690], tL: [380, 700, 1, 145, 650] };

const N = {
  '1A': (f, l, s) => ({
    cam: K(s, [[0, cam([-0.05, 1.68, 1.75], [-0.12, 1.32, -8.5], 42, 1.5)], [1.1, cam([-0.1, 1.62, 1.25], [-0.14, 1.3, -8.5], 42, 0.5), 'halus'], [B['1B'], cam([-0.18, 1.56, 0.55], [-0.18, 1.27, -8.5], 42, -1), 'lin']]),
    foc: [0.2, 1.15, -5.5], ap: 0.0007, sh: [0, 0, -7.5], light: CAHAYA, world: dunia(s),
    act: [rig(s, IBU, poseIbuSendok(s), [-0.78, 0, -6.82], 1.1), rig(s, MAMAD, poseMamadHook(s), [0.38, 0, -4.9]), ...pelanggan(s), ...daunJatuh(s)],
  }),
  '1B': (f, l, s) => ({
    cam: K(s, [[B['1B'], cam([-0.5, 1.5, -1.7], [-0.8, 1.22, -8], 42, -1.5)], [B['2A'], cam([-0.62, 1.44, -2.3], [-0.85, 1.2, -8], 42, 1), 'lin']]),
    foc: [-0.95, 1.15, -6.8], ap: 0.001, sh: [-0.3, 0, -7.5], light: CAHAYA, world: dunia(s),
    act: [rig(s, IBU, poseIbuSendok(s, 0.4), [-0.78, 0, -6.82], 1.1), rig(s, MAMAD, poseMamadHook(s), [0.38, 0, -4.9]), ...pelanggan(s), ...daunJatuh(s)],
  }),
  '2A': (f, l, s) => { const u = E(s, B['2A'], B['3A'] - 0.4);
    const px = lerp(-0.55, 0.38, u), pz_ = lerp(-1.6, -4.9, u);
    const pose = { expr: u < 0.55 ? 'ramah' : 'oh', facing: q(lerp(-0.2, 0.6, E(s, B['2A'] + 1.6, B['3A']))), look: q(lerp(0.1, 0.95, E(s, B['2A'] + 1.6, B['3A']))), headTilt: q(lerp(2, -5, u)), jln: q(u * 9, 3), ljk: u < 0.92 ? 1 : 0.2, lat: 0.35, tR: [604, 712, 0, 98, 640], tL: [396, 712, 0, 98, 640] };
    return { cam: K(s, [[B['2A'], cam([0.9, 1.7, 2.6], [-0.3, 1.25, -7], 44, 1)], [B['3A'], cam([0.55, 1.6, 0.6], [-0.1, 1.28, -8], 43, -0.5), 'lin']]),
      foc: [px, 1.15, pz_], ap: 0.0008, sh: [0, 0, -7], light: CAHAYA, world: dunia(s),
      act: [rig(s, IBU, poseIbuSendok(s), [-0.78, 0, -6.82], 1.1), rig(s, MAMAD, bicara(pose, 'MAMAD', s), [q(px), 0, q(pz_)]), ...pelanggan(s), ...daunJatuh(s),
        ...kartu('PAGI ITU', s, B['2A'] + 0.25, [-0.1, 2.75, -5.2], 0.85, 190)] }; },
  '3A': (f, l, s) => { const pose = pz(s, [[B['3A'], { expr: 'oh', facing: 0.7, look: 1, headTilt: -6, tR: [640, 660, 1, 150, 630], tL: [370, 690, 1, 140, 640] }],
      [T['03'] + 2.6, TUNJUK, 0.5], [B['4A'] - 0.2, { ...TUNJUK, tR: [760, 418, 1, 180, 548] }, 0.4]]);
    return { cam: K(s, [[B['3A'], cam([-0.3, 1.7, -0.5], [0.3, 1.4, -9], 44, 1.5)], [B['3A'] + 1.6, cam([-0.25, 1.75, -1.8], [0.7, 1.55, -10.5], 43, 0), 'halus'], [B['4A'], cam([-0.2, 1.78, -2.6], [0.9, 1.65, -11.5], 42, -1), 'lin']]),
      foc: [1.3, 1.6, -12], ap: 0.0007, sh: [0.4, 0, -9], light: CAHAYA, world: dunia(s),
      act: [rig(s, IBU, poseIbuSendok(s), [-0.78, 0, -6.82], 1.1), rig(s, MAMAD, bicara(pose, 'MAMAD', s, 'marah'), [0.38, 0, -4.9]),
        rig(s, RUDI, RUDI_DIAM, [1.36, 0, -12.72], 1.05), ...pelanggan(s), ...daunJatuh(s)] }; },
  '4A': (f, l, s) => { const pose = pz(s, [[B['4A'], TUNJUK], [T['04'] + 1.8, { ...TUNJUK, expr: 'stern', tR: [745, 440, 1, 176, 558] }, 0.5],
      [B['5A'] - 0.3, { expr: 'bingung', facing: 0.2, look: 0.4, headTilt: 5, tR: [650, 620, 1, 155, 635], tL: [396, 712, 0, 98, 640] }, 0.7]]);
    return { cam: K(s, [[B['4A'], cam([-0.55, 1.66, -4.6], [0.85, 1.95, -11], 42, 1)], [B['5A'], cam([-0.4, 1.7, -5.4], [0.95, 2.0, -11.3], 42, -0.5), 'lin']]),
      foc: [1.4, 2.5, -11.7], ap: 0.0009, sh: [0.8, 0, -10], light: CAHAYA, world: dunia(s),
      act: [rig(s, MAMAD, bicara(pose, 'MAMAD', s, 'marah'), [0.05, 0, -7.7], 1.0),
        rig(s, RUDI, { ...RUDI_DIAM, facing: -0.5, look: -0.8, headTilt: 3 }, [1.36, 0, -12.72], 1.05),
        ...pelanggan(s), ...kartu('FOTO IBU', s, T['04'] + 2.2, [0.45, 2.72, -8.8], 0.68)] }; },
  '5A': (f, l, s) => { const w = sin(s * 5.2);
    const poseR = pz(s, [[B['5A'], { expr: 'ramah', facing: -0.45, look: -0.7, tR: [700, 500, 1, 175, 600], tL: [380, 700, 1, 145, 650] }],
      [T['05'] + 1.6, { expr: 'santai', facing: 0.35, look: 0.6, headTilt: 4, tR: [655, 625, 1, 168, 688], tL: [405, 660, 1, 160, 695] }, 0.8],
      [B['6A'] - 0.3, { expr: 'ramah', facing: -0.15, look: -0.3, nd: 8, tR: [650, 640, 1, 165, 690], tL: [380, 700, 1, 145, 650] }, 0.7]]);
    if (s < T['05'] + 1.6) poseR.tR = [q(poseR.tR[0] + 26 * w, 0), poseR.tR[1], 1, poseR.tR[3], poseR.tR[4]];
    const poseM = { expr: 'curiga', facing: 0.6, look: 0.9, nd: 3, headTilt: -3, tR: [604, 712, 0, 98, 640], tL: [396, 712, 0, 98, 640] };
    return { cam: K(s, [[B['5A'], cam([0.05, 1.66, -8.0], [1.3, 1.35, -12.3], 43, 1)], [B['6A'], cam([0.2, 1.62, -8.8], [1.32, 1.32, -12.3], 42, -0.5), 'lin']]),
      foc: [1.36, 1.3, -12.4], ap: 0.001, sh: [1, 0, -11], light: CAHAYA, world: dunia(s),
      act: [rig(s, RUDI, poseR, [1.36, 0, -12.72], 1.05), ...pelanggan(s, 0), ...daunJatuh(s)] }; },
  '6A': (f, l, s) => { const look = q(sin(s * 1.9) * 0.95);
    const poseM = { expr: 'curiga', facing: q(look * 0.55), look, headTilt: q(4 * sin(s * 1.9 + 0.6)), tR: [604, 712, 0, 98, 640], tL: [396, 712, 0, 98, 640] };
    return { cam: K(s, [[B['6A'], cam([1.0, 1.72, -1.8], [0.0, 1.3, -9], 45, -1.5)], [B['7A'], cam([0.85, 1.64, -2.9], [-0.05, 1.28, -9], 44, 0.5), 'lin']]),
      foc: [0.4, 1.2, -8], ap: 0.0007, sh: [0.2, 0, -9], light: CAHAYA, world: dunia(s),
      act: [rig(s, IBU, poseIbuSendok(s), [-0.78, 0, -6.82], 1.1), rig(s, MAMAD, bicara(poseM, 'MAMAD', s), [0.38, 0, -4.9]),
        rig(s, RUDI, RUDI_DIAM, [1.36, 0, -12.72], 1.05),
        m({ ...PEL2, expr: 'bingung', L: 'down', R: 'hold', hr: 'kopi', facing: look, look }, [0.95, 0, -8.6], 1, BG),
        m({ ...PEL4, expr: 'bingung', L: 'down', R: 'down', facing: q(-look), look: q(-look), headTilt: q(-4 * sin(s * 1.9)) }, [1.6, 0, -9.3], 1, BG),
        m({ ...PEL1, expr: 'kepo', L: 'down', R: 'down', facing: look, look }, [0.25, 0, -9.6], 1, BG), ...daunJatuh(s)] }; },
  '7A': (f, l, s) => { const u = E(s, B['7A'] + 0.5, B['8A'] - 0.2);
    const px = lerp(0.38, 0.72, u), pz_ = lerp(-4.9, -6.1, u);
    const pose = pz(s, [[B['7A'], { expr: 'marah', facing: 0.5, look: 0.85, nf: 5, bb: 5, tR: [700, 560, 1, 175, 620], tL: [360, 680, 1, 150, 640] }],
      [B['7A'] + 1.1, { ...TUNJUK, jln: 2.2, ljk: 1, lat: 0.5 }, 0.45],
      [B['8A'] - 0.25, { expr: 'marah', facing: 0.55, look: 0.9, nf: 6, bb: 6, tR: [758, 430, 1, 180, 550], tL: [360, 680, 1, 150, 640], jln: 4.6, ljk: 0.4, lat: 0.5 }, 0.4]]);
    return { cam: K(s, [[B['7A'], cam([0.1, 1.62, -0.9], [0.35, 1.3, -6.5], 42, 1)], [B['8A'], cam([0.32, 1.56, -2.5], [0.55, 1.28, -7], 42, -1), 'lin']]),
      foc: [px, 1.2, pz_], ap: 0.0009, sh: [0.2, 0, -7], light: CAHAYA, world: dunia(s), shake: q(0.004 * dip(s, B['7A'] + 0.55, 5)),
      act: [rig(s, IBU, poseIbuSendok(s), [-0.78, 0, -6.82], 1.1), rig(s, MAMAD, bicara(pose, 'MAMAD', s, 'marah'), [q(px), 0, q(pz_)]), ...pelanggan(s), ...daunJatuh(s)] }; },
  '8A': (f, l, s) => { const poseI = pz(s, [[B['8A'], { expr: 'tenang', facing: 0.55, look: 0.85, nd: 4, headTilt: -3, tR: [668, 560, 1, 172, 640], tL: [405, 640, 1, 188, 700] }],
      [T['08'] + 1.5, { expr: 'santai', facing: 0.4, look: 0.65, nd: 9, headTilt: 2, tR: [645, 645, 1, 168, 695], tL: [405, 640, 1, 188, 700] }, 0.9]]);
    poseI.hl = 'sendokSayur';
    const poseM = pz(s, [[B['8A'], { expr: 'oh', facing: -0.55, look: -0.9, headTilt: -4, tR: [700, 540, 1, 172, 600], tL: [380, 690, 1, 150, 645] }],
      [T['08'] + 0.7, { expr: 'bingung', facing: -0.65, look: -0.95, nd: 8, headTilt: 5, tR: [625, 665, 1, 150, 650], tL: [396, 712, 0, 98, 640] }, 0.8],
      [B['9A'] - 0.2, { expr: 'santai', facing: -0.5, look: -0.8, nd: 10, headTilt: 3, tR: [604, 712, 0, 98, 640], tL: [396, 712, 0, 98, 640] }, 0.7]]);
    return { cam: K(s, [[B['8A'], cam([-0.15, 1.6, -2.6], [-0.55, 1.3, -7.2], 42, -1)], [B['9A'], cam([-0.3, 1.55, -3.3], [-0.65, 1.28, -7.2], 42, 0.5), 'lin']]),
      foc: [-0.7, 1.25, -6.9], ap: 0.001, sh: [-0.4, 0, -7.5], light: CAHAYA, world: dunia(s),
      act: [rig(s, IBU, bicara(poseI, 'IBU', s, 'tenang'), [-0.78, 0, -6.82], 1.1), rig(s, MAMAD, poseM, [0.72, 0, -6.1]), ...pelanggan(s, 0), ...daunJatuh(s)] }; },
  '9A': (f, l, s) => { const poseI = poseIbuSendok(s, 0.55); poseI.facing = 0.15; poseI.look = 0.25; poseI.nd = 16;
    const poseM = { expr: 'curiga', facing: -0.6, look: -0.9, nd: 12, headTilt: 6, tR: [610, 690, 1, 140, 655], tL: [396, 712, 0, 98, 640] };
    return { cam: K(s, [[B['9A'], cam([-0.05, 1.5, -3.6], [-0.55, 1.12, -6.9], 41, 1)], [B['10A'], cam([-0.18, 1.45, -4.35], [-0.6, 1.1, -6.9], 41, -0.5), 'lin']]),
      foc: [-0.45, 1.05, -6.6], ap: 0.0012, sh: [-0.5, 0, -7.5], light: CAHAYA, world: dunia(s),
      act: [rig(s, IBU, poseI, [-0.78, 0, -6.82], 1.1), rig(s, MAMAD, bicara(poseM, 'MAMAD', s), [0.72, 0, -6.1]),
        ...kartu('BUKU BIRU', s, T['09'] + 2.4, [0.15, 2.65, -5.3], 0.75), ...daunJatuh(s)] }; },
  '10A': (f, l, s) => { const poseI = pz(s, [[B['10A'], { expr: 'tenang', facing: 0.6, look: 0.9, nd: 3, headTilt: -2, tR: [640, 668, 1, 170, 700], tL: [405, 640, 1, 188, 700] }],
      [T['10'] + 2.3, { expr: 'stern', facing: 0.65, look: 0.95, nd: 1, headTilt: -4, nf: 3, tR: [640, 668, 1, 170, 700], tL: [405, 640, 1, 188, 700] }, 0.6],
      [B['11A'] - 0.3, { expr: 'santai', facing: 0.4, look: 0.6, nd: 10, headTilt: 3, tR: [640, 668, 1, 170, 700], tL: [405, 640, 1, 188, 700] }, 0.8]]);
    poseI.hl = 'sendokSayur';
    const poseM = pz(s, [[B['10A'], { expr: 'bingung', facing: -0.65, look: -0.95, nd: 6, headTilt: 5, tR: [604, 712, 0, 98, 640], tL: [396, 712, 0, 98, 640] }],
      [T['10'] + 2.6, { expr: 'oh', facing: -0.6, look: -0.9, nd: 10, headTilt: 8, tR: [604, 712, 0, 98, 640], tL: [396, 712, 0, 98, 640] }, 0.7]]);
    return { cam: K(s, [[B['10A'], cam([0.15, 1.58, -2.9], [-0.35, 1.3, -7.2], 42, -1)], [B['11A'], cam([0.0, 1.54, -3.6], [-0.45, 1.28, -7.2], 42, 0.5), 'lin']]),
      foc: [-0.5, 1.25, -7], ap: 0.001, sh: [-0.4, 0, -7.5], light: CAHAYA, world: dunia(s),
      act: [rig(s, IBU, bicara(poseI, 'IBU', s, 'tenang'), [-0.78, 0, -6.82], 1.1), rig(s, MAMAD, poseM, [0.72, 0, -6.1]), ...pelanggan(s, 0), ...daunJatuh(s)] }; },
  '11A': (f, l, s) => { const u = E(s, B['11A'] + 0.4, B['12A'] - 0.3);
    const px = lerp(0.55, 0.95, u), pz_ = lerp(-6.0, -10.55, u);
    const pose = { expr: u < 0.5 ? 'stern' : 'santai', facing: q(lerp(0.3, 0.55, u)), look: q(lerp(0.5, 0.85, u)), nd: q(lerp(6, 2, u)), headTilt: -2,
      jln: q(u * 11, 3), ljk: u < 0.94 ? 0.85 : 0.15, lat: 0.45, tR: [648, 618, 1, 168, 690], tL: [396, 712, 0, 98, 640], hr: 'mangkukSoto' };
    return { cam: K(s, [[B['11A'], cam([1.75, 1.7, -3.6], [0.35, 1.3, -7.5], 43, -1.5)], [B['12A'], cam([2.05, 1.64, -7.6], [0.95, 1.3, -11.2], 42, 0.5), 'lin']]),
      foc: [px, 1.2, pz_], ap: 0.0008, sh: [0.4, 0, -9], light: SIANG2, world: dunia(s),
      act: [rig(s, IBU, poseIbuSendok(s), [-0.78, 0, -6.82], 1.1), rig(s, MAMAD, bicara(pose, 'MAMAD', s), [q(px), 0, q(pz_)]),
        rig(s, RUDI, RUDI_DIAM, [1.36, 0, -12.72], 1.05), ...pelanggan(s), ...daunJatuh(s)] }; },
  '12A': (f, l, s) => { const serah = E(s, T['12a'] + 0.2, T['12b'] + 0.5);
    const poseM = { expr: 'stern', facing: 0.55, look: 0.85, nd: 4, headTilt: -2,
      tR: [q(lerp(648, 735, serah), 0), q(lerp(618, 590, serah), 0), 1, 175, 680], tL: [396, 712, 0, 98, 640], hr: serah < 0.85 ? 'mangkukSoto' : undefined };
    const poseR = pz(s, [[B['12A'], { expr: 'oh', facing: -0.5, look: -0.85, headTilt: -3, tR: [604, 712, 0, 98, 640], tL: [396, 712, 0, 98, 640] }],
      [T['12b'] - 0.2, { expr: 'ramah', facing: -0.45, look: -0.75, headTilt: 4, tL: [300, 600, 1, 165, 680], tR: [640, 660, 1, 160, 700] }, 0.6],
      [B['13A'] - 0.3, { expr: 'santai', facing: -0.3, look: -0.55, nd: 12, headTilt: 6, tL: [330, 620, 1, 165, 690], tR: [640, 660, 1, 160, 700] }, 0.8]]);
    if (serah >= 0.85) poseR.hl = 'mangkukSoto';
    return { cam: K(s, [[B['12A'], cam([-0.45, 1.66, -7.7], [1.1, 1.32, -12], 43, 1)], [B['13A'], cam([-0.3, 1.62, -8.4], [1.15, 1.3, -12], 42, -0.5), 'lin']]),
      foc: [1.15, 1.3, -11.8], ap: 0.001, sh: [0.9, 0, -11], light: SIANG2, world: dunia(s),
      act: [rig(s, MAMAD, bicara(poseM, 'MAMAD', s), [0.95, 0, -10.55]),
        rig(s, RUDI, bicara(poseR, 'RUDI', s, 'ramah'), [1.36, 0, -12.72], 1.05), ...pelanggan(s, 0), ...daunJatuh(s)] }; },
  '13A': (f, l, s) => { const u = E(s, B['13A'], T['13a'] + 3.2);
    const px = lerp(3.1, 2.05, u), pz_ = lerp(-8.6, -10.05, u);
    const berhenti = E(s, T['13a'] + 3.0, T['13a'] + 3.9);
    const poseP = { expr: berhenti > 0.5 ? 'terkejut' : 'santai', facing: q(lerp(-0.5, 0.45, berhenti)), look: q(lerp(-0.7, 0.8, berhenti)),
      nd: q(lerp(10, 2, berhenti)), headTilt: q(lerp(3, -5, berhenti)), jln: q(u * 7, 3), ljk: berhenti > 0.4 ? 0.1 : 0.7, lat: -0.6,
      tR: [612, 700, 1, 130, 655], tL: [396, 712, 0, 98, 640], hr: 'tongkat' };
    const poseM = { expr: 'bingung', facing: 0.6, look: 0.9, nd: 4, headTilt: 5, tR: [604, 712, 0, 98, 640], tL: [396, 712, 0, 98, 640] };
    return { cam: K(s, [[B['13A'], cam([0.45, 1.68, -6.8], [1.95, 1.35, -11], 44, 1)], [B['13B'], cam([0.8, 1.62, -7.7], [2.1, 1.4, -10.8], 43, -0.5), 'lin']]),
      foc: [lerp(px, 2.55, berhenti), lerp(1.25, 1.45, berhenti), lerp(pz_, -10.9, berhenti)], ap: 0.0011, bl: 1, sh: [1.2, 0, -10.5], light: SORE2, world: dunia(s),
      act: [rig(s, MAMAD, bicara(poseM, 'MAMAD', s), [0.95, 0, -10.55]),
        rig(s, RUDI, { expr: 'santai', facing: 0.4, look: 0.65, nd: 12, hl: 'mangkukSoto', tL: [330, 620, 1, 165, 690], tR: [640, 660, 1, 160, 700] }, [1.36, 0, -12.72], 1.05),
        rig(s, PAKTUA, poseP, [q(px), 0, q(pz_)], 0.98), ...pelanggan(s, 0), ...daunJatuh(s),
        ...kartu('TULISAN TANGAN', s, T['13a'] + 3.6, [1.15, 2.8, -9.4], 0.72, 138)] }; },
  '13B': (f, l, s) => { const poseP = pz(s, [[B['13B'], { expr: 'terkejut', facing: 0.35, look: 0.65, nd: 2, headTilt: -5, tR: [612, 700, 1, 130, 655], tL: [360, 660, 1, 150, 640], hr: 'tongkat' }],
      [B['14A'] - 0.25, { expr: 'curiga', facing: 0.15, look: 0.3, nd: 8, headTilt: 3, tR: [612, 700, 1, 130, 655], tL: [396, 712, 0, 98, 640], hr: 'tongkat' }, 0.7]]);
    return { cam: K(s, [[B['13B'], cam([1.35, 1.62, -7.7], [2.05, 1.42, -10.3], 41, -1)], [B['14A'], cam([1.55, 1.58, -8.35], [2.05, 1.42, -10.3], 41, 0.5), 'lin']]),
      foc: [2.05, 1.4, -10.1], ap: 0.0012, sh: [1.6, 0, -10.5], light: SORE2, world: dunia(s),
      act: [rig(s, PAKTUA, bicara(poseP, 'PAK TUA', s, 'terkejut'), [2.05, 0, -10.05], 0.98),
        rig(s, MAMAD, { expr: 'oh', facing: 0.65, look: 0.95, headTilt: -4, tR: [604, 712, 0, 98, 640], tL: [396, 712, 0, 98, 640] }, [0.95, 0, -10.55]), ...daunJatuh(s)] }; },
  '14A': (f, l, s) => { const poseP = pz(s, [[B['14A'], { expr: 'curiga', facing: 0.1, look: 0.2, nd: 9, headTilt: 4, tR: [612, 700, 1, 130, 655], tL: [396, 712, 0, 98, 640], hr: 'tongkat' }],
      [T['14a'] + 1.1, { expr: 'terkejut', facing: -0.15, look: -0.35, nd: 3, headTilt: -4, nf: 4, tR: [612, 700, 1, 130, 655], tL: [396, 712, 0, 98, 640], hr: 'tongkat' }, 0.55],
      [B['14B'] - 0.3, { expr: 'stern', facing: -0.3, look: -0.6, nd: 12, headTilt: 6, tR: [612, 700, 1, 130, 655], tL: [396, 712, 0, 98, 640], hr: 'tongkat' }, 0.8]]);
    return { cam: K(s, [[B['14A'], cam([1.72, 1.56, -8.55], [2.05, 1.45, -10.2], 39, 1.5)], [B['14B'], cam([1.82, 1.53, -8.95], [2.05, 1.44, -10.2], 39, -1), 'lin']]),
      foc: [2.05, 1.45, -10.05], ap: 0.0016, sh: [1.8, 0, -10.5], light: SORE2, world: dunia(s), hand: 0.6,
      act: [rig(s, PAKTUA, bicara(poseP, 'PAK TUA', s, 'terkejut'), [2.05, 0, -10.05], 0.98), ...daunJatuh(s)] }; },
  '14B': (f, l, s) => { const poseM = pz(s, [[B['14B'], { expr: 'oh', facing: 0.4, look: 0.7, headTilt: -3, tR: [640, 660, 1, 150, 630], tL: [370, 690, 1, 140, 640] }],
      [T['14b'] + 0.5, { expr: 'ramah', facing: -0.05, look: -0.1, headTilt: 2, tR: [700, 520, 1, 175, 610], tL: [396, 712, 0, 98, 640] }, 0.6],
      [TOTAL_S - 2.4, { expr: 'santai', facing: -0.25, look: -0.45, nd: 8, headTilt: 5, tR: [604, 712, 0, 98, 640], tL: [396, 712, 0, 98, 640] }, 0.9]]);
    const u = pop(s, TOTAL_S - 2.3, 0.5, 1.5);
    return { cam: K(s, [[B['14B'], cam([-0.35, 1.7, 0.9], [0, 1.32, -8], 44, 1.5)], [TOTAL_S, cam([-0.5, 1.64, 0.1], [-0.1, 1.3, -8], 44, -0.5), 'lin']]),
      foc: [0.2, 1.2, -6], ap: 0.0007, sh: [0, 0, -7.5], light: SORE2, world: dunia(s),
      act: [rig(s, IBU, poseIbuSendok(s, 0.3), [-0.78, 0, -6.82], 1.1),
        rig(s, MAMAD, bicara(poseM, 'MAMAD', s, 'ramah'), [0.38, 0, -4.9]),
        rig(s, PAKTUA, { expr: 'stern', facing: -0.4, look: -0.7, nd: 12, tR: [612, 700, 1, 130, 655], tL: [396, 712, 0, 98, 640], hr: 'tongkat' }, [2.05, 0, -10.05], 0.98),
        rig(s, RUDI, { expr: 'curiga', facing: -0.4, look: -0.7, nd: 10, hl: 'mangkukSoto', tL: [330, 620, 1, 165, 690], tR: [640, 660, 1, 160, 700] }, [1.36, 0, -12.72], 1.05),
        ...pelanggan(s), ...daunJatuh(s),
        ...(u > 0.02 ? [X('fxBersambung', {}, [-0.1, 2.25, -7.4], 0.88 * Math.min(u, 1.1), { order: 7 })] : [])] }; },
};
const LAIN = {
  THUMB: () => ({ cam: cam([-0.05, 1.65, 1.3], [-0.12, 1.35, -8.5], 42, -1), foc: [0.2, 1.15, -5.5], ap: 0.0008, hand: 0, sh: [0, 0, -7.5], light: CAHAYA, world: dunia(2),
    act: [rig(2, IBU, { ...poseIbuSendok(2), blink: 0 }, [-0.78, 0, -6.82], 1.1), rig(2, MAMAD, { ...TUNJUK, blink: 0, open: 0.55 }, [0.38, 0, -4.9]), ...pelanggan(2)] }),
  MAMAD: potret({ ...MAMAD, expr: 'ramah' }, [0.1, 0, -4.2]), MAMAD_MARAH: potret({ ...MAMAD, expr: 'marah', R: 'point' }, [0.1, 0, -4.2]),
  IBU: potret({ ...IBU, expr: 'tenang' }, [0.1, 0, -4.2]), RUDI: potret({ ...RUDI, expr: 'ramah' }, [0.1, 0, -4.2]),
  PAKTUA: potret({ ...PAKTUA, expr: 'santai', hr: 'tongkat' }, [0.1, 0, -4.2]),
};
export const { SHOTS, shotAt, camAt, dofAt, lightFor, actorsAt, worldAt } = film({ TOTAL, ST, TR, N, cahaya: CAHAYA, lain: LAIN });
