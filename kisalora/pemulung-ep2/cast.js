// cast.js: gambar khusus Warung Sebelah (adaptasi sheet terkunci ke gaya kartun garis tebal Kisalora).
// Mamad: topi navy, kaos mustard, celana gelap, sneakers putih. Ibu Lastri: sanggul rendah uban,
// blus terracotta motif, apron cream (bawaan mesin), rok batik gelap.

/** Kaos mustard Mamad: saku dada + garis bawah, tanpa tulisan. */
HOOK.kaosMamad = (p, x, o) => {
  if (!o.back) { p.poly(rrect(x + 34, 596, x + 78, 644, 7), mul(o.cloth, [0.8, 0.72, 0.62]), 6); p.stroke([[x + 34, 612], [x + 78, 612]], 4, mul(o.cloth, [0.62, 0.56, 0.58])); }
  p.poly([[x - 104, 742], [x + 104, 742], [x + 104, 762], [x - 104, 762]], mul(o.cloth, [0.72, 0.64, 0.6]), 0);
  krah(p, x, o, mul(o.cloth, [0.66, 0.6, 0.66]));
};
/** Blus terracotta Ibu: motif bunga kecil cream (apron cream digambar mesin di atasnya). */
HOOK.blusIbu = (p, x, o) => {
  for (let i = 0; i < 7; i++) for (let k = 0; k < 5; k++) {
    const a = x - 84 + i * 28 + (k % 2) * 14, b = 556 + k * 46;
    for (let n = 0; n < 4; n++) p.ell(a + 5 * Math.cos(n * 1.57), b + 5 * Math.sin(n * 1.57), 3.6, 3.6, "rgba(255,236,205,.6)", 0);
    p.ell(a, b, 2.4, 2.4, "rgba(255,214,140,.8)", 0);
  }
  krah(p, x, o, mul(o.cloth, [0.66, 0.58, 0.62]));
};
/** Sanggul rendah di tengkuk (h0, di balik kepala) dengan helai uban. */
HOOK.sanggulRendah = (p, x, hc, o) => {
  const C = o.hair || "#57463e", q = ellPts(x, hc + 108, 62, 46);
  p.gradFill(q, C, mul(C, [0.6, 0.58, 0.66]), DEF_LIGHT);
  p.clip(q, () => { for (const [a, b, c, d] of [[-46, 84, 30, 128], [-30, 76, 44, 116], [-52, 102, 18, 140], [8, 74, 52, 104]])
    p.stroke(curve([x + a, hc + b], [x + (a + c) / 2, hc + (b + d) / 2 - 14], [x + c, hc + d], 8), 5, "rgba(216,210,200,.75)"); });
  p.poly([...q, q[0]], null, 11);
  p.ell(x + 40, hc + 82, 9, 9, "#ffd23a", 5);
};
/** Rok batik gelap Ibu sampai mata kaki + sandal; menggantikan kaki (mid). */
HOOK.batikRok = (p, x, o) => {
  const q = [[x - 96, 700], [x + 96, 700], ...curve([x + 104, 790], [x + 112, 870], [x + 104, 934], 8),
             ...curve([x + 52, 946], [x - 52, 946], [x - 104, 934], 8), ...curve([x - 112, 870], [x - 104, 790], [x - 96, 700], 6)];
  p.gradFill(q, "#4a2f2a", "#33201e", DEF_LIGHT);
  p.clip(q, () => {
    for (let i = 0; i < 6; i++) for (let k = 0; k < 5; k++) {
      const a = x - 82 + i * 33 + (k % 2) * 16, b = 736 + k * 46;
      p.ell(a, b, 7, 10, "rgba(232,196,140,.55)", 0); p.ell(a, b, 3, 4.5, "rgba(255,240,210,.7)", 0);
    }
    for (const a of [-64, 0, 64]) p.stroke(curve([x + a, 706], [x + a * 1.12, 830], [x + a * 1.08, 940], 8), 5, "rgba(20,12,12,.5)");
  });
  p.poly([...q, q[0]], null, 11);
  p.poly([[x - 98, 696], [x + 98, 696], [x + 98, 722], [x - 98, 722]], "#5c3a30", 8);
  for (const s of [-1, 1]) { p.ell(x + s * 46, 958, 34, 15, "#8a5a34", 8); p.stroke([[x + s * 46 - 14, 950], [x + s * 46, 940], [x + s * 46 + 14, 950]], 6, "#6a4226"); }
};
/** Ekspresi: marah menunjuk (alis turun, mulut tegas), tenang Ibu. */
FACE.marah = { eye: ["dot", "dot"], brow: [7, -7], mouth: "teeth" };
FACE.tenang = { eye: ["lid", "lid"], brow: [-3, -3], mouth: "smile" };
for (const n of ["marah", "tenang"]) FACE[n + "_"] = { ...FACE[n], mouth: "-" };

/** Sendok sayur Ibu: gagang turun ke panci, mangkuk sendok di bawah tangan. */
HOOK.sendokSayur = (p, x, y, s, o) => {
  p.stroke([[x + 8, y - 6], [x - 52, y + 66]], 19); p.stroke([[x + 8, y - 6], [x - 52, y + 66]], 8, "#c9d3e6");
  p.ell(x - 66, y + 82, 27, 19, "#d7dee9", 8); p.ell(x - 66, y + 78, 19, 11, "#f2b83a", 0);
};

