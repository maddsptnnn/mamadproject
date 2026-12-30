// story.js REVISI MENYELURUH: TIGA PIRING Part 2 — Foto dari Tiga Tahun Lalu.
// Arahan Achmad: kamera bertujuan per aksi, cut bersih, tanpa zoom mendadak,
// walk cycle kontak lantai, properti diambil/diletakkan fisik, kotak kayu utuh
// kamera di luar kotak, monitor di sudut terpisah berpartisi (Rina hanya di layar
// rekaman), CCTV tersembunyi sudut tinggi. Full narasi VO Mamad: mulut TIDAK
// bergerak saat narasi (aturan pribadi Achmad 2026-12-30 19:13).
import { clamp, sin, q, E, pop, cam, K, rig, pz, X, JL, film } from './director.js';
import { MALAM, lampuMuka } from './lighting.js';
import { STARTS, TOTAL_S } from './vo-data.js';
export const TOTAL = Math.round(TOTAL_S * 30);
const T = STARTS;
const DUR = { '01': 15.07, '02': 11.35, '03': 14.27, '04': 14.9, '05': 16.42, '06': 12.44 };
// 18 shot: tiap scene 3 beat aksi dengan cut bersih.
const B = {};
for (let i = 1; i <= 6; i++) { const k = String(i).padStart(2, '0');
  const a = i === 1 ? 0 : T[k] - 0.35, d = DUR[k] + 0.7;
  B[i + 'A'] = a; B[i + 'B'] = a + d * 0.36; B[i + 'C'] = a + d * 0.7; }
const ST = Object.entries(B).map(([id, s]) => [id, Math.round(s * 30)]);
const ARMAN = { cloth: '#2e4a7a', pant: '#2e3448', skin: '#eec39a', hat: 'none', h1: 'rambut', hb: 'rambutB', rb: 'C', hair: '#241d28', lengan: 'pendek', mid: 'panjangKets', seed: 31 };
const RINA = { cloth: '#8a6fc9', pant: '#5a4a7a', skin: '#f2cfae', hat: 'none', h0: 'bobB', h1: 'bando', bando: '#ffd23a', hb: 'rambutB', rb: 'H', hair: '#2a1e2e', mid: 'panjangKets', seed: 37 };
const MALAM_R = { ...MALAM, hemi: 0.42, ex: 0.8, sunI: 0.32, kx: 1.5, sat: 0.96, vig: 0.64, fogD: 0.005,
  titik: [{ c: '#ffbe78', i: 13, p: [0.15, 2.1, -8.55], d: 8 }, { c: '#7fa0e8', i: 8, p: [2.55, 1.5, -4.4], d: 5 }, lampuMuka(0.4, -6.4, 0, 4)] };
const dunia = (s, p = {}, extra = {}) => ({ p, t: s, malam: 1.2, ...extra });
// Geografi tetap: meja makan tengah belakang, lemari kanan belakang, dapur kiri
// belakang, pintu kamar kiri, sudut monitor kanan depan berpartisi rak buku.
const MEJA = { mejaMakan: { p: [0.15, 0, -8.55], s: 1 },
  kursiK0: { p: [-1.52, 0, -8.55], r: [0, Math.PI / 2, 0], s: 1 },
  kursiK1: { p: [0.85, 0, -7.62], r: [0, Math.PI, 0], s: 1 },
  kursiK2: { p: [1.92, 0, -8.55], r: [0, -Math.PI / 2 + 0.12, 0], s: 1 },
  pintuLemari: { p: [2.32, 0, -10.02], r: [0, 0, 0], s: 1 },
  pintuKamar: { p: [-3.15, 0, -6.55], r: [0, 0, 0], s: 1 },
  mejaCCTV: { p: [2.72, 0, -4.55], r: [0, -Math.PI / 2, 0], s: 1.08 },
  kursiDesk: { p: [2.3, 0, -4.37], r: [0, Math.PI / 2, 0], s: 1 },
  kameraCCTV: { p: [-2.66, 2.56, -10.3], r: [0.42, 0.55, 0], s: 0.55 },
  laciKecil: { p: [3.02, 0, -5.62], r: [0, -Math.PI / 2, 0], s: 1 },
  bingkaiNikah: { p: [2.62, 0.78, -5.18], r: [-0.08, -Math.PI / 2 + 0.35, 0], s: 0.72 } };
const pintu = (buka) => ({ pintuKamar: { p: [-3.15, 0, -6.55], r: [0, q(1.85 * buka, 3), 0], s: 1 } });
const kartu = (t, s, t0, pos, skala = 0.5, z = 84) => { const u = pop(s, t0, 0.4, 1.3); if (u <= 0.02) return [];
  return [X('fxKartu', { t, z, bg: '#1c1830', c: '#ffd92e' }, pos, skala * Math.min(u, 1.05), { order: 7 })]; };
