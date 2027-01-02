# Posting Package — Janji Pantun Gue Ditagih! (Bagian 2) 😱🧾

Status: **siap dijadwalkan** slot target Rabu 6 Jan 2027 18.30 WIB. YouTube saja (@CeritaKotaMamad), bukan Instagram. Verifikasi Scheduled Studio live sebelum upload, satu salinan. Arc "Kota yang Semua Orang Bicara Pakai Pantun".

## Judul
Janji Pantun Gue Ditagih! (Bagian 2) 😱🧾

## Deskripsi
Pengumuman toa manggil gue ke balai warga. Antrian, satpam, sampai pengendara motor semua ngomong pakai pantun. Gue kepleset berima janji traktir semua, warga langsung nagih, dan gue malah nambah janji masak buat se-RT. Malamnya toa bunyi lagi, suaranya mirip suara gue sendiri.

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
- Jadwal target: **Rabu 6 Jan 2027 18.30 WIB** (verifikasi Scheduled live, jangan geser stok)

## Ringkasan naskah / QC
- Format: narasi orang pertama "gue" deadpan, 17 beat, 157 kata, durasi 62.94 dtk.
- Eskalasi antrian/satpam/pengumuman pantun; Mamad kepleset rima bikin janji absurd (traktir semua + masak se-RT) yang ditagih warga; cliffhanger suara toa mirip Mamad.
- Pantun warga tampil sebagai gelembung teks; lip-sync hanya dialog kutipan singkat, narasi tanpa lip-sync. Tertawa wajah saja.
- Mamad hoodie oranye #f06423, jeans #2b3a55, sepatu putih, rambut messy hitam; bangunan tinggi, crowd hidup bervariasi.
- QC lokal + Actions: lihat `out/qc-report.json` (headPenetrations dan cameraClips wajib 0).

## Ringkasan audio (terukur)
- VO: `avocado_v2:vg_id_m21`, bahasa `id`, speed 115, per beat di `voice-lines/`.
- VO 61.02 dtk = 154.4 wpm (VO saja); total timing 62.94 dtk = 149.7 wpm dengan jeda 0,12 dtk.
- Soundtrack: lofi loop volume 0,14 + sidechain ducking dari VO (threshold 0,03, ratio 8), fade-out ekor 0,4 dtk, `audio/soundtrack.mp3` (+ `.b64` untuk render).
- Caption kata-per-kata di `timing.json` (estimasi bobot suku kata).

## SFX (pada kata pemicu)
| SFX | Waktu (dtk) |
|---|---|
| police_whistle | 8.31 |
| car_horn | 13.66 |
| group_laugh | 28.05 |
| cat_meow | 37.15 |
| ting | 57.87 |

## File hasil render
- Master: `out/master.mp4` (1080x1920), Lite: `out/lite.mp4` (<=3MB), Contact sheet: `out/contact-sheet.jpg`, QC: `out/qc-report.json`.
- Render: GitHub Actions upgrade-render (10 shard, internal 720x1280, upscale lanczos). GitHub Actions run #9 (53277825061) sukses.
