# Posting Package — Gue Hampir Bersin, Satu Gang Panik! 😱🤧 (Bagian 2)

Status: **siap dijadwalkan** slot target Selasa 12 Jan 2027 18.30 WIB. YouTube saja (@CeritaKotaMamad), bukan Instagram. Arc "Kota yang Semua Orang Harus Berbisik" (3 bagian). Belum diupload/dijadwalkan oleh produksi; parent yang menjadwalkan. Verifikasi Scheduled Studio live sebelum upload, satu salinan, jangan geser stok terjadwal.

## Judul
Gue Hampir Bersin, Satu Gang Panik! 😱🤧 (Bagian 2)

## Deskripsi
Dengkuran dari balai warga makin keras. Warga antre berbisik, ibu-ibu tukar kabar pakai kertas huruf kapital, peluit satpam cuma bunyi psst. Lomba 17-an tetap jalan versi bisik: kerupuk tanpa kriuk, balap karung jinjit, tarik tambang bisik kompak. Eh, hidung gue gatal dan satu gang menahan napas.

Kalau kalian hampir bersin di tempat yang harus diam, kalian tahan atau lepas? Tulis di komentar ya!

#CeritaKotaMamad #AnimasiLucu #CeritaLucu #Shorts #KotaBerbisik #Lomba17an

## Tag
cerita kota mamad, animasi lucu, cerita lucu indonesia, kota berbisik, lomba 17an versi bisik, peluit psst, hampir bersin, komedi absurd, shorts indonesia, mamad

## Pengaturan upload
- Platform: YouTube saja (@CeritaKotaMamad)
- Audience: **Not made for kids**
- Bahasa: Indonesian
- Kategori: Entertainment
- Komentar: On
- Jadwal target: **Selasa 12 Jan 2027 18.30 WIB**

## Ringkasan naskah / QC
- Format: narasi orang pertama "gue" deadpan normal (bukan berbisik, agar jelas), arc kota berbisik 3 bagian.
- Eskalasi: antre berbisik, kabar kertas kapital, peluit satpam psst, lomba 17-an versi bisik (kerupuk/karung/tambang), Mamad hampir bersin dan satu gang freeze menahan napas; cliffhanger pintu balai bergetar, warga masuk.
- 17 beat, 158 kata, durasi timing 62.445 dtk.
- Bisikan tampil sebagai gelembung teks + gestur tangan ke mulut; narasi tanpa lip-sync. Tertawa wajah saja, caption kata-per-kata, ekspresi per beat + close-up punchline.
- Mamad hoodie oranye #f06423, jeans #2b3a55, sepatu putih, rambut messy hitam; bangunan gang/balai lebih tinggi dari tokoh; crowd warga hidup bergerak, foot planting.
- QC render: lihat `out/qc-report.json` (headPenetrations 0, cameraClips 0 wajib).
- Blackdetect master: belum dicatat.

## Ringkasan audio (terukur)
- VO: `avocado_v2:vg_id_m21`, bahasa `id`, per beat di `voice-lines/01.mp3`–`17.mp3`, speed 124.
- VO total 59.62 dtk = **159.0 wpm** (VO saja); dengan jeda antar beat 0,12 dtk = 154.0 wpm.
- Soundtrack: `audio/soundtrack.mp3.b64` (lofi loop orisinal + ducking mengikuti VO, loudnorm -18 LUFS target), ekor fade-out 0,9 dtk.
- Timing kata-per-kata di `timing.json` (estimasi bobot suku kata, kata persis sama dengan naskah).

## SFX (pada kata yang menyebut bunyinya)
| SFX | Kata pemicu | Waktu (dtk) |
|---|---|---|
| snore_big | Dengkuran | 0.000 |
| whistle_psst | peluit | 11.602 |
| whistle_psst | psst | 17.944 |
| bite_crunch | kriuk | 23.884 |
| snore_big | Dengkuran | 54.264 |
| glass_rattle | bergetar | 59.084 |

Catatan SFX: laugh_small/bite_crunch/car_horn dari sfx-kit template; horn_whisper/psst/whistle_psst/glass_rattle/flicker_buzz/snore_big/cat_whisper/door_creak/click/crowd_cheer/sneeze_big sintesis prosedural orisinal.

## File hasil render
- Master: `out/master.mp4` (1080x1920), Lite: `out/lite.mp4` (360x640, ≤3 MB), contact sheet `out/contact-sheet.jpg`, QC `out/qc-report.json`.
- Render GitHub Actions upgrade-render: belum render, 10 shard, internal 720x1280 upscale lanczos master 1080x1920, lite 360x640 ≤3 MB.