/** Rompi cokelat Pak Tua di atas kemeja biru muda. */
HOOK.rompiTua = (p, x, o) => {
  if (!o.back) {
    for (const s of [-1, 1]) p.poly([[x + s * 108, 556], [x + s * 30, 556], [x + s * 44, 762], [x + s * 108, 762]], "#7a5230", 9);
    p.poly([[x - 108, 742], [x + 108, 742], [x + 108, 762], [x - 108, 762]], "#654226", 0);
    for (const y of [620, 676]) p.ell(x - 52, y, 7, 7, "#e8c898", 4);
  } else p.poly([[x - 108, 556], [x + 108, 556], [x + 108, 762], [x - 108, 762]], "#7a5230", 9);
};
/** Tongkat kayu Pak Tua, gagang melengkung di titik tangan. */
HOOK.tongkat = (p, x, y, s, o) => {
  p.stroke(curve([x - 6 * s, y + 6], [x - 34 * s, y - 44], [x + 16 * s, y - 52], 10), 20);
  p.stroke(curve([x - 6 * s, y + 6], [x - 34 * s, y - 44], [x + 16 * s, y - 52], 10), 9, "#a9743f");
  p.stroke([[x, y], [x + 26 * s, y + 300]], 20); p.stroke([[x, y], [x + 26 * s, y + 300]], 9, "#a9743f");
  p.ell(x + 27 * s, y + 304, 13, 9, "#6a4226", 6);
};
/** Mangkuk soto di tangan: kuah kuning, telur, daun bawang, uap kecil. */
HOOK.mangkukSoto = (p, x, y, s, o) => {
  const q = [...curve([x - 92, y - 18], [x - 78, y + 58], [x, y + 66], 8), ...curve([x, y + 66], [x + 78, y + 58], [x + 92, y - 18], 8)];
  p.gradFill(q, "#fffaf0", "#e4d8c2", DEF_LIGHT); p.poly([...q, q[0]], null, 11);
  p.ell(x, y - 18, 92, 24, "#f2b83a", 10);
  p.ell(x - 34, y - 24, 26, 13, "#fff6e0", 6); p.ell(x - 34, y - 25, 11, 7, "#f5a623", 0);
  for (const [a, b] of [[18, -30], [44, -18], [2, -12], [62, -28]]) p.ell(x + a, y + b, 7, 4, "#3f9f5a", 0);
  p.stroke([[x + 30, y - 30], [x + 86, y - 92]], 13); p.stroke([[x + 30, y - 30], [x + 86, y - 92]], 6, "#c9d3e6");
  for (const a of [-38, 6]) p.stroke(curve([x + a, y - 52], [x + a - 14, y - 86], [x + a + 4, y - 116], 8), 7, "rgba(255,255,255,.75)");
};
/** Kartu kata kunci serial: papan krem, teks besar, tanda lisensi kecil. */
export const fxKartu = (p, o = {}) => {
  withT(p, 500, 500, o.r ?? -2, 1, 1, () => {
    p.poly(rrect(90, 356, 910, 644, 46), o.bg || "#fff3d6", 20);
    p.poly(rrect(122, 388, 878, 612, 32), null, 10);
    txt(p, o.t || "", 500, 486, o.z || 168, o.c || "#c9342c", 0, 0);
  });
};
/** Kartu BERSAMBUNG kuning besar. */
export const fxBersambung = (p, o = {}) => {
  withT(p, 500, 500, -2, 1, 1, () => {
    p.poly(rrect(60, 330, 940, 670, 50), "#ffd92e", 24);
    txt(p, "BERSAMBUNG", 500, 478, 130, "#14101c", 0, 0);
    txt(p, o.t2 || "PART 3 SEGERA", 500, 600, 62, "#c9342c", 0, 0);
  });
};
FACE.curiga = { eye: ["slit", "slit"], brow: [6, 6], mouth: "dash" };
FACE.curiga_ = { ...FACE.curiga, mouth: "-" };
FACE.terkejut = { eye: ["shock", "shock"], brow: [-9, -9], mouth: "O" };
FACE.terkejut_ = { ...FACE.terkejut, mouth: "-" };
for (const n of ["ramah", "oh", "bingung", "santai", "stern", "kepo", "kagum", "fokus", "neutral"])
  if (FACE[n] && !FACE[n + "_"]) FACE[n + "_"] = { ...FACE[n], mouth: "-" };

/** Ponsel di tangan: layar terang berisi siluet video viral + tanda lisensi kecil. */
HOOK.ponsel = (p, x, y, s, o) => {
  p.poly(rrect(x - 52, y - 150, x + 52, y + 30, 16), "#22242c", 10);
  p.poly(rrect(x - 42, y - 138, x + 42, y + 16, 10), "#bfe3f2", 0);
  p.ell(x, y - 88, 26, 30, "#e2a878", 5); p.poly([[x - 30, y - 18], [x + 30, y - 18], [x + 22, y - 52], [x - 22, y - 52]], "#c65a3a", 5);
  p.poly([[x - 12, y - 118], [x - 12, y - 92], [x + 14, y - 105]], "#c9342c", 4);
};
/** Bon belanja kertas di tangan: garis tulisan + nama RUDI + tanda lisensi kecil. */
HOOK.bon = (p, x, y, s, o) => {
  p.poly([[x - 58, y - 170], [x + 58, y - 158], [x + 50, y + 34], [x - 50, y + 22]], "#fffaf0", 9);
  for (let i = 0; i < 4; i++) p.stroke([[x - 38, y - 128 + i * 30], [x + 36 - (i % 2) * 18, y - 124 + i * 30]], 6, "rgba(90,90,110,.65)");
  txt(p, "RUDI", x, y + 4, 44, "#c9342c", 0, 0);
};

