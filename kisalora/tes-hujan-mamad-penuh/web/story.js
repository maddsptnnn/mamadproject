// Versi penuh 60 detik: Mamad badan tinggi, HP/chat, malam hujan kota. Tanpa VO/subtitle.
import { clamp, lerp, sin, q, E, cam, K, rig, pz, film } from './director.js';
import { MALAM_NEON, lampuMuka } from './lighting.js';
import { UTAMA } from './toon.js';
export const TOTAL = 1800;
const ST = [['1A',0],['1B',150],['1C',300],['1D',480],['1E',630],['2A',780],['2B',930],['2C',1080],['2D',1200],['2E',1350],['2F',1500],['2G',1650]];
const TR = {};
const MAMAD = { ...UTAMA };
// Badan TINGGI seperti referensi: kartu direntangkan vertikal, dirampingkan horizontal.
const TINGGI = { sx: 0.88, sy: 1.3 };
const SK = 0.95;
const POS = [-3.4, 0, -6];
const PARKIR = { motorA: { p: [-6.2, 0, -9.5], r: [0, 0.3, 0] }, mobilB: { p: [-7.6, 0, -16] },
  mobilG: { p: [1.8, 0, -13], r: [0, Math.PI, 0] }, angkot: { p: [-9.5, 0, -20], r: [0, Math.PI, 0] } };
const CAHAYA = { ...MALAM_NEON, az: 252, el: 18, sun: '#ff9a3c', sunI: 2.6, hemi: 0.42, rim: 1.35, rimC: '#ffb060',
  mutu: { basah: 1, genang: 0.95, geser: [-3.4, -5.2], sinar: 0.4, pendar: 1.25, neon: 3.4, env: 1.15 },
  titik: [{ c: '#ff9a3c', i: 40, p: [-6.0, 2.6, -4.4], d: 12 },
    { c: '#5ad0ff', i: 15, p: [2.2, 2.4, -10], d: 12 }, lampuMuka(-3.4, -6, 0, 3)] };
const dunia = (s, p = {}, extra = {}) => ({ p: { ...PARKIR,
    mobilC: { p: [-3.4, 0, -10.6], r: [0, 0, 0] }, ...p },
  t: s, hujan: 1, pusat: [-3.4, 0, -5], malam: 1.6, lampu: ['mobilC'], ...extra });
const diam = (expr, extra = {}) => ({ expr, facing: 0.06, look: 0.08, nd: 4, headTilt: 2,
  tR: [612, 712, 0, 120, 650], tL: [398, 712, 0, 100, 650], ...extra });
const pegangHP = (expr, chat, extra = {}) => diam(expr, { nd: 14, look: -0.25, chat,
  tR: [548, 648, 1, 152, 648], hr: chat > 0 ? 'hpChat' : 'hpGelap',
  tL: [452, 656, 1, 148, 652], ...extra });
