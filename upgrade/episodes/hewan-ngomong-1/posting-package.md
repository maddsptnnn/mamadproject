# Posting Package — Kucing Ini Nagih Ikan ke Gue! 😱🐱 (Bagian 1)

Status: **siap dijadwalkan** slot target Sabtu 9 Jan 2027 12.30 WIB. YouTube saja (@CeritaKotaMamad), bukan Instagram. Arc "Kota yang Semua Hewannya Bisa Ngomong" (3 bagian). Verifikasi Scheduled Studio live sebelum upload, satu salinan, jangan geser stok terjadwal.

## Judul
Kucing Ini Nagih Ikan ke Gue! 😱🐱 (Bagian 1)

## Deskripsi
Pagi-pagi kucing gang nagih ikan ke gue. Ayam protes dibangunkan, anjing satpam menagih tulang, burung mengeluh sarangnya digeser jemuran. Semua hewan di kota gue bisa bicara, dan isinya mengeluh semua. Pas antre di loket pengaduan, kucingnya bilang mau membongkar rahasia gang.

Kalau hewan peliharaan kalian tiba-tiba bisa bicara, kira-kira dia bakal mengeluh apa? Tulis di komentar ya!

#CeritaKotaMamad #AnimasiLucu #CeritaLucu #Shorts #HewanBicara #Kucing

## Tag
cerita kota mamad, animasi lucu, cerita lucu indonesia, hewan bisa bicara, kucing nagih ikan, ayam protes, komedi absurd, shorts indonesia, mamad

## Pengaturan upload
- Platform: YouTube saja (@CeritaKotaMamad)
- Audience: **Not made for kids**
- Bahasa: Indonesian
- Kategori: Entertainment
- Komentar: On
- Jadwal target: **Sabtu 9 Jan 2027 12.30 WIB**

## Ringkasan naskah / QC
- Format: narasi orang pertama "gue" deadpan, arc hewan bicara 3 bagian.
- Hook beat 1 kucing nagih ikan; ayam/anjing/burung mengeluh dan menagih; antre loket pengaduan hewan; cliffhanger kucing mau membongkar rahasia gang.
- 17 beat, 158 kata, durasi timing 62.061 dtk.
- Dialog hewan tampil sebagai gelembung teks + mulut/paruh hewan bergerak hanya pada dialog kutipan; narasi tanpa lip-sync. Tertawa wajah saja, caption kata-per-kata.
- Mamad hoodie oranye #f06423, jeans #2b3a55, sepatu putih, rambut messy hitam; bangunan gang lebih tinggi dari tokoh; crowd warga hidup bergerak.
- QC render: lihat `out/qc-report.json` (headPenetrations 0, cameraClips 0 wajib).

## Ringkasan audio (terukur)
- VO: `avocado_v2:vg_id_m21`, bahasa `id`, per beat di `voice-lines/01.mp3`–`17.mp3`, speed 124.
- VO total 60.14 dtk = **157.6 wpm** (VO saja); dengan jeda antar beat 0,12 dtk total 62.06 dtk = 152.8 wpm.
- Soundtrack: `audio/soundtrack.mp3.b64` (lofi loop orisinal + ducking mengikuti VO, loudnorm -18 LUFS target), ekor fade-out 0,4 dtk.
- Timing kata-per-kata di `timing.json` (estimasi bobot suku kata, kata persis sama dengan naskah).

## SFX (pada kata yang menyebut bunyinya)
| SFX | Kata pemicu | Waktu (dtk) |
|---|---|---|
| cat_meow | meong | 1.421 |
| rooster_crow | kokok | 7.441 |
| dog_bark | gonggong | 11.132 |
| bird_chirp | cuit-cuit | 15.340 |
| laugh_small | haha | 23.111 |
| thud_big | duk | 38.618 |

Catatan SFX: cat_meow/laugh_small/police_whistle/bite_crunch/thud_big dari sfx-kit template; rooster_crow/dog_bark/bird_chirp sintesis prosedural orisinal (kit tidak punya bunyi ayam/anjing/burung).

## File hasil render
- Master: `out/master.mp4` (1080x1920), Lite: `out/lite.mp4` (360x640, ≤3 MB), contact sheet `out/contact-sheet.jpg`, QC `out/qc-report.json`.
- Render GitHub Actions upgrade-render: TBD