/** Buku biru Ibu di tangan: sampul RESEP IBU terbaca + tanda lisensi. */
HOOK.bukuBiru = (p, x, y, s, o) => {
  p.poly(rrect(x - 78, y - 190, x + 78, y + 30, 14), "#2456a8", 10);
  p.poly(rrect(x - 58, y - 168, x + 58, y - 88, 8), "#fff3d6", 6);
  txt(p, "RESEP", x, y - 140, 40, "#8a4a2c", 0, 0); txt(p, "IBU", x, y - 104, 36, "#8a4a2c", 0, 0);
  for (let i = 0; i < 3; i++) p.stroke([[x - 52, y - 62 + i * 26], [x + 52, y - 62 + i * 26]], 6, "rgba(255,243,214,.75)");
};
/** Buku kosong sama persis: sampul biru polos, halaman kosong terlihat. */
HOOK.bukuKosong = (p, x, y, s, o) => {
  p.poly(rrect(x - 78, y - 190, x + 78, y + 30, 14), "#2456a8", 10);
  p.poly(rrect(x - 62, y - 174, x + 62, y + 14, 8), "#fffaf0", 6);
  txt(p, "KOSONG", x, y - 96, 34, "rgba(120,120,140,.8)", 0, 0);
};
/** Halaman paling belakang: cap warung + tanda tangan Bapak + tanggal, terbaca. */
HOOK.halamanCap = (p, x, y, s, o) => {
  p.poly(rrect(x - 92, y - 210, x + 92, y + 40, 12), "#fff8e8", 10);
  for (let i = 0; i < 4; i++) p.stroke([[x - 68, y - 176 + i * 30], [x + 68 - (i % 2) * 26, y - 176 + i * 30]], 6, "rgba(70,80,120,.6)");
  p.ell(x - 34, y - 34, 44, 44, "rgba(201,52,44,.16)", 7);
  txt(p, "WARUNG", x - 34, y - 48, 21, "#c9342c", 0, 0); txt(p, "LASTRI", x - 34, y - 24, 21, "#c9342c", 0, 0);
  p.stroke(curve([x + 6, y - 52], [x + 34, y - 78], [x + 58, y - 44], 10), 6, "#24355e");
  p.stroke(curve([x + 12, y - 38], [x + 40, y - 60], [x + 72, y - 34], 10), 5, "#24355e");
  txt(p, "12-03-2006", x + 34, y - 2, 25, "#24355e", 0, 0);
};
/** HP berdering: nama PAK BRAM besar di layar. */
HOOK.hpBram = (p, x, y, s, o) => {
  p.poly(rrect(x - 72, y - 215, x + 72, y + 42, 18), "#22242c", 10);
  p.poly(rrect(x - 60, y - 201, x + 60, y + 28, 12), "#2b3550", 0);
  p.ell(x, y - 118, 27, 27, "#8a97b8", 5);
  txt(p, "PAK", x, y - 88, 42, "#ffffff", 0, 0); txt(p, "BRAM", x, y - 48, 42, "#ffd92e", 0, 0);
  p.ell(x, y + 2, 15, 15, "#3f9f5a", 5);
  for (const s of [-1, 1]) for (let i = 0; i < 2; i++)
    p.stroke(curve([x + s * (66 + i * 16), y - 150], [x + s * (82 + i * 16), y - 110], [x + s * (66 + i * 16), y - 70], 8), 6, "#ffd92e");
};
/** HP merekam: titik merah REC + buku biru di layar. */
HOOK.hpRekam = (p, x, y, s, o) => {
  p.poly(rrect(x - 58, y - 175, x + 58, y + 35, 16), "#22242c", 10);
  p.poly(rrect(x - 48, y - 163, x + 48, y + 23, 10), "#f6e8cc", 0);
  p.ell(x - 30, y - 146, 10, 10, "#e0342c", 4); txt(p, "REC", x + 8, y - 146, 26, "#e0342c", 0, 0);
  p.poly(rrect(x - 30, y - 118, x + 30, y - 34, 8), "#2456a8", 6);
  txt(p, "RESEP IBU", x, y - 76, 19, "#fff3d6", 0, 0);
};
/** HP komentar viral berbalik: gelembung komentar + hati. */
HOOK.hpKomentar = (p, x, y, s, o) => {
  p.poly(rrect(x - 58, y - 175, x + 58, y + 35, 16), "#22242c", 10);
  p.poly(rrect(x - 48, y - 163, x + 48, y + 23, 10), "#ffffff", 0);
  for (let i = 0; i < 3; i++) { p.poly(rrect(x - 40, y - 152 + i * 52, x + 40, y - 114 + i * 52, 12), i === 1 ? "#ffe9ec" : "#eef3fb", 4);
    p.ell(x - 26, y - 133 + i * 52, 9, 9, ["#3f9f5a", "#c95a7a", "#4a8fd0"][i], 3);
    p.stroke([[x - 10, y - 138 + i * 52], [x + 30, y - 138 + i * 52]], 6, "rgba(70,80,110,.65)");
    p.stroke([[x - 10, y - 124 + i * 52], [x + 18, y - 124 + i * 52]], 6, "rgba(70,80,110,.45)"); }
};
/** Kertas pengumuman lomba kuliner kota. */
HOOK.kertasLomba = (p, x, y, s, o) => {
  p.poly(rrect(x - 84, y - 195, x + 84, y + 35, 12), "#fff3d6", 10);
  txt(p, "LOMBA", x, y - 158, 42, "#c9342c", 0, 0);
  txt(p, "KULINER", x, y - 116, 40, "#c9342c", 0, 0);
  txt(p, "KOTA", x, y - 76, 42, "#c9342c", 0, 0);
  p.ell(x, y - 30, 24, 24, "#f2b83a", 6); txt(p, "1", x, y - 30, 30, "#8a4a2c", 0, 0);
};

