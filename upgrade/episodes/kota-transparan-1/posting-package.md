# Posting Package — Semua Dinding Kota Jadi Transparan! 😱👀 (Bagian 1)

Status: **siap dijadwalkan** slot target Sabtu 16 Jan 2027 12.30 WIB. YouTube saja (@CeritaKotaMamad), bukan Instagram. Arc "Kota yang Semua Bendanya Jadi Transparan" (3 bagian). Belum diupload/dijadwalkan oleh produksi; parent yang menjadwalkan. Verifikasi Scheduled Studio live sebelum upload, satu salinan, jangan geser stok terjadwal.

## Judul
Semua Dinding Kota Jadi Transparan! 😱👀 (Bagian 1)

## Deskripsi
Pagi ini semua dinding kota tiba-tiba jadi transparan di mata gue. Celengan ayam Ibu Sari kelihatan isinya, kue rahasia di lemari warung ketahuan, kunci hilang ketemu nyangkut di dalam sofa, senter satpam ternyata tidur di tasnya sendiri. Warga langsung antre minta gue jadi detektif barang hilang. Terus kardus tersegel di gang bergerak sendiri dan bunyi meong dari dalam.

Kalau kalian bisa lihat isi semua benda sehari, barang hilang apa yang pertama kalian cari? Tulis di komentar ya!

#CeritaKotaMamad #AnimasiLucu #CeritaLucu #Shorts #KotaTransparan #KomediAbsurd

## Tag
cerita kota mamad, animasi lucu, cerita lucu indonesia, kota transparan, dinding transparan, detektif gang, barang hilang, kunci di sofa, celengan ayam, kardus meong, komedi absurd, shorts indonesia, mamad

## Pengaturan upload
- Platform: YouTube saja (@CeritaKotaMamad)
- Audience: **Not made for kids**
- Bahasa: Indonesian
- Kategori: Entertainment
- Komentar: On
- Jadwal target: **Sabtu 16 Jan 2027 12.30 WIB**

## Ringkasan naskah / QC
- Format: narasi orang pertama "gue" deadpan, arc kota transparan 3 bagian.
- Hook dinding kota transparan; celengan ayam berisi koin, kue rahasia lemari warung, kunci nyangkut di bantalan sofa, senter di tas satpam; Mamad jadi detektif barang hilang; cliffhanger kardus tersegel bergerak + meong dari dalam.
- 17 beat, 164 kata, durasi timing 63.510 dtk.
- Visual transparansi: cangkang benda semi-transparan cyan + isi opak terang + garis tepi cyan, interior cutaway (dinding transparan, karpet, jendela, foto, jam, lampu) tetap terbaca, frame tidak kosong/kabur. Kacamata rontgen mainan rim cyan nempel di wajah Mamad sejak B1 (clue reveal B3).
- Tertawa wajah saja, narasi tanpa lip-sync (gelembung dialog kutipan anak gang saja), caption kata-per-kata, ekspresi per beat + close-up punchline.
- Mamad hoodie oranye #f06423, jeans #2b3a55, sepatu putih, rambut messy hitam; bangunan gang lebih tinggi dari tokoh; crowd warga hidup bergerak, foot planting.
- QC render: headPenetrations 0, cameraClips 0, issueCount 0, framing 0.393–0.509, crowdMoved 7, maxStanceFootSpeed 0.133, maxFootFloat 0 (out/qc-report.json).
- Blackdetect master: 1 frame hitam artefak shard di t=25,400 dtk (frame 762) ditemukan di master+lite, diperbaiki freeze frame normal sebelumnya (761) via re-encode frame, audio stream-copy identik (MD5 stream audio sama dengan backup), durasi 63,488 dtk (selisih 0,012 dtk dari 63,500), backup out/master-blackframe-backup.mp4; verifikasi ulang blackdetect (d=0.03:pix_th=0.10) master+lite bersih, lite dikompres ulang video 120k (audio copy) jadi 1,5 MB.

## Ringkasan audio (terukur)
- VO: `avocado_v2:vg_id_m21`, bahasa `id`, per beat di `voice-lines/01.mp3`–`17.mp3`, speed 124.
- VO total 60.691 dtk = **162.1 wpm** (VO saja); dengan jeda antar beat 0,12 dtk = 157.2 wpm.
- Soundtrack: `audio/soundtrack.mp3.b64` (lofi loop orisinal + ducking mengikuti VO, loudnorm -18 LUFS target), ekor fade-out 0,9 dtk.
- Timing kata-per-kata di `timing.json` (estimasi bobot suku kata, kata persis sama dengan naskah).

## SFX (pada kata yang menyebut bunyinya)
| SFX | Kata pemicu | Waktu (dtk) |
|---|---|---|
| coin | koin | 6.095 |
| ding | teriak | 29.957 |
| jingle | kuncinya | 38.140 |
| laugh_small | haha | 51.868 |
| rustle | bergerak | 57.532 |
| cat_meow | meong | 60.241 |

Catatan SFX: semua bunyi sintesis prosedural orisinal (koin/jingle/click/pop/ding/laugh_small/cat_meow/whistle/cough/rustle).

## File hasil render
- Master: `out/master.mp4` (1080x1920), Lite: `out/lite.mp4` (360x640, ≤3 MB), contact sheet `out/contact-sheet.jpg`, QC `out/qc-report.json`.
- Render GitHub Actions upgrade-render: GitHub Actions upgrade-render #51 run 53305282593 sukses, 10 shard, internal 720x1280 upscale lanczos master 1080x1920, lite 360x640 ≤3 MB.