// posisi linear: kecepatan jalan konstan supaya langkah kaki cocok, tidak meluncur
const posK = (s, L) => { if (s <= L[0][0]) return L[0].slice(1);
  for (let i = 1; i < L.length; i++) if (s <= L[i][0]) {
    const u = clamp((s - L[i - 1][0]) / Math.max(0.01, L[i][0] - L[i - 1][0]));
    return [1, 2, 3].map((j) => q(L[i - 1][j] + (L[i][j] - L[i - 1][j]) * u, 3)); }
  return L[L.length - 1].slice(1); };
const poseArman = (expr, f = 0.3) => ({ expr, facing: f, look: f * 1.6, nd: 8, headTilt: 5, tR: [640, 690, 1, 150, 650], tL: [396, 712, 0, 98, 640] });
const poseRina = (expr, f = -0.3) => ({ expr, facing: f, look: f * 1.6, nd: 9, headTilt: 6, tR: [630, 680, 1, 155, 655], tL: [405, 700, 1, 148, 655] });
const duduk = (pose) => ({ ...pose, sit: 1, nd: 12, tR: [655, 640, 1, 165, 640], tL: [425, 650, 1, 160, 648] });
const jalanR = (s, expr, f) => ({ ...poseRina(expr, f), ...JL(s, 1.02, 1.3), nd: 10 });
const jalanA = (s, expr, f) => ({ ...poseArman(expr, f), ...JL(s, 1.02, 1.3), nd: 9 });
const pegang = (pose, hr) => ({ ...pose, hr, tR: [665, 600, 1, 168, 635], tL: [430, 645, 1, 168, 662] });
const raih = (pose) => ({ ...pose, nd: 14, tR: [700, 615, 1, 172, 628], tL: [420, 650, 1, 165, 655] });
const KOTAK = { kotakKayu: { p: [2.08, 0, -8.68], r: [0, -0.3, 0], s: 1.38 } };
const FOTO_KURSI = { fotoKursi: { p: [1.92, 0.52, -8.55], r: [-0.16, -0.35, 0], s: 1 } };
const LEMARI_BUKA = { pintuLemari: { p: [2.32, 0, -10.02], r: [0, -1.45, 0], s: 1 } };