/** Amplop modal/utang dari Pak Bram di tangan Rudi. */
HOOK.amplopUtang = (p, x, y, s, o) => {
  p.poly(rrect(x - 92, y - 120, x + 92, y + 28, 10), "#f6e3b8", 9);
  p.poly([[x - 92, y - 120], [x + 92, y - 120], [x, y - 34]], "#e8cf96", 7);
  txt(p, "MODAL", x, y - 58, 34, "#8a4a2c", 0, 0);
  txt(p, "PAK BRAM", x, y - 16, 30, "#c9342c", 0, 0);
};

/** Buku biru terbungkus kain batik, diikat tali; sampul tidak terlihat (Part 4). */
HOOK.bukuBungkus = (p, x, y, s, o) => {
  p.poly(rrect(x - 84, y - 196, x + 84, y + 34, 16), "#7a4a6a", 10);
  for (let i = 0; i < 5; i++) for (let k = 0; k < 6; k++)
    p.ell(x - 62 + i * 31, y - 168 + k * 34, 8, 11, "rgba(242,201,138,.55)", 0);
  p.stroke([[x - 84, y - 82], [x + 84, y - 82]], 13, "#e8cf96");
  p.stroke([[x, y - 196], [x, y + 34]], 13, "#e8cf96");
  p.ell(x, y - 82, 17, 15, "#c9342c", 7);
};
/** Daftar bahan di tangan Rudi: kertas bergaris + judul BAHAN. */
HOOK.daftarBahan = (p, x, y, s, o) => {
  p.poly([[x - 66, y - 178], [x + 66, y - 166], [x + 58, y + 36], [x - 58, y + 24]], "#fffaf0", 9);
  txt(p, "BAHAN", x, y - 138, 38, "#2f8f5a", 0, 0);
  for (let i = 0; i < 4; i++) { p.stroke([[x - 44, y - 104 + i * 32], [x + 40 - (i % 2) * 20, y - 100 + i * 32]], 6, "rgba(90,90,110,.65)");
    p.stroke([[x - 52, y - 112 + i * 32], [x - 44, y - 102 + i * 32], [x - 34, y - 118 + i * 32]], 5, "#3f9f5a"); }
};
/** Sendok cicip juri: sendok kecil di tangan, kuah kuning. */
HOOK.sendokCicip = (p, x, y, s, o) => {
  p.stroke([[x, y], [x + 58, y - 96]], 15); p.stroke([[x, y], [x + 58, y - 96]], 7, "#c9d3e6");
  p.ell(x + 72, y - 112, 30, 20, "#d7dee9", 8); p.ell(x + 72, y - 116, 21, 12, "#f2b83a", 0);
};
/** Mikrofon panitia di tangan. */
HOOK.mikrofon = (p, x, y, s, o) => {
  p.stroke([[x, y + 30], [x + 34, y - 78]], 24); p.stroke([[x, y + 30], [x + 34, y - 78]], 13, "#2b2e38");
  p.ell(x + 42, y - 104, 34, 38, "#3a3f4e", 8);
  for (let i = 0; i < 3; i++) p.stroke([[x + 16, y - 118 + i * 16], [x + 68, y - 112 + i * 16]], 5, "rgba(200,210,230,.6)");
  p.ell(x + 30, y - 62, 13, 10, "#c9342c", 5);
};
/** Jas gelap Pak Bram + kemeja putih + dasi merah (bx). */
HOOK.jasBram = (p, x, o) => {
  if (!o.back) {
    p.poly([[x - 42, 540], [x + 42, 540], [x + 30, 762], [x - 30, 762]], "#f6f2e8", 0);
    for (const s of [-1, 1]) p.poly([[x + s * 108, 540], [x + s * 38, 540], [x + s * 52, 640], [x + s * 34, 762], [x + s * 108, 762]], "#2e3448", 9);
    p.poly([[x - 13, 548], [x + 13, 548], [x + 8, 700], [x, 736], [x - 8, 700]], "#c9342c", 6);
    p.ell(x - 74, 606, 12, 10, "#f2c98a", 5);
  } else p.poly([[x - 108, 540], [x + 108, 540], [x + 108, 762], [x - 108, 762]], "#2e3448", 9);
};
/** Blazer biru panitia + kemeja + lencana (bx). */
HOOK.blazerPanitia = (p, x, o) => {
  if (!o.back) {
    p.poly([[x - 40, 540], [x + 40, 540], [x + 28, 762], [x - 28, 762]], "#fffaf0", 0);
    for (const s of [-1, 1]) p.poly([[x + s * 108, 540], [x + s * 36, 540], [x + s * 50, 640], [x + s * 32, 762], [x + s * 108, 762]], "#2456a8", 9);
    p.ell(x + 68, 600, 17, 17, "#f2b83a", 6); txt(p, "JURI", x + 68, 600, 15, "#8a4a2c", 0, 0);
  } else p.poly([[x - 108, 540], [x + 108, 540], [x + 108, 762], [x - 108, 762]], "#2456a8", 9);
};
/** Celemek putih juri di atas kemeja krem (bx). */
HOOK.celemekJuri = (p, x, o) => {
  if (!o.back) {
    p.poly([[x - 66, 566], [x + 66, 566], [x + 84, 762], [x - 84, 762]], "#fffaf0", 9);
    p.stroke([[x - 66, 566], [x - 30, 532]], 12, "#e4d8c2"); p.stroke([[x + 66, 566], [x + 30, 532]], 12, "#e4d8c2");
    p.poly(rrect(x - 40, 668, x + 40, 736, 8), "#f0e6d2", 6);
    p.ell(x, 612, 15, 15, "#c9342c", 5);
  } else p.poly([[x - 108, 540], [x + 108, 540], [x + 108, 762], [x - 108, 762]], "#e8dcc4", 9);
};

