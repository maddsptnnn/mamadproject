// Mamad diterjemahkan ke gaya karakter referensi: proporsi chibi kepala besar,
// wajah bulat lebar, outline tebal, cel-shading, ekspresi minimalis.
// Identitas terkunci tetap: topi navy, kaus mustard, celana gelap, sneakers putih.
export const PROFIL = { nama: 'Mamad', prompt: 'Mamad: topi navy, kaus mustard, celana gelap, sneakers putih, desain terkunci',
  sifat: 'Tenang, menyimpan sedih.', ciri: ['topi navy', 'kaus mustard', 'kepala besar chibi wajah bulat lebar'] };
HOOK.kaosMamad = (p, x, o) => {
  if (!o.back) { p.poly(rrect(x + 34, 596, x + 78, 644, 7), mul(o.cloth, [0.8, 0.72, 0.62]), 6); p.stroke([[x + 34, 612], [x + 78, 612]], 4, mul(o.cloth, [0.62, 0.56, 0.58])); }
  p.poly([[x - 104, 742], [x + 104, 742], [x + 104, 762], [x - 104, 762]], mul(o.cloth, [0.72, 0.64, 0.6]), 0);
  krah(p, x, o, mul(o.cloth, [0.66, 0.6, 0.66]));
};
HOOK.topiMamad = (p, x, hc, o) => { HOOK.topiBis(p, x, hc, o);
  const f = (o.facing || 0) * 13; p.ell(x + f, hc - 112, 21, 21, '#e8a91c', 7);
  p.ell(x + f, hc - 112, 8, 8, '#22355e', 0); };
HOOK.topiMamadB = (p, x, hc, o) => { HOOK.topiBisB(p, x, hc, o); };
export const UTAMA = { cloth: '#e8a91c', pant: '#2e3448', skin: '#eec39a', hat: 'none',
  h1: 'topiMamad', hb: 'topiMamadB', topi: '#22355e', lidah: '#182747', hair: '#2a2230',
  bx: 'kaosMamad', lengan: 'pendek', mid: 'panjangKets', ks: ['#f7f4ee', '#ffffff', '#22355e'], seed: 3 };
