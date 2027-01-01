// Tes look 14 detik: Mamad gaya referensi hujan malam kota. Tanpa VO/subtitle.
import { clamp, lerp, sin, q, E, cam, K, m, rig, pz, film } from './director.js';
import { MALAM_NEON, lampuMuka } from './lighting.js';
import { UTAMA } from './toon.js';
export const TOTAL = 420;
const ST = [['1A', 0], ['1B', 135], ['1C', 240], ['1D', 330]];
const TR = {};
const MAMAD = { ...UTAMA };
const PARKIR = { motorA: { p: [-3.9, 0, -9.5], r: [0, 0.3, 0] }, mobilB: { p: [-5.2, 0, -15] },
  mobilG: { p: [-8.45, 0, -6.5], r: [0, Math.PI, 0] }, angkot: { p: [-8.4, 0, -18], r: [0, Math.PI, 0] },
  gerobak: { p: [3.3, 0.12, -11.05], r: [0, -0.45, 0] } };
const CAHAYA = { ...MALAM_NEON, az: 252, el: 18, sun: '#ff9a3c', sunI: 3.4, hemi: 0.55, rim: 1.25, rimC: '#ffb060',
  mutu: { basah: 1, genang: 0.9, geser: [-3.4, -5.2], sinar: 0.4, pendar: 1.2, neon: 3.2, env: 1.3 },
  titik: [{ c: '#ff9a3c', i: 42, p: [-6.0, 2.6, -4.4], d: 12 },
    { c: '#5ad0ff', i: 16, p: [4.2, 2.4, -10], d: 12 }, lampuMuka(-3.4, -6, 0, 3)] };
const dunia = (s, p = {}) => ({ p: { ...PARKIR, kunciTua: { p: [-3.65, 0.02, -3.55], r: [Math.PI / 2, 0, 0.5], s: 1 }, ...p },
  t: s, hujan: 1, pusat: [-3.4, 0, -5], malam: 1.5 });
const poseDiam = (expr, extra = {}) => ({ expr, facing: 0.08, look: 0.1, nd: 4, headTilt: 2,
  tR: [612, 700, 1, 120, 660], tL: [405, 700, 0, 100, 650], ...extra });
const N = {
  // 1A extreme close-up wajah -> pull-out full-body center, senyum tipis memudar
  '1A': (f, l, s) => ({ cam: K(s, [[0, cam([ -3.38, 1.42, -4.55], [-3.4, 1.38, -6], 42, 0)],
      [4.5, cam([-3.45, 1.0, -1.15], [-3.4, 0.9, -6], 42, 0), 'halus']]),
    foc: [-3.4, 1.25, -6], ap: 0.0016, sh: [-3.4, 0, -6], light: CAHAYA, world: dunia(s),
    act: [rig(s, MAMAD, poseDiam(s < 2.6 ? 'ramah' : 'sad_', { nd: s < 2.6 ? 2 : 9 }), [ -3.4, 0, -6], 1.12)] }),
  // 1B medium: genggam kunci motor tua, reaction beat menunduk, satu tetes
  '1B': (f, l, s) => { const u = E(s, 5.6, 7.2); return {
    cam: K(s, [[4.5, cam([-4.55, 1.35, -3.1], [-3.4, 1.15, -6], 42, -1)],
      [8, cam([-4.35, 1.28, -3.45], [-3.4, 1.12, -6], 42, 0), 'lin']]),
    foc: [-3.4, 1.2, -6], ap: 0.0014, sh: [-3.4, 0, -6], light: CAHAYA, world: dunia(s),
    act: [rig(s, MAMAD, pz(s, [[4.5, poseDiam('sad_', { nd: 8 })],
      [5.6, poseDiam('sad_', { nd: 16, f0: 'airDikit', pj: q(u), hr: 'kunciMamad',
        tR: [640, 620, 1, 165, 640] }), 0.9]]), [ -3.4, 0, -6], 1.12)] }; },
  // 1C tilt-down ke genangan: refleksi Mamad + lampu di sepertiga bawah
  '1C': (f, l, s) => ({ cam: K(s, [[8, cam([-3.4, 1.15, -2.6], [-3.4, 1.0, -6], 42, 0)],
      [11, cam([-3.4, 0.5, -2.9], [-3.4, 0.05, -6.1], 44, 0), 'halus']]),
    foc: [-3.4, 0.7, -6], ap: 0.0012, sh: [-3.4, 0, -6], light: CAHAYA, world: dunia(s),
    act: [rig(s, MAMAD, poseDiam('sad_', { nd: 18, f0: 'airDikit', pj: 1, hr: 'kunciMamad',
      tR: [630, 680, 1, 140, 655] }), [ -3.4, 0, -6], 1.12)] }),
  // 1D kunci tua di genangan foreground tajam, Mamad blur di belakang
  '1D': (f, l, s) => ({ cam: K(s, [[11, cam([-3.68, 0.42, -2.35], [-3.55, 0.25, -5.2], 44, 0)],
      [14, cam([-3.7, 0.4, -2.15], [-3.55, 0.3, -5.4], 44, 0), 'lin']]),
    foc: [-3.65, 0.05, -3.55], ap: 0.0022, sh: [-3.4, 0, -6], light: CAHAYA, world: dunia(s),
    act: [rig(s, MAMAD, poseDiam('sad_', { nd: 14 }), [-3.15, 0, -6.4], 1.12)] }),
};
const LAIN = { THUMB: () => N['1A'](90, 135, 3), UTAMA: () => N['1B'](60, 105, 6.5) };
export const { SHOTS, shotAt, camAt, dofAt, lightFor, actorsAt, worldAt } =
  film({ TOTAL, ST, TR, N, lain: LAIN });