/** Piring makan di tangan Rina/Arman: piring putih + nasi + lauk, sendok. */
HOOK.piring = (p, x, y, s, o) => {
  p.ell(x, y - 6, 104, 34, "#e8e2d2", 10);
  p.ell(x, y - 12, 88, 27, "#fffaf0", 6);
  p.ell(x - 30, y - 20, 34, 15, "#ffffff", 5);
  p.ell(x + 34, y - 16, 26, 12, "#c97a3a", 5);
  p.ell(x + 8, y - 26, 18, 9, "#7bab4c", 4);
  p.stroke([[x + 52, y - 24], [x + 104, y - 84]], 11); p.stroke([[x + 52, y - 24], [x + 104, y - 84]], 5, "#c9d3e6");
  p.ell(x + 108, y - 90, 13, 8, "#dbe4f2", 5);
};
/** Foto lama di tangan: bingkai cokelat, sosok buram tak terbaca (misteri), tanda lisensi. */
HOOK.fotoLama = (p, x, y, s, o) => {
  p.poly(rrect(x - 70, y - 196, x + 70, y + 34, 10), "#8a6a4a", 10);
  p.poly(rrect(x - 56, y - 182, x + 56, y + 8, 6), "#d8cbb2", 5);
  p.ell(x, y - 128, 30, 36, "rgba(90,80,95,.55)", 0);
  p.poly([[x - 40, y - 8], [x + 40, y - 8], [x + 26, y - 74], [x - 26, y - 74]], "rgba(90,80,95,.5)", 0);
  for (let i = 0; i < 5; i++) p.stroke([[x - 52, y - 170 + i * 34], [x + 52, y - 176 + i * 34]], 9, "rgba(240,232,214,.45)");
};
/** Kamera kecil tersembunyi di tangan Arman: lensa + titik merah. */
HOOK.kameraKecil = (p, x, y, s, o) => {
  p.poly(rrect(x - 62, y - 118, x + 62, y + 22, 14), "#22242c", 10);
  p.ell(x, y - 48, 34, 34, "#3a4a66", 8); p.ell(x, y - 48, 19, 19, "#101820", 5);
  p.ell(x - 7, y - 56, 6, 6, "#bfe3f2", 0);
  p.ell(x + 42, y - 96, 8, 8, "#ff3a2a", 4);
};
/** Kartu layar gelap cliffhanger: pertanyaan + BERSAMBUNG PART 2. */
export const fxGelap = (p, o = {}) => {
  p.poly(rrect(40, 300, 960, 700, 40), "#14101c", 0);
  txt(p, "SIAPA SEBENARNYA", 500, 430, 92, "#fff3d6", 0, 0);
  txt(p, "ORANG DI FOTO ITU?", 500, 532, 92, "#fff3d6", 0, 0);
  txt(p, "BERSAMBUNG — PART 2", 500, 640, 58, "#ffd92e", 0, 0);
};
/** Belakang foto lama: tanggal tiga tahun lalu terbaca. */
HOOK.fotoBalik = (p, x, y, s, o) => {
  p.poly(rrect(x - 78, y - 205, x + 78, y + 34, 10), "#efe6d2", 10);
  for (let i = 0; i < 3; i++) p.stroke([[x - 54, y - 160 + i * 34], [x + 54 - (i % 2) * 22, y - 160 + i * 34]], 6, "rgba(90,80,110,.55)");
  txt(p, "12-03-2023", x, y - 38, 40, "#c9342c", 0, 0);
};
/** Surat tua menguning di tangan. */
HOOK.suratTua = (p, x, y, s, o) => {
  p.poly([[x - 72, y - 190], [x + 72, y - 178], [x + 64, y + 34], [x - 64, y + 24]], "#e8d9ae", 9);
  for (let i = 0; i < 5; i++) p.stroke([[x - 48, y - 140 + i * 30], [x + 48 - (i % 2) * 20, y - 140 + i * 30]], 6, "rgba(100,80,50,.6)");
};
/** Kertas kecil janji: tulisan terbaca, nama hanya sebagian. */
HOOK.kertasJanji = (p, x, y, s, o) => {
  p.poly(rrect(x - 96, y - 200, x + 96, y + 36, 10), "#fffaf0", 10);
  txt(p, "JANGAN", x, y - 152, 42, "#2a2438", 0, 0);
  txt(p, "LUPAKAN", x, y - 108, 42, "#2a2438", 0, 0);
  txt(p, "JANJIKU.", x, y - 64, 42, "#c9342c", 0, 0);
  txt(p, "— R...", x - 30, y - 16, 38, "#2a2438", 0, 0);
};
/** Gelas air di tangan. */
HOOK.gelasAir = (p, x, y, s, o) => {
  p.poly([[x - 34, y - 120], [x + 34, y - 120], [x + 27, y + 28], [x - 27, y + 28]], "rgba(190,220,240,.85)", 8);
  p.poly([[x - 30, y - 88], [x + 30, y - 88], [x + 27, y + 24], [x - 27, y + 24]], "rgba(120,180,230,.8)", 0);
};
/** Kunci kecil di tangan. */
HOOK.kunciKecil = (p, x, y, s, o) => {
  p.ell(x, y - 92, 26, 26, null, 10); p.stroke([[x, y - 66], [x, y + 26]], 11, "#c9a23a");
  p.stroke([[x, y - 6], [x + 30, y - 6]], 10, "#c9a23a"); p.stroke([[x, y + 22], [x + 26, y + 22]], 10, "#c9a23a");
};
/** Kartu layar gelap Part 2. */
export const fxGelap2 = (p, o = {}) => {
  p.poly(rrect(40, 300, 960, 700, 40), "#14101c", 0);
  txt(p, "SIAPA SEBENARNYA", 500, 430, 92, "#fff3d6", 0, 0);
  txt(p, "PRIA ITU?", 500, 532, 92, "#fff3d6", 0, 0);
  txt(p, "BERSAMBUNG — PART 3", 500, 640, 58, "#ffd92e", 0, 0);
};
/** Kaos cokelat kusam Raka: tambalan + robekan kecil di lengan, tanpa tulisan. */
HOOK.kaosRaka = (p, x, o) => {
  if (!o.back) { p.poly(rrect(x - 70, 610, x - 22, 656, 6), mul(o.cloth, [0.78, 0.7, 0.6]), 5);
    p.stroke([[x - 70, 633], [x - 22, 633]], 3, mul(o.cloth, [0.6, 0.55, 0.55])); }
  p.poly([[x - 104, 742], [x + 104, 742], [x + 104, 762], [x - 104, 762]], mul(o.cloth, [0.7, 0.62, 0.58]), 0);
  krah(p, x, o, mul(o.cloth, [0.64, 0.58, 0.64]));
};
/** Botol ajaib di tangan: kaca, cairan biru bercahaya, tutup perak, tulisan terbaca. */
HOOK.botolAjaib = (p, x, y, s, o) => {
  p.poly(rrect(x - 52, y - 210, x + 52, y + 30, 26), "rgba(190,225,245,.55)", 10);
  p.poly(rrect(x - 42, y - 150, x + 42, y + 20, 18), o.kosong ? "rgba(160,200,230,.25)" : "rgba(40,140,255,.85)", 0);
  if (!o.kosong) { p.ell(x - 16, y - 110, 12, 30, "rgba(190,235,255,.9)", 0); p.ell(x + 18, y - 60, 8, 18, "rgba(190,235,255,.7)", 0); }
  p.poly(rrect(x - 26, y - 252, x + 26, y - 204, 8), "#c9ced6", 9);
  if (o.bp) { p.ell(x, y - 6, 34 + 26 * o.bp, 20 + 14 * o.bp, `rgba(70,170,255,${0.5 * o.bp})`, 0);
    p.ell(x, y - 10, 20, 13, `rgba(170,225,255,${0.85 * o.bp})`, 0); }
  p.poly(rrect(x - 50, y - 140, x + 50, y - 8, 8), "#fff6e0", 6);
  txt(p, "AIR PENGABUL", x, y - 116, 17, "#1c4a7a", 0, 0);
  txt(p, "SATU KEINGINAN", x, y - 88, 16, "#1c4a7a", 0, 0);
  p.stroke([[x - 40, y - 66], [x + 40, y - 66]], 3, "rgba(28,74,122,.45)");
  txt(p, "SATU KEINGINAN,", x, y - 48, 14, "#8a2c1c", 0, 0);
  txt(p, "SATU HARI", x, y - 24, 17, "#8a2c1c", 0, 0);
};
/** Koin receh di telapak tangan. */
HOOK.koin = (p, x, y, s, o) => {
  for (const [dx, dy] of [[-34, -8], [0, -22], [34, -6], [-16, 14], [20, 16]]) {
    p.ell(x + dx, y + dy, 26, 26, "#e8c85a", 8); p.ell(x + dx, y + dy, 16, 16, "#f4dc8a", 4); }
};
FACE.lelah = { eye: ["lid", "lid"], brow: [5, 5], mouth: "frown" };
FACE.sedih = { eye: ["lid", "lid"], brow: [-7, -7], mouth: "frown" };
FACE.harap = { eye: ["dot", "dot"], brow: [-6, -6], mouth: "smile" };
for (const n of ["lelah", "sedih", "harap"]) FACE[n + "_"] = { ...FACE[n], mouth: "-" };
/** Kartu akhir Episode 2: besar, terbaca penuh, tanpa tanda. */
export const fxAkhir = (p, o = {}) => {
  p.poly(rrect(24, 250, 976, 750, 44), "#101828", 0);
  p.poly(rrect(52, 278, 948, 722, 34), null, 8);
  txt(p, "BESOK HARGA", 500, 372, 104, "#fff3d6", 0, 0);
  txt(p, "KEMBALI NORMAL.", 500, 478, 92, "#fff3d6", 0, 0);
  txt(p, "APA YANG AKAN RAKA", 500, 592, 76, "#ffd92e", 0, 0);
  txt(p, "LAKUKAN MALAM INI?", 500, 678, 76, "#ffd92e", 0, 0);
};

