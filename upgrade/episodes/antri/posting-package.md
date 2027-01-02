# Posting Package — Satu Kota Antri di Belakang Gue! 😱🧍

Status: **DISETUJUI Achmad 2 Jan 2027 — siap dijadwalkan** slot kosong pertama Selasa 5 Jan 2027 06.30 WIB. YouTube saja (@CeritaKotaMamad), bukan Instagram. Verifikasi Scheduled Studio live sebelum upload, satu salinan.

## Judul
Satu Kota Antri di Belakang Gue! 😱🧍

## Deskripsi
Pagi-pagi gue jalan di gang, eh satu kota antri rapi di belakang gue. Gue belok, semua belok. Gue lari ke warung, antriannya tetap nempel. Ternyata ada stiker "NOMOR SATU" sisa loket kelurahan nempel di punggung hoodie gue — warga kira gue loket berjalan. Stikernya gue pindah ke kucing oranye… dan antriannya jadi lingkaran.

Kalau kalian yang ditempel stiker nomor satu, kalian tempel ke siapa? Tulis di komentar ya!

#CeritaKotaMamad #AnimasiLucu #CeritaLucu #Shorts #Antrian #KucingOranye

## Tag
cerita kota mamad, animasi lucu, cerita lucu indonesia, antri, antrian panjang, kucing oranye, loket kelurahan, warung, gang, komedi absurd, shorts indonesia, mamad

## Pengaturan upload
- Platform: YouTube saja (@CeritaKotaMamad)
- Audience: **Not made for kids**
- Bahasa: Indonesian
- Kategori: Entertainment
- Komentar: On
- Jadwal target: **Selasa 5 Jan 2027 06.30 WIB** (slot kosong pertama setelah Ep55-57; verifikasi Scheduled live, jangan geser stok)

## Ringkasan naskah / QC
- Format: narasi orang pertama "gue", deadpan, standalone tuntas (bukan Bagian 1).
- Hook premis di beat 1: "Pagi ini satu kota antri rapi banget di belakang gue."
- 17 beat, 160 kata. Alur gang → warung → stiker NOMOR SATU → tempel ke kucing → antrian jadi lingkaran (punchline deadpan).
- Tiap beat menyebut hal visual di gang/warung dengan crowd antri (ibu-ibu, satpam, penjual bakso, anak bawa bangku, kucing oranye paling belakang, etalase warung).
- Tertawa wajah saja (beat 9 & 17), narasi tanpa lip-sync.
- Tema baru, tidak mengulang daftar tema terpakai.

## Ringkasan audio (terukur)
- VO: `avocado_v2:vg_id_m21`, bahasa `id`, per beat di `voice-lines/01.mp3`–`17.mp3`.
- Pace awal speed default 100: 72,12 dtk VO ≈ 133 wpm (terlalu lambat) → diregenerasi `--speed 115`.
- Hasil terukur (ffprobe): VO total 62,826 dtk, 160 kata = **152,8 wpm** (VO saja); dengan jeda antar beat 0,12 dtk total timing 64,746 dtk = 148,3 wpm. Durasi dalam target 60–66 dtk.
- Soundtrack: `audio/soundtrack.wav`, 48 kHz stereo, 65,146 dtk (total timing + ekor 0,4 dtk).
- Musik: lofi loop Ep54 di volume 0,14 (−17 dB) + sidechain ducking dari VO (threshold 0,03, ratio 8), fade-out di ekor.
- Loudness terukur (ffmpeg loudnorm): integrated **−18,41 LUFS**, true peak **−1,45 dBTP**, LRA 8,10 LU.
- Timing kata-per-kata di `timing.json` (estimasi bobot suku kata, kata persis sama dengan naskah).

## SFX (pada kata yang menyebut bunyinya)
| SFX | Kata pemicu | Waktu (dtk) |
|---|---|---|
| police_whistle | prit | 11,484 |
| cat_meow | meong | 20,094 |
| car_horn | tin | 24,567 |
| laugh_small | haha | 31,047 |
| pop | pop | 42,447 |
| bite_crunch | kriuk | 56,065 |
| group_laugh | hahaha | 62,616 |

## File hasil render (master produksi 720-internal, disetujui)
- Master: `out/episode-antri-master.mp4` — 1080×1920, 64,73 dtk, 95 MB. Render GitHub Actions upgrade-render.yml run #1 sukses 5m43d, 10 shard, internal 720×1280 upscale lanczos, QC headPenetrations 0/cameraClips 0 (`out/qc-report-720.json`, contact sheet `out/contact-sheet-720.jpg`).
- Lite: `out/episode-antri-lite.mp4` — 360×640, 64,73 dtk, 2,7 MB (≤3 MB).
- Contact sheet: `out/contact-sheet.jpg`; motion strip jalan: `out/motion-strip-jalan.jpg`.
- QC: `out/qc-report.json` — 972 sampel, headPenetrations **0**, minHeadClearance 0,736 unit, heroHeadTopMax 5,555, elemen di atas kepala terendah 6,27, cameraClips 0, crowdMoved 9, shadowContactMax 0, maxStanceFootSpeed 1,326 u/s (tanpa issue foot-sliding), framing 0,242–0,968 (40 issue framing = cutaway antrian saat Mamad di luar frame, disengaja), stickerHandDist 0,30, eatHandHeadDist 0,266.
- Render: 1.942 frame 540×960, wall total ±33,4 menit lokal satu proses (terputus restart runtime di frame 526, dilanjutkan resume skip-existing), ±1,03 dtk/frame. Benchmark `out/benchmark.json`.
- Status jadwal: **disetujui Achmad, target Selasa 5 Jan 2027 06.30 WIB**; catat link setelah Scheduled terverifikasi satu salinan.
