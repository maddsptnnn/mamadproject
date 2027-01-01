// Kunci motor tua di tangan Mamad: ring + batang + gigi, emas kusam.
HOOK.kunciMamad = (p, x, y, s) => { const g = '#d9a441', d = '#8a6420';
  p.arc(x, y + 26, 20, 20, 0, 360, 13, g); p.arc(x, y + 26, 20, 20, 0, 360, 4, d);
  p.stroke([[x, y + 44], [x + 4 * s, y + 118]], 13, g);
  p.stroke([[x + 4 * s, y + 96], [x + 30 * s, y + 96]], 11, g);
  p.stroke([[x + 4 * s, y + 118], [x + 26 * s, y + 118]], 11, g); };