/** Celana panjang lusuh + sandal jepit terbaca (sol putih, tali hijau, jari kaki).
    Berdiri/jalan memakai o.step; duduk memakai varian .duduk. */
const sandalKaki = (p, u, v, s, o) => { const K = o.skin || "#e8c8a8", G_ = "#2fa35a";
  p.poly(rrect(u - 48, v - 14, u + 48, v + 4, 8), "#fff6e6", 9);
  p.stroke([[u - 42, v + 1], [u + 42, v + 1]], 6, G_);
  p.poly([...curve([u - 38, v - 14], [u - 38, v - 52], [u - 14, v - 66], 8),
    ...curve([u + 14, v - 66], [u + 38, v - 52], [u + 38, v - 14], 8)], K, 10);
  [[-27, 13], [-8, 10], [9, 9.5], [25, 9]].forEach(([a, r]) => p.ell(u + (s > 0 ? a : -a), v - 18, r, r, K, 6));
  const t = u + (s > 0 ? -17 : 17);
  for (const [w, c] of [[19, INK], [10, G_]]) {
    p.stroke(curve([t, v - 22], [u - 22, v - 40], [u - 36, v - 40], 7), w, c);
    p.stroke(curve([t, v - 22], [u + 18, v - 44], [u + 36, v - 40], 7), w, c); } };
