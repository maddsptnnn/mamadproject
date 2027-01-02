# Posting Package — Semua Bicara Pantun! (Bagian 1) 😱🎤

Status: **siap dijadwalkan** slot target Rabu 6 Jan 2027 12.30 WIB. YouTube saja (@CeritaKotaMamad), bukan Instagram. Verifikasi Scheduled Studio live sebelum upload, satu salinan. Arc "Kota yang Semua Orang Bicara Pakai Pantun".

## Judul
Semua Bicara Pantun! (Bagian 1) 😱🎤

## Deskripsi
Pagi-pagi satu kota gue cuma bisa bicara pakai pantun. Ibu-ibu nyapa berima, Bu Lastri jawab pantun, pesanan nasi ayam gue berubah jadi bayam, terus sate, terus duku. Pas gue kira selesai, toa gang bunyi dan pantun terakhirnya nyebut nama gue tiga kali.

Kalau kalian yang cuma bisa bicara pantun sehari, pesanan sarapan kalian bakal jadi apa? Tulis di komentar ya!

#CeritaKotaMamad #AnimasiLucu #CeritaLucu #Shorts #Pantun #KomediAbsurd

## Tag
cerita kota mamad, animasi lucu, cerita lucu indonesia, pantun, kota pantun, warung, gang, toa, pak rt, komedi absurd, shorts indonesia, mamad

## Pengaturan upload
- Platform: YouTube saja (@CeritaKotaMamad)
- Audience: **Not made for kids**
- Bahasa: Indonesian
- Kategori: Entertainment
- Komentar: On
- Jadwal target: **Rabu 6 Jan 2027 12.30 WIB** (verifikasi Scheduled live, jangan geser stok)

## Ringkasan naskah / QC
- Format: narasi orang pertama "gue" deadpan, 17 beat, 157 kata, durasi 61.96 dtk.
- Hook beat 1 kota bicara pantun; warung Bu Lastri, pesanan salah gara-gara rima (ayam→bayam, teh→sate, pantun duku); cliffhanger toa menyebut nama Mamad.
- Pantun warga tampil sebagai gelembung teks; lip-sync hanya dialog kutipan singkat, narasi tanpa lip-sync. Tertawa wajah saja.
- Mamad hoodie oranye #f06423, jeans #2b3a55, sepatu putih, rambut messy hitam; bangunan tinggi, crowd hidup bervariasi.
- QC lokal + Actions: lihat `out/qc-report.json` (headPenetrations dan cameraClips wajib 0).

## Ringkasan audio (terukur)
- VO: `avocado_v2:vg_id_m21`, bahasa `id`, speed 115, per beat di `voice-lines/`.
- VO 60.05 dtk = 156.9 wpm (VO saja); total timing 61.96 dtk = 152.0 wpm dengan jeda 0,12 dtk.
- Soundtrack: lofi loop volume 0,14 + sidechain ducking dari VO (threshold 0,03, ratio 8), fade-out ekor 0,4 dtk, `audio/soundtrack.mp3` (+ `.b64` untuk render).
- Caption kata-per-kata di `timing.json` (estimasi bobot suku kata).

## SFX (pada kata pemicu)
| SFX | Waktu (dtk) |
|---|---|
| bite_crunch | 6.00 |
| bite_crunch | 53.52 |
| ting | 55.43 |

## File hasil render
- Master: `out/master.mp4` (1080x1920), Lite: `out/lite.mp4` (<=3MB), Contact sheet: `out/contact-sheet.jpg`, QC: `out/qc-report.json`.
- Render: GitHub Actions upgrade-render (10 shard, internal 720x1280, upscale lanczos). GitHub Actions run #12 (53279356086) sukses, render ulang setelah fix gelembung toa; run awal #8 juga sukses.