const mamad = (s, pose, p = POS, sk = SK) => rig(s, MAMAD, pose, p, sk, TINGGI);
const N = {
  // 1A 0-5 extreme close-up wajah senyum tipis -> pull-out full-body tinggi depan mobil
  '1A': (f, l, s) => ({ cam: K(s, [[0, cam([-3.38, 1.62, -4.75], [-3.4, 1.56, -6], 42, 0)],
      [5, cam([-3.42, 1.18, -0.9], [-3.4, 1.05, -6], 42, 0), 'halus']]),
    foc: [-3.4, 1.3, -6], ap: 0.0016, sh: [-3.4, 0, -6], light: CAHAYA, world: dunia(s),
    act: [mamad(s, diam(s < 3 ? 'ramah' : 'jaim', { hr: 'hpGelap' }))] }),
  // 1B 5-10 full-body: HP bergetar menyala, dua tangan mengangkat HP
  '1B': (f, l, s) => { const getar = s > 6.4 && s < 7.1 ? sin(s * 90) * 5 : 0; return {
    cam: K(s, [[5, cam([-3.42, 1.18, -0.9], [-3.4, 1.05, -6], 42, 0)],
      [10, cam([-4.15, 1.3, -2.2], [-3.4, 1.15, -6], 42, 0), 'lin']]),
    foc: [-3.4, 1.15, -6], ap: 0.0014, sh: [-3.4, 0, -6], light: CAHAYA, world: dunia(s),
    act: [mamad(s, pz(s, [[5, diam('jaim', { hr: 'hpGelap' })],
      [6.6, diam('jaim', { hr: 'hpGelap', nd: 10, look: -0.2,
        tR: [q(560 + getar, 0), 668, 1, 150, 650], tL: [440, 690, 1, 140, 660] }), 0.5],
      [8.2, pegangHP('jaim', 0.3), 0.9]]))] }; },
  // 1C 10-16 insert HP: chat masuk satu-satu terbaca, wajah di atasnya
  '1C': (f, l, s) => ({ cam: K(s, [[10, cam([-3.55, 1.32, -3.55], [-3.4, 1.22, -6], 42, 0)],
      [16, cam([-3.5, 1.28, -3.85], [-3.4, 1.2, -6], 42, 0), 'lin']]),
    foc: [-3.4, 1.1, -6], ap: 0.0012, sh: [-3.4, 0, -6], light: CAHAYA, world: dunia(s),
    act: [mamad(s, pegangHP(s < 13.5 ? 'jaim' : 'sad_', q(E(s, 10.6, 15.2))))] }),
  // 1D 16-21 reaction beat: nengok HP dulu, baru ekspresi jatuh, satu tetes
  '1D': (f, l, s) => ({ cam: K(s, [[16, cam([-4.3, 1.55, -4.15], [-3.4, 1.45, -6], 42, -1)],
      [21, cam([-4.05, 1.5, -4.45], [-3.4, 1.42, -6], 42, 0), 'halus']]),
    foc: [-3.4, 1.45, -6], ap: 0.0016, sh: [-3.4, 0, -6], light: CAHAYA, world: dunia(s),
    act: [mamad(s, pz(s, [[16, pegangHP('jaim', 1, { nd: 16 })],
      [17.4, pegangHP('sad_', 1, { nd: 20, f0: 'airDikit', pj: q(E(s, 17.8, 20.4)) }), 0.8]]))] }),
  // 1E 21-26 tilt-down ke genangan: refleksi terbalik Mamad + lampu mobil
  '1E': (f, l, s) => ({ cam: K(s, [[21, cam([-3.4, 1.25, -2.4], [-3.4, 1.1, -6], 42, 0)],
      [26, cam([-3.4, 0.42, -2.75], [-3.4, 0.02, -6.2], 44, 0), 'halus']]),
    foc: [-3.4, 0.6, -6], ap: 0.0012, sh: [-3.4, 0, -6], light: CAHAYA, world: dunia(s),
    act: [mamad(s, pegangHP('sad_', 1, { nd: 22, f0: 'airDikit', pj: 1,
      tR: [560, 700, 1, 150, 680], tL: [440, 706, 1, 145, 686] }))] }),
  // 2A 26-31 interior mobil: dasbor, spion, jam 22.58, liontin bintang berayun, Mamad blur di luar
  '2A': (f, l, s) => { const ayun = sin(s * 1.9) * 0.09; return {
    cam: K(s, [[26, cam([-3.4, 1.32, -8.15], [-3.4, 1.15, -6], 46, 0)],
      [31, cam([-3.32, 1.3, -8.3], [-3.4, 1.12, -6], 46, 0), 'lin']]),
    foc: [-3.4, 1.25, -7.55], ap: 0.002, sh: [-3.4, 0, -6], light: CAHAYA,
    world: dunia(s, { interior: { p: [-3.4, 0.12, -7.9], r: [0, Math.PI, 0] },
      bintang: { p: [-3.4 + ayun, 1.18, -7.62], r: [0, 0, ayun * 1.6], s: 0.85 } }),
    act: [mamad(s, diam('sad_', { nd: 16, hr: 'hpGelap' }))] }; },
  // 2B 31-36 genggam liontin bintang di depan wajah sedih
  '2B': (f, l, s) => ({ cam: K(s, [[31, cam([-4.25, 1.52, -4.2], [-3.4, 1.42, -6], 42, 0)],
      [36, cam([-4.0, 1.48, -4.5], [-3.4, 1.4, -6], 42, 0), 'halus']]),
    foc: [-3.25, 1.35, -6], ap: 0.0018, sh: [-3.4, 0, -6], light: CAHAYA, world: dunia(s),
    act: [mamad(s, pz(s, [[31, diam('sad_', { nd: 14, hr: 'hpGelap' })],
      [32.6, diam('sad_', { nd: 18, f0: 'airDikit', pj: 0.7, hr: 'bintangMamad',
        tR: [628, 600, 1, 168, 620], tL: [405, 706, 0, 105, 655] }), 1.0]]))] }),
  // 2C 36-40 dari belakang: Mamad tinggi menatap depan mobil lampu menyala
  '2C': (f, l, s) => ({ cam: K(s, [[36, cam([-3.4, 1.35, -2.6], [-3.4, 1.1, -8], 42, 0)],
      [40, cam([-3.15, 1.42, -2.9], [-3.4, 1.1, -8], 42, 0), 'lin']]),
    foc: [-3.4, 1.1, -8], ap: 0.0012, sh: [-3.4, 0, -6], light: CAHAYA, world: dunia(s),
    act: [mamad(s, diam('sad_', { back: true, nd: 10, hr: 'bintangMamad',
      tR: [600, 700, 0, 118, 648] }))] }),
  // 2D 40-45 mobil melaju menjauh dari belakang, Mamad siluet menatap
  '2D': (f, l, s) => { const u = E(s, 40.6, 45), z = lerp(-10.6, -24, u * u); return {
    cam: K(s, [[40, cam([-2.2, 1.25, -2.2], [-3.4, 1.0, -10], 42, 0)],
      [45, cam([-2.05, 1.3, -2.6], [-3.4, 0.95, -14], 42, 0), 'lin']]),
    foc: [-3.4, 1.0, z + 2], ap: 0.0014, sh: [-3.4, 0, -6], light: CAHAYA,
    world: dunia(s, { mobilC: { p: [-3.4, 0, z], r: [0, Math.PI, 0] } }),
    act: [mamad(s, diam('sad_', { back: true, nd: 12 }), [-2.35, 0, -5.2])] }; },
  // 2E 45-50 tracking samping rendah: mobil melaju, cipratan genangan, Mamad di tepi jalan
  '2E': (f, l, s) => { const u = E(s, 45.2, 50), x = lerp(-8.5, 2.5, u); return {
    cam: K(s, [[45, cam([-3.4, 0.75, -1.6], [-3.4, 0.85, -7.5], 44, 0)],
      [50, cam([-3.0, 0.8, -1.9], [-2.6, 0.85, -7.5], 44, 0), 'lin']]),
    foc: [x, 0.8, -7.5], ap: 0.0014, sh: [-3.4, 0, -6], light: CAHAYA,
    world: dunia(s, { mobilC: { p: [x, 0, -7.5], r: [0, Math.PI / 2, 0] },
      bintang: { p: [-3.62, 0.06, -3.7], r: [Math.PI / 2, 0, 0.4], s: 0.9 } }),
    act: [mamad(s, diam('sad_', { nd: 18, facing: -0.5, look: -0.6 }), [-4.6, 0, -5.6], 0.88)] }; },
  // 2F 50-55 close-up samping mobil: mata terpejam sedih, cahaya oranye menyapu wajah
  '2F': (f, l, s) => ({ cam: K(s, [[50, cam([-4.55, 1.58, -4.3], [-3.4, 1.5, -6], 42, 0)],
      [55, cam([-4.3, 1.54, -4.6], [-3.4, 1.48, -6], 42, 0), 'halus']]),
    foc: [-3.4, 1.5, -6], ap: 0.0018, sh: [-3.4, 0, -6],
    light: { ...CAHAYA, az: 252 + (s - 50) * 7 },
    world: dunia(s, { mobilC: { p: [-1.7, 0, -7.6], r: [0, Math.PI / 2, 0] } }),
    act: [mamad(s, diam('jaim', { nd: 20, blink: 1, f0: 'airDikit', pj: q(E(s, 51, 54.4)) }))] }),
  // 2G 55-60 penutup: liontin bintang di genangan tajam, mobil blur menjauh, Mamad jauh
  '2G': (f, l, s) => { const u = E(s, 55.4, 60), z = lerp(-11, -22, u); return {
    cam: K(s, [[55, cam([-3.72, 0.4, -2.2], [-3.55, 0.22, -5.4], 44, 0)],
      [60, cam([-3.74, 0.38, -2.0], [-3.55, 0.28, -5.8], 44, 0), 'lin']]),
    foc: [-3.62, 0.06, -3.7], ap: 0.0024, sh: [-3.4, 0, -6], light: CAHAYA,
    world: dunia(s, { mobilC: { p: [-2.6, 0, z], r: [0, Math.PI, 0] },
      bintang: { p: [-3.62, 0.06, -3.7], r: [Math.PI / 2, 0, 0.4], s: 0.95 } }),
    act: [mamad(s, diam('sad_', { nd: 16 }), [-3.05, 0, -6.6], 0.9)] }; },
};
const LAIN = { THUMB: () => N['1D'](540, 150, 18), UTAMA: () => N['1B'](240, 150, 8) };
export const { SHOTS, shotAt, camAt, dofAt, lightFor, actorsAt, worldAt } =
  film({ TOTAL, ST, TR, N, lain: LAIN });