HOOK.panjangSandal = (p, x, o) => { if (o.sit) return HOOK.panjangSandal.duduk(p, x, o); const cr = o.cr || 0;
  for (const s of [-1, 1]) { const up = o.step === undefined ? 0 :
      Math.max(0, Math.sin(o.step + (s > 0 ? Math.PI : 0))) * 54, u = x + s * 43, v = 978 - up;
    const ayun = o.step === undefined ? 0 : Math.cos(o.step + (s > 0 ? Math.PI : 0)) * 34;
    limb(p, [x + s * 34, 742], [u + ayun * 0.4, 856 - up * 0.55], [u, v - 58], 46, o.pant, 10);
    sandalKaki(p, u, v, s, o);
    const y = 912 - up;
    p.poly([[u - 28, y], [u + 28, y], [u + 29, y + 26], [u - 29, y + 26]], o.pant, 9);
    p.poly([[u - 21, y - 10], [u + 21, y - 10], [u + 21, y + 8], [u - 21, y + 8]], o.pant, 0);
    p.stroke([[u - 23, y + 15], [u + 23, y + 15]], 4, mul(o.pant, [0.74, 0.7, 0.78])); }
  if (!o.back) for (const s of [-1, 1])
    p.stroke(curve([x + s * 58, 768 + cr], [x + s * 50, 790 + cr], [x + s * 34, 796 + cr], 6), 5,
      mul(o.pant, [0.66, 0.62, 0.72])); };
HOOK.panjangSandal.duduk = (p, x, o) => { const gl = mul(o.pant, [0.74, 0.7, 0.8]);
  if (o.back) { for (const s of [-1, 1]) limb(p, [x + s * 44, 770], null, [x + s * 52, 880], 44, o.pant, 10); return; }
  for (const s of [-1, 1]) { const ay = (o.ay || 0) * (s > 0 ? 1 : -1), kx = x + s * 46, ky = 806,
      fx = x + s * 50 + ay * 0.5, fy = 936 - Math.abs(ay) * 0.3;
    limb(p, [kx, ky], null, [fx, fy - 30], 42, o.pant, 10);
    p.poly([[fx - 27, fy - 46], [fx + 27, fy - 46], [fx + 29, fy - 20], [fx - 29, fy - 20]], o.pant, 9);
    p.stroke([[fx - 22, fy - 31], [fx + 22, fy - 31]], 4, gl);
    sandalKaki(p, fx, fy, s, o); }
  for (const s of [-1, 1]) { const kx = x + s * 45; p.ell(kx, 786, 44, 40, o.pant, 10);
    p.gradFill(ellPts(kx, 786, 40, 36), mix(o.pant, "#ffffff", 0.12), gl, DEF_LIGHT); } };

