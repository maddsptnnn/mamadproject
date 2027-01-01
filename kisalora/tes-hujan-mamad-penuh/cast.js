// HP di tangan Mamad, layar menghadap kamera: chat perpisahan terbaca.
const hpBentuk = (p, x, y, layar) => {
  p.poly(rrect(x - 88, y - 158, x + 88, y + 158, 22), '#171a24', 12);
  p.poly(rrect(x - 76, y - 146, x + 76, y + 146, 16), layar, 0);
  p.ell(x, y - 132, 7, 7, '#39415a', 0);
};
HOOK.hpGelap = (p, x, y) => { hpBentuk(p, x, y - 40, '#232b42');
  p.ell(x - 30, y - 120, 26, 60, 'rgba(160,190,255,.18)', 0, 0, 360, -24); };
HOOK.hpChat = (p, x, y, s, o) => { const u = o.chat ?? 1; hpBentuk(p, x, y - 40, '#eef3f8');
  p.poly(rrect(x - 76, y - 186, x + 76, y - 138, 10), '#22355e', 0);
  txt(p, '22.58', x, y - 162, 30, '#ffffff', 0, 0);
  const gelembung = (yy, teks, w) => { p.poly(rrect(x - 66, yy - 30, x - 66 + w, yy + 30, 16), '#ffffff', 5);
    teks.forEach((t, i) => txt(p, t, x - 66 + w / 2, yy + (i - (teks.length - 1) / 2) * 30, 25, '#1d2436', 0, 0)); };
  if (u > 0.05) gelembung(y - 96, ['Mad,', 'maaf ya...'], 124);
  if (u > 0.45) gelembung(y - 22, ['aku harus', 'pergi malam', 'ini'], 130);
  if (u > 0.8) gelembung(y + 58, ['jaga dirimu', 'baik-baik'], 130);
  p.poly(rrect(x - 60, y + 96, x + 60, y + 128, 16), '#d7e2ee', 4);
  txt(p, 'Ketik pesan', x, y + 112, 24, '#7c8aa0', 0, 0); };
// Liontin bintang emas di genggaman: rantai melengkung + bintang.
HOOK.bintangMamad = (p, x, y) => { const g = '#e3aa3a', d = '#8a6420';
  p.stroke(curve([x - 6, y - 190], [x + 26, y - 96], [x + 4, y - 34], 14), 7, g);
  p.stroke(curve([x + 64, y - 176], [x + 34, y - 96], [x + 8, y - 34], 14), 7, g);
  const bintang = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 30 : 68;
    bintang.push([x + 4 + r * Math.cos(a), y + 26 + r * Math.sin(a)]); }
  p.poly(bintang, g, 10); p.ell(x - 12, y + 4, 12, 18, 'rgba(255,255,255,.55)', 0, 0, 360, -24);
  p.arc(x + 4, y - 40, 13, 13, 0, 360, 8, d); };