const N = {
  // S1A medium-wide dari belakang-samping Arman duduk depan laptop di sudut
  // monitor berpartisi; Rina hanya terlihat di dalam layar rekaman CCTV statis.
  '1A': (f, l, s) => { const t0 = B['1A'];
    const poseA = pz(s, [[t0, duduk({ ...poseArman('curiga', 0.55), nd: 11 })],
      [B['1B'] - 1.1, duduk(raih(poseArman('fokus', 0.45))), 0.6]]);
    return { cam: K(s, [[t0, cam([-0.15, 1.72, -2.55], [2.05, 1.02, -4.45], 49, 0)],
        [B['1B'], cam([0.05, 1.66, -2.8], [2.1, 1.02, -4.45], 48, 0), 'lin']]),
      foc: [1.9, 1.05, -4.4], ap: 0.0007, sh: [1.9, 0, -4.4], light: MALAM_R,
      world: dunia(s, MEJA, { cctv: 0.97, cctvZoom: 1 }),
      act: [rig(s, ARMAN, poseA, [1.88, -0.085, -4.37], 1.05)] }; },
  // S1B over-shoulder: dua tangan mengambil foto dari meja lalu membaliknya
  '1B': (f, l, s) => { const t0 = B['1B'];
    const poseA = pz(s, [[t0, duduk(raih(poseArman('fokus', 0.45)))],
      [t0 + 1.2, duduk(pegang(poseArman('fokus', 0.35), 'fotoLama')), 0.55],
      [t0 + 2.6, duduk(pegang(poseArman('curiga', 0.2), 'fotoBalik')), 0.55]]);
    return { cam: K(s, [[t0, cam([-0.85, 1.62, -2.9], [1.55, 1.05, -4.5], 50, 0)],
        [B['1C'], cam([-0.7, 1.58, -3.05], [1.55, 1.05, -4.5], 49, 0), 'lin']]),
      foc: [2.0, 1.05, -4.45], ap: 0.0007, sh: [1.9, 0, -4.4], light: MALAM_R,
      world: dunia(s, MEJA, { cctv: 0.97, cctvZoom: 0.55 }),
      act: [rig(s, ARMAN, poseA, [1.88, -0.085, -4.37], 1.05)] }; },
  // S1C medium reaksi: baca tanggal, lirik bingkai pernikahan 2024, bahu tegang
  '1C': (f, l, s) => { const t0 = B['1C'];
    const poseA = pz(s, [[t0, duduk(pegang(poseArman('curiga', 0.15), 'fotoBalik'))],
      [t0 + 1.8, duduk({ ...pegang(poseArman('curiga', -0.35), 'fotoBalik'), nd: 6 }), 0.6],
      [B['2A'] - 1.4, duduk({ ...pegang(poseArman('terkejut_', 0.05), 'fotoBalik'), nd: 4, cr: 10 }), 0.6]]);
    return { cam: K(s, [[t0, cam([-0.95, 1.6, -2.7], [1.5, 1.08, -4.55], 50, 0)],
        [B['2A'], cam([-0.8, 1.56, -2.85], [1.5, 1.08, -4.55], 49, 0), 'lin']]),
      foc: [1.95, 1.08, -4.45], ap: 0.0007, sh: [1.9, 0, -4.4], light: MALAM_R,
      world: dunia(s, MEJA, { cctv: 0.97, cctvZoom: 0.35 }),
      act: [rig(s, ARMAN, poseA, [1.88, -0.085, -4.37], 1.05),
        ...kartu('TIGA TAHUN LALU', s, T['01'] + 10.6, [1.35, 2.42, -5.6], 0.46, 80)] }; },

  // S2A wide establish: pintu kamar kiri, lorong, sudut monitor kanan.
  // Arman dengar langkah, berdiri, jalan ke laci menyimpan foto.
  '2A': (f, l, s) => { const t0 = B['2A'];
    const buka = E(s, t0 + 1.6, t0 + 2.2);
    const poseA = pz(s, [[t0, duduk(pegang(poseArman('terkejut_', -0.3), 'fotoBalik'))],
      [t0 + 0.9, { ...poseArman('curiga', -0.2), nd: 10 }, 0.55],
      [t0 + 1.5, jalanA(s, 'curiga', 0.45), 0.45],
      [B['2B'] - 0.7, raih(poseArman('curiga', 0.5)), 0.5]]);
    return { cam: K(s, [[t0, cam([3.05, 1.98, -2.75], [-0.55, 0.95, -6.35], 58, 0)],
        [B['2B'], cam([2.85, 1.94, -3.0], [-0.5, 0.95, -6.35], 57, 0), 'lin']]),
      foc: [0.1, 0.98, -5.6], ap: 0.0006, sh: [0.1, 0, -5.6], light: MALAM_R,
      world: dunia(s, { ...MEJA, ...pintu(buka) }, { cctv: 0.2 }),
      act: [rig(s, ARMAN, poseA, posK(s, [[t0, 1.88, -0.085, -4.37], [t0 + 1.4, 1.95, 0, -4.5],
          [B['2B'] - 0.8, 2.55, 0, -5.35], [B['2B'], 2.58, 0, -5.42]]), 1.05),
        rig(s, RINA, pegang(jalanR(s, 'tenang', 0.5), 'gelasAir'),
          posK(s, [[t0, -3.85, 0, -6.1], [t0 + 2.2, -3.15, 0, -6.05], [B['2B'], -2.35, 0, -6.35]]), 1.02)] }; },
  // S2B medium tracking Rina jalan bawa gelas ke meja makan, letakkan gelas
  '2B': (f, l, s) => { const t0 = B['2B'];
    const gelas = E(s, B['2C'] - 0.9, B['2C'] - 0.45);
    const poseR = pz(s, [[t0, pegang(jalanR(s, 'tenang', 0.5), 'gelasAir')],
      [B['2C'] - 1.0, raih(poseRina('tenang', 0.35)), 0.5]]);
    return { cam: K(s, [[t0, cam([-2.5, 1.85, -3.6], [-0.6, 0.95, -7.6], 52, 0)],
        [B['2C'], cam([-1.9, 1.8, -4.1], [0.0, 0.95, -8.1], 51, 0), 'lin']]),
      foc: [-0.4, 0.96, -7.8], ap: 0.0006, sh: [-0.4, 0, -7.8], light: MALAM_R,
      world: dunia(s, { ...MEJA, ...pintu(1),
        gelasMeja: { p: [-0.55, 0.8, -7.95], s: q(Math.max(0.001, gelas), 3) } }, { cctv: 0.2 }),
      act: [rig(s, RINA, poseR, posK(s, [[t0, -2.35, 0, -6.35], [t0 + 1.8, -1.35, 0, -7.05],
          [B['2C'] - 1.0, -0.85, 0, -7.55], [B['2C'], -0.85, 0, -7.55]]), 1.02),
        rig(s, ARMAN, { ...poseArman('tenang', -0.35), nd: 9 }, [2.58, 0, -5.42], 1.03)] }; },
  // S2C Rina berbalik jalan kembali ke kamar; Arman buka laci ambil foto lagi
  '2C': (f, l, s) => { const t0 = B['2C'];
    const buka = 1 - E(s, B['3A'] - 1.4, B['3A'] - 0.8);
    const poseR = pz(s, [[t0, { ...poseRina('tenang', -0.3), nd: 11 }],
      [t0 + 0.7, jalanR(s, 'tenang', -0.55), 0.45]]);
    const poseA = pz(s, [[t0, { ...poseArman('tenang', -0.3), nd: 9 }],
      [B['3A'] - 1.6, raih(poseArman('curiga', 0.45)), 0.55],
      [B['3A'] - 0.6, pegang(poseArman('curiga', 0.3), 'fotoBalik'), 0.5]]);
    return { cam: K(s, [[t0, cam([3.0, 1.96, -2.8], [-0.35, 0.95, -6.3], 57, 0)],
        [B['3A'], cam([2.8, 1.92, -3.05], [0.15, 0.95, -6.1], 55, 0), 'lin']]),
      foc: [0, 0.96, -6.5], ap: 0.0006, sh: [0, 0, -6.5], light: MALAM_R,
      world: dunia(s, { ...MEJA, ...pintu(Math.max(0, buka)),
        gelasMeja: { p: [-0.55, 0.8, -7.95], s: 1 } }, { cctv: 0.2 }),
      act: [rig(s, RINA, poseR, posK(s, [[t0, -0.85, 0, -7.55], [t0 + 0.7, -0.95, 0, -7.3],
          [B['3A'] - 0.9, -3.1, 0, -6.15], [B['3A'], -3.75, 0, -6.1]]), 1.02),
        rig(s, ARMAN, poseA, [2.58, 0, -5.42], 1.03)] }; },

  // S3A wide: Rina jalan dari pintu kamar ke lemari kayu, berhenti di depannya.
  // Arman mengintip: badan di balik dinding kamar, kepala+bahu terlihat di kusen.
  '3A': (f, l, s) => { const t0 = B['3A'];
    const poseR = pz(s, [[t0, jalanR(s, 'tenang', 0.5)],
      [B['3B'] - 0.8, { ...poseRina('fokus', 0.4), nd: 12 }, 0.5]]);
    return { cam: K(s, [[t0, cam([-2.7, 1.95, -3.9], [0.4, 0.98, -8.9], 54, 0)],
        [B['3B'], cam([-1.7, 1.88, -4.7], [1.3, 0.98, -9.4], 52, 0), 'lin']]),
      foc: [0.4, 0.98, -8.9], ap: 0.0006, sh: [0.4, 0, -8.8], light: MALAM_R,
      world: dunia(s, MEJA),
      act: [rig(s, RINA, poseR, posK(s, [[t0, -2.75, 0, -6.45], [t0 + 2.2, -0.5, 0, -7.25],
          [B['3B'] - 0.9, 1.95, 0, -9.35], [B['3B'], 1.98, 0, -9.42]]), 1.02),
        rig(s, ARMAN, { ...poseArman('curiga', 0.65), nd: 7, headTilt: 8 }, [-3.02, 0, -6.78], 1.0),
        ...kartu('MALAM BERIKUTNYA', s, T['03'] + 0.4, [0.2, 2.5, -9.4], 0.44, 78)] }; },
  // S3B medium side: kunci kecil dari tas, masukkan+putar, buka pintu lemari,
  // raih ke dalam, angkat kotak kayu dua tangan, bawa ke lantai
  '3B': (f, l, s) => { const t0 = B['3B'];
    const pintuL = E(s, t0 + 1.9, t0 + 2.7);
    const kotak = E(s, t0 + 3.1, t0 + 3.9);
    const poseR = pz(s, [[t0, raih(poseRina('fokus', 0.4))],
      [t0 + 1.0, pegang(poseRina('fokus', 0.45), 'kunciKecil'), 0.5],
      [t0 + 2.2, raih(poseRina('fokus', 0.4)), 0.5],
      [B['3C'] - 1.1, { ...poseRina('tenang', 0.15), nd: 14, tR: [690, 640, 1, 170, 640], tL: [420, 650, 1, 165, 652] }, 0.6]]);
    return { cam: K(s, [[t0, cam([1.15, 1.8, -6.25], [2.15, 0.92, -9.5], 50, 0)],
        [B['3C'], cam([1.25, 1.72, -6.5], [2.05, 0.85, -9.3], 49, 0), 'lin']]),
      foc: [2.1, 0.95, -9.5], ap: 0.0006, sh: [2.1, 0, -9.4], light: MALAM_R,
      world: dunia(s, { ...MEJA,
        pintuLemari: { p: [2.32, 0, -10.02], r: [0, q(-1.45 * pintuL, 3), 0], s: 1 },
        kotakKayu: { p: [2.08, 0, -8.68], r: [0, -0.3, 0], s: q(1.38 * Math.max(0.001, kotak), 3) } }),
      act: [rig(s, RINA, poseR, posK(s, [[t0, 1.98, 0, -9.42], [t0 + 3.2, 2.02, 0, -9.5],
          [B['3C'] - 0.9, 1.72, 0, -9.05], [B['3C'], 1.66, 0, -8.95]]), 1.02)] }; },
  // S3C medium/over-shoulder: Rina duduk di lantai, kotak utuh di depan,
  // buka tutup dua tangan, isi foto+gelang+surat terlihat, tatap foto
  '3C': (f, l, s) => { const t0 = B['3C'];
    const poseR = pz(s, [[t0, { ...poseRina('tenang', 0.1), nd: 14, tR: [690, 640, 1, 170, 640], tL: [420, 650, 1, 165, 652] }],
      [t0 + 1.3, duduk(raih(poseRina('tenang', 0.2))), 0.75],
      [t0 + 2.6, duduk(pegang(poseRina('tenang', -0.1), 'fotoLama')), 0.6],
      [B['4A'] - 1.0, duduk({ ...pegang(poseRina('nangis_', -0.15), 'fotoLama'), headTilt: 10, nd: 10 }), 0.8]]);
    return { cam: K(s, [[t0, cam([2.95, 1.62, -6.55], [1.72, 0.64, -8.85], 50, 0)],
        [B['4A'], cam([2.85, 1.58, -6.75], [1.72, 0.64, -8.85], 49, 0), 'lin']]),
      foc: [1.95, 0.66, -9.0], ap: 0.0007, sh: [1.95, 0, -9.0], light: MALAM_R,
      world: dunia(s, { ...MEJA, ...LEMARI_BUKA, ...KOTAK }),
      act: [rig(s, RINA, poseR, posK(s, [[t0, 1.66, 0, -8.95], [t0 + 1.2, 1.6, -0.18, -8.92],
          [B['4A'], 1.6, -0.34, -8.9]]), 1.02)] }; },

  // S4A wide ruang makan + medium tracking: Rina bawa piring dari dapur,
  // letakkan piring satu per satu di meja
  '4A': (f, l, s) => { const t0 = B['4A'];
    const poseR = pz(s, [[t0, pegang(jalanR(s, 'tenang', 0.45), 'piring')],
      [t0 + 2.3, raih(poseRina('tenang', 0.35)), 0.5],
      [t0 + 3.2, pegang(jalanR(s, 'tenang', -0.2), 'piring'), 0.45],
      [B['4B'] - 0.9, raih(poseRina('tenang', 0.3)), 0.5]]);
    return { cam: K(s, [[t0, cam([-3.0, 1.95, -4.6], [-0.2, 0.95, -8.7], 53, 0)],
        [B['4B'], cam([-2.45, 1.88, -5.0], [0.25, 0.95, -8.6], 52, 0), 'lin']]),
      foc: [-0.2, 0.95, -8.6], ap: 0.0006, sh: [-0.2, 0, -8.5], light: MALAM_R,
      world: dunia(s, { ...MEJA, ...KOTAK }),
      act: [rig(s, RINA, poseR, posK(s, [[t0, -2.15, 0, -9.35], [t0 + 2.2, -0.95, 0, -7.6],
          [t0 + 3.1, -0.95, 0, -7.6], [B['4B'] - 1.0, 0.55, 0, -7.55], [B['4B'], 0.55, 0, -7.55]]), 1.02)] }; },
  // S4B ambil foto dari kotak, jalan ke kursi ketiga, letakkan foto lembut,
  // tarik kursi sedikit ke belakang
  '4B': (f, l, s) => { const t0 = B['4B'];
    const foto = E(s, B['4C'] - 1.5, B['4C'] - 1.0);
    const tarik = E(s, B['4C'] - 0.9, B['4C'] - 0.3);
    const poseR = pz(s, [[t0, jalanR(s, 'tenang', 0.5)],
      [t0 + 1.7, duduk(raih(poseRina('tenang', 0.25))), 0.6],
      [t0 + 2.7, pegang(poseRina('tenang', 0.3), 'fotoLama'), 0.55],
      [t0 + 3.3, pegang(jalanR(s, 'tenang', 0.4), 'fotoLama'), 0.45],
      [B['4C'] - 1.6, raih(poseRina('tenang', 0.35)), 0.5]]);
    return { cam: K(s, [[t0, cam([-1.35, 1.85, -5.15], [1.15, 0.9, -8.9], 52, 0)],
        [B['4C'], cam([-0.9, 1.8, -5.45], [1.35, 0.9, -8.8], 51, 0), 'lin']]),
      foc: [1.1, 0.9, -8.8], ap: 0.0006, sh: [1.1, 0, -8.8], light: MALAM_R,
      world: dunia(s, { ...MEJA, ...KOTAK, kursiK1: { p: [-0.15, 0, -7.45], r: [0, Math.PI, 0], s: 1 },
        kursiK2: { p: [1.92 + 0.14 * tarik, 0, -8.55], r: [0, -Math.PI / 2 + 0.12, 0], s: 1 },
        fotoKursi: { p: [1.92 + 0.14 * tarik, 0.52, -8.55], r: [-0.16, -0.35, 0], s: q(Math.max(0.001, foto), 3) } }),
      act: [rig(s, RINA, poseR, posK(s, [[t0, 0.55, 0, -7.55], [t0 + 1.6, 1.6, 0, -8.75],
          [t0 + 2.6, 1.6, -0.3, -8.85], [t0 + 3.2, 1.62, 0, -8.8],
          [B['4C'] - 1.7, 1.45, 0, -8.15], [B['4C'], 1.42, 0, -8.1]]), 1.02)] }; },
  // S4C jalan ke kursi seberang, duduk natural, senyum kecil -> sedih seka air
  // mata; Arman mengintip balik dinding, kepala+bahu saja yang terlihat
  '4C': (f, l, s) => { const t0 = B['4C'];
    const poseR = pz(s, [[t0, jalanR(s, 'tenang', -0.5)],
      [t0 + 2.0, { ...poseRina('tenang', 0.55), nd: 11 }, 0.5],
      [t0 + 2.7, duduk({ ...poseRina('tenang', 0.55), headTilt: 9 }), 0.7],
      [B['5A'] - 1.8, duduk({ ...poseRina('nangis_', 0.5), headTilt: 11, tR: [700, 560, 1, 172, 612] }), 0.85],
      [B['5A'] - 0.7, duduk({ ...poseRina('nangis', 0.45), headTilt: 12, nd: 10, tR: [665, 500, 1, 168, 585] }), 0.7]]);
    return { cam: K(s, [[t0, cam([-2.15, 1.82, -5.15], [-0.25, 0.95, -8.55], 53, 0)],
        [B['5A'], cam([-1.95, 1.76, -5.4], [-0.3, 0.95, -8.55], 52, 0), 'lin']]),
      foc: [0.1, 0.95, -8.55], ap: 0.0007, sh: [0.1, 0, -8.5], light: MALAM_R,
      world: dunia(s, { ...MEJA, ...KOTAK, kursiK1: { p: [-0.15, 0, -7.45], r: [0, Math.PI, 0], s: 1 },
        kursiK2: { p: [2.06, 0, -8.55], r: [0, -Math.PI / 2 + 0.12, 0], s: 1 },
        fotoKursi: { p: [2.06, 0.52, -8.55], r: [-0.16, -0.35, 0], s: 1 } }),
      act: [rig(s, RINA, poseR, posK(s, [[t0, 1.42, 0, -8.1], [t0 + 1.9, -1.05, 0, -7.85],
          [t0 + 2.6, -1.38, 0, -8.45], [B['5A'], -1.42, -0.085, -8.55]]), 1.02),
        rig(s, ARMAN, { ...poseArman('curiga', 0.65), nd: 7, headTilt: 8 }, [-3.02, 0, -6.78], 1.0)] }; },

  // S5A medium side: Rina bangkit, jalan ke kotak, ambil surat, buka dua tangan
  '5A': (f, l, s) => { const t0 = B['5A'];
    const poseR = pz(s, [[t0, duduk(poseRina('nangis_', 0.5))],
      [t0 + 0.9, { ...poseRina('nangis_', 0.3), nd: 11 }, 0.55],
      [t0 + 1.5, jalanR(s, 'nangis_', 0.5), 0.45],
      [B['5B'] - 2.2, duduk(raih(poseRina('nangis', 0.25))), 0.65],
      [B['5B'] - 1.1, duduk(pegang(poseRina('nangis', 0.15), 'suratTua')), 0.55]]);
    return { cam: K(s, [[t0, cam([-2.05, 1.84, -5.05], [0.55, 0.92, -8.8], 54, 0)],
        [B['5B'], cam([-0.85, 1.78, -5.6], [1.35, 0.86, -8.85], 51, 0), 'lin']]),
      foc: [0.6, 0.92, -8.85], ap: 0.0006, sh: [0.6, 0, -8.8], light: MALAM_R,
      world: dunia(s, { ...MEJA, ...KOTAK, ...FOTO_KURSI,
        kursiK2: { p: [2.06, 0, -8.55], r: [0, -Math.PI / 2 + 0.12, 0], s: 1 },
        fotoKursi: { p: [2.06, 0.52, -8.55], r: [-0.16, -0.35, 0], s: 1 } }),
      act: [rig(s, RINA, poseR, posK(s, [[t0, -1.42, -0.085, -8.55], [t0 + 1.4, -1.1, 0, -7.9],
          [B['5B'] - 2.3, 1.6, 0, -8.8], [B['5B'], 1.6, -0.3, -8.88]]), 1.02),
        rig(s, ARMAN, { ...poseArman('curiga', 0.65), nd: 7, headTilt: 8 }, [-3.02, 0, -6.78], 1.0)] }; },
  // S5B over-shoulder baca surat gemetar, lipat, masukkan kotak, tutup, berdiri,
  // jalan pergi; kertas kecil terlepas jatuh gravitasi dekat kaki meja
  '5B': (f, l, s) => { const t0 = B['5B'];
    const jatuhU = clamp((s - (B['5C'] - 1.7)) / 0.85);
    const kertasY = 0.55 * (1 - jatuhU * jatuhU);
    const poseR = pz(s, [[t0, duduk(pegang(poseRina('nangis', 0.15), 'suratTua'))],
      [t0 + 2.0, duduk(raih(poseRina('nangis_', 0.2))), 0.6],
      [B['5C'] - 2.3, { ...poseRina('nangis_', -0.1), nd: 12 }, 0.65],
      [B['5C'] - 1.6, jalanR(s, 'nangis_', -0.55), 0.45]]);
    return { cam: K(s, [[t0, cam([-0.35, 1.66, -6.0], [1.7, 0.8, -8.95], 50, 0)],
        [B['5C'], cam([-0.75, 1.72, -5.65], [1.15, 0.85, -8.8], 51, 0), 'lin']]),
      foc: [1.5, 0.82, -8.9], ap: 0.0007, sh: [1.4, 0, -8.85], light: MALAM_R,
      world: dunia(s, { ...MEJA, ...KOTAK, kursiK1: { p: [-0.15, 0, -7.45], r: [0, Math.PI, 0], s: 1 },
        kursiK2: { p: [2.06, 0, -8.55], r: [0, -Math.PI / 2 + 0.12, 0], s: 1 },
        fotoKursi: { p: [2.06, 0.52, -8.55], r: [-0.16, -0.35, 0], s: 1 },
        kertasJatuh: { p: [1.18, q(kertasY, 3), -7.72], r: [0, q(jatuhU * 0.8, 3), 0], s: s < B['5C'] - 1.7 ? 0.001 : 1 } }),
      act: [rig(s, RINA, poseR, posK(s, [[t0, 1.6, -0.3, -8.88], [B['5C'] - 2.4, 1.62, -0.12, -8.85],
          [B['5C'] - 1.7, 1.35, 0, -8.35], [B['5C'] - 0.2, -0.7, 0, -7.15], [B['5C'], -1.55, 0, -6.85]]), 1.02),
        rig(s, ARMAN, { ...poseArman('curiga', 0.65), nd: 7, headTilt: 8 }, [-3.02, 0, -6.78], 1.0)] }; },
  // S5C low angle natural: Arman keluar balik dinding, dekati kertas,
  // tekuk lutut+pinggang, raih ke bawah, ambil kertas
  '5C': (f, l, s) => { const t0 = B['5C'];
    const poseA = pz(s, [[t0, jalanA(s, 'curiga', 0.55)],
      [B['6A'] - 2.0, { ...poseArman('fokus', 0.3), nd: 16, headTilt: 14, tR: [700, 700, 1, 172, 660] }, 0.7],
      [B['6A'] - 0.9, pegang(poseArman('fokus', 0.15), 'kertasJanji'), 0.55]]);
    return { cam: K(s, [[t0, cam([-1.7, 1.55, -4.9], [0.15, 0.85, -7.8], 52, 0)],
        [B['6A'], cam([-1.05, 1.48, -5.35], [0.7, 0.85, -7.75], 51, 0), 'lin']]),
      foc: [0.15, 0.85, -7.8], ap: 0.0006, sh: [0.15, 0, -7.8], light: MALAM_R,
      world: dunia(s, { ...MEJA, ...KOTAK, kursiK1: { p: [-0.15, 0, -7.45], r: [0, Math.PI, 0], s: 1 },
        kursiK2: { p: [2.06, 0, -8.55], r: [0, -Math.PI / 2 + 0.12, 0], s: 1 },
        fotoKursi: { p: [2.06, 0.52, -8.55], r: [-0.16, -0.35, 0], s: 1 },
        kertasJatuh: { p: [1.18, 0, -7.72], s: s < B['6A'] - 1.35 ? 1 : 0.001 } }),
      act: [rig(s, ARMAN, poseA, posK(s, [[t0, -2.55, 0, -6.7], [t0 + 2.0, -0.5, 0, -7.1],
          [B['6A'] - 2.1, 0.88, 0, -7.55], [B['6A'], 0.92, 0, -7.6]]), 1.05)] }; },

  // S6A medium Arman samping meja membuka kertas, mata menyusuri tulisan
  '6A': (f, l, s) => { const t0 = B['6A'];
    const poseA = pz(s, [[t0, pegang(poseArman('fokus', 0.1), 'kertasJanji')],
      [B['6B'] - 1.2, { ...pegang(poseArman('curiga', 0.0), 'kertasJanji'), nd: 9 }, 0.6]]);
    return { cam: K(s, [[t0, cam([-0.85, 1.68, -5.15], [0.92, 1.05, -7.6], 50, 0)],
        [B['6B'], cam([-0.6, 1.64, -5.4], [0.92, 1.06, -7.6], 49, 0), 'lin']]),
      foc: [0.92, 1.05, -7.6], ap: 0.0007, sh: [0.92, 0, -7.6], light: MALAM_R,
      world: dunia(s, { ...MEJA, ...KOTAK, kursiK1: { p: [-0.15, 0, -7.45], r: [0, Math.PI, 0], s: 1 },
        kursiK2: { p: [2.06, 0, -8.55], r: [0, -Math.PI / 2 + 0.12, 0], s: 1 },
        fotoKursi: { p: [2.06, 0.52, -8.55], r: [-0.16, -0.35, 0], s: 1 } }),
      act: [rig(s, ARMAN, poseA, [0.92, 0, -7.6], 1.06)] }; },
  // S6B over-shoulder insert tulisan tangan terbaca, nama hanya sebagian
  '6B': (f, l, s) => { const t0 = B['6B'];
    const poseA = pz(s, [[t0, { ...pegang(poseArman('curiga', 0.0), 'kertasJanji'), nd: 9 }],
      [B['6C'] - 1.0, { ...pegang(poseArman('terkejut_', -0.05), 'kertasJanji'), nd: 4, cr: 10 }, 0.6]]);
    return { cam: K(s, [[t0, cam([-0.75, 1.6, -5.45], [0.55, 1.12, -7.6], 49, 0)],
        [B['6C'], cam([-0.65, 1.57, -5.6], [0.55, 1.12, -7.6], 48, 0), 'lin']]),
      foc: [0.95, 1.12, -7.6], ap: 0.0007, sh: [0.92, 0, -7.6], light: MALAM_R,
      world: dunia(s, { ...MEJA, ...KOTAK, kursiK1: { p: [-0.15, 0, -7.45], r: [0, Math.PI, 0], s: 1 },
        kursiK2: { p: [2.06, 0, -8.55], r: [0, -Math.PI / 2 + 0.12, 0], s: 1 },
        fotoKursi: { p: [2.06, 0.52, -8.55], r: [-0.16, -0.35, 0], s: 1 } }),
      act: [rig(s, ARMAN, poseA, [0.92, 0, -7.6], 1.06)] }; },
  // S6C medium badan atas utuh: tangan turun perlahan, kepala berputar ke kamar,
  // dolly backward terkendali, cut to black cliffhanger
  '6C': (f, l, s) => { const t0 = B['6C'];
    const poseA = pz(s, [[t0, { ...pegang(poseArman('terkejut_', -0.05), 'kertasJanji'), nd: 4, cr: 10 }],
      [t0 + 1.9, { ...poseArman('curiga', -0.6), nd: 8, tR: [655, 700, 1, 160, 660] }, 0.85]]);
    return { cam: K(s, [[t0, cam([-0.55, 1.66, -5.3], [0.85, 1.08, -7.7], 49, 0)],
        [TOTAL_S - 3.2, cam([-1.35, 1.9, -4.15], [0.35, 1.02, -8.1], 53, 0), 'io'],
        [TOTAL_S, cam([-1.35, 1.9, -4.15], [0.35, 1.02, -8.1], 53, 0), 'lin']]),
      foc: [0.6, 1.02, -7.9], ap: 0.0007, sh: [0.6, 0, -7.9], light: MALAM_R,
      world: dunia(s, { ...MEJA, ...KOTAK, kursiK1: { p: [-0.15, 0, -7.45], r: [0, Math.PI, 0], s: 1 },
        kursiK2: { p: [2.06, 0, -8.55], r: [0, -Math.PI / 2 + 0.12, 0], s: 1 },
        fotoKursi: { p: [2.06, 0.52, -8.55], r: [-0.16, -0.35, 0], s: 1 } }),
      act: [rig(s, ARMAN, poseA, [0.92, 0, -7.6], 1.06),
        ...(s > TOTAL_S - 3.1 ? [X('fxGelap2', {}, [0.35, 1.62, -8.7],
          0.56 * Math.min(pop(s, TOTAL_S - 3.1, 0.45, 1.12), 1.02), { order: 8 })] : [])] }; },
};
const LAIN = {
  THUMB: () => ({ cam: cam([-2.3, 1.95, -4.9], [0.35, 1.0, -8.6], 53, 0), foc: [0.1, 0.98, -8.5], ap: 0.0007, hand: 0,
    sh: [0.15, 0, -8.4], light: MALAM_R,
    world: dunia(2, { ...MEJA, ...KOTAK, ...FOTO_KURSI }),
    act: [rig(2, ARMAN, { ...pegang(poseArman('terkejut_', -0.4), 'kertasJanji'), blink: 0 }, [1.05, 0, -7.2], 1.08),
      rig(2, RINA, { ...duduk(poseRina('tenang', 0.5)), blink: 0, headTilt: 9 }, [-1.42, -0.085, -8.55], 1.02)] }),
  ARMAN: (f, l, s) => ({ cam: cam([0.1, 1.5, -3.4], [0.1, 1.05, -6.4], 44, 0), foc: [0.1, 1.05, -6.4], ap: 0.001, hand: 0,
    sh: [0.1, 0, -6.4], light: MALAM_R, world: dunia(2, MEJA),
    act: [rig(2, ARMAN, { ...poseArman('curiga', 0.2), blink: 0 }, [0.1, 0, -6.4], 1.05)] }),
  RINA: (f, l, s) => ({ cam: cam([0.1, 1.5, -3.4], [0.1, 1.05, -6.4], 44, 0), foc: [0.1, 1.05, -6.4], ap: 0.001, hand: 0,
    sh: [0.1, 0, -6.4], light: MALAM_R, world: dunia(2, MEJA),
    act: [rig(2, RINA, { ...poseRina('tenang', -0.2), blink: 0 }, [0.1, 0, -6.4], 1.03)] }),
};
export const { SHOTS, shotAt, camAt, dofAt, lightFor, actorsAt, worldAt } =
  film({ TOTAL, ST, TR: {}, N, cahaya: MALAM_R, lain: LAIN });