/** Menangis sambil tersenyum (air mata otomatis karena nama diawali nangis). */
FACE.nangisSenyum = { eye: ["lid", "lid"], brow: [-7, -7], mouth: "smile" };
FACE.nangisSenyum_ = { ...FACE.nangisSenyum, mouth: "-" };

/** Kantong plastik kecil kosong di tangan. */
HOOK.kantongKecil = (p, x, y, s, o) => {
  p.poly([...curve([x - 34, y - 6], [x - 52, y + 78], [x - 30, y + 128], 8),
    ...curve([x + 30, y + 128], [x + 52, y + 78], [x + 34, y - 6], 8),
    ...curve([x + 12, y - 26], [x - 12, y - 26], [x - 34, y - 6], 6)], "rgba(235,242,245,.88)", 8);
  p.stroke(curve([x - 20, y + 18], [x - 26, y + 70], [x - 14, y + 112], 7), 5, "rgba(120,150,165,.6)");
  p.stroke(curve([x + 18, y + 14], [x + 26, y + 66], [x + 16, y + 108], 7), 5, "rgba(120,150,165,.5)"); };
/** Karung beras di bahu/tangan kuli. */
HOOK.karungBeras = (p, x, y, s, o) => {
  p.poly([...curve([x - 86, y - 30], [x - 96, y - 150], [x - 40, y - 196], 8),
    ...curve([x + 44, y - 200], [x + 96, y - 150], [x + 86, y - 30], 8),
    ...curve([x + 40, y + 6], [x - 40, y + 6], [x - 86, y - 30], 8)], "#e8dcc0", 10);
  p.poly(rrect(x - 34, y - 158, x + 34, y - 96, 8), "#fff6e0", 6);
  txt(p, "BERAS", x, y - 127, 34, "#8a4a2c", 0, 0);
  p.stroke(curve([x - 60, y - 60], [x, y - 44], [x + 60, y - 60], 8), 5, "rgba(140,110,70,.55)"); };
/** Dus minyak goreng di tangan kuli. */
HOOK.dusMinyak = (p, x, y, s, o) => {
  p.poly(rrect(x - 88, y - 168, x + 88, y + 10, 10), "#c8a878", 10);
  p.stroke([[x, y - 168], [x, y + 10]], 7, "rgba(120,86,48,.7)");
  p.poly(rrect(x - 62, y - 132, x + 62, y - 52, 8), "#fff6e0", 6);
  txt(p, "MINYAK", x, y - 106, 36, "#8a4a2c", 0, 0);
  txt(p, "GORENG", x, y - 70, 32, "#8a4a2c", 0, 0); };
/** Sekarung botol bekas diserahkan (botol menyembul di atas). */
HOOK.karungBotol = (p, x, y, s, o) => {
  for (const [dx, c, r] of [[-46, "#bfe0ee", -0.25], [-8, "#c8e8c8", 0.05], [34, "#f2e2b8", 0.3], [62, "#e8c8d8", 0.45]])
    withT(p, x + dx, y - 150, r * 57, 1, 1, () => { p.poly(rrect(x + dx - 17, y - 238, x + dx + 17, y - 142, 12), c, 7);
      p.poly(rrect(x + dx - 9, y - 262, x + dx + 9, y - 232, 5), "#8a929c", 6); });
  p.poly([...curve([x - 92, y - 16], [x - 100, y - 128], [x - 52, y - 168], 8),
    ...curve([x + 56, y - 172], [x + 100, y - 128], [x + 92, y - 16], 8),
    ...curve([x + 44, y + 14], [x - 44, y + 14], [x - 92, y - 16], 8)], "#a89878", 10);
  p.stroke(curve([x - 70, y - 70], [x, y - 54], [x + 70, y - 70], 8), 5, "rgba(90,74,50,.55)"); };
/** Sepiring nasi, telur, daging + sendok, uap naik. Di tangan kiri saat makan. */
HOOK.piringMakan = (p, x, y, s, o) => {
  for (const dx of [-38, 6, 44])
    p.stroke(curve([x + dx, y - 64], [x + dx - 13, y - 98], [x + dx + 4, y - 130], 8), 7, "rgba(255,255,255,.8)");
  p.ell(x, y - 4, 112, 36, "#e8e2d2", 10);
  p.ell(x, y - 11, 96, 29, "#fffaf0", 6);
  p.ell(x - 38, y - 22, 40, 18, "#ffffff", 5);
  p.ell(x + 8, y - 28, 30, 15, "#fff6e0", 5); p.ell(x + 8, y - 29, 14, 8, "#f5a623", 0);
  p.ell(x + 52, y - 18, 32, 15, "#a85a34", 5); p.ell(x + 44, y - 24, 16, 8, "#c97a3a", 0);
  p.ell(x - 6, y - 12, 20, 9, "#7bab4c", 4); };
/** Sendok makan di tangan kanan. */
HOOK.sendokMakan = (p, x, y, s, o) => {
  p.stroke([[x - 6, y + 8], [x + 44, y - 62]], 13); p.stroke([[x - 6, y + 8], [x + 44, y - 62]], 6, "#c9d3e6");
  p.ell(x + 56, y - 74, 27, 18, "#d7dee9", 8); p.ell(x + 56, y - 78, 18, 10, "#ffffff", 0); };
