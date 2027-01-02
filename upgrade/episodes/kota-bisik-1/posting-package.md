# Posting Package — Satu Kota Harus Berbisik! 😱🤫 (Bagian 1)

Status: **siap dijadwalkan** slot target Selasa 12 Jan 2027 12.30 WIB. YouTube saja (@CeritaKotaMamad), bukan Instagram. Arc "Kota yang Semua Orang Harus Berbisik" (3 bagian). Belum diupload/dijadwalkan oleh produksi; parent yang menjadwalkan. Verifikasi Scheduled Studio live sebelum upload, satu salinan, jangan geser stok terjadwal.

## Judul
Satu Kota Harus Berbisik! 😱🤫 (Bagian 1)

## Deskripsi
Pagi ini satu kota tiba-tiba harus berbisik semua. Gue teriak manggil ibu warung, lampu gang berkedip, kaca warung bergetar. Klakson motor cuma bunyi psst, toa pos ronda berbisik, pesanan nasi ayam gue didengar jadi nasi bayam. Terus dari balai warga terdengar dengkuran raksasa.

Kalau kota kalian harus berbisik seharian, siapa yang paling susah diam? Tulis di komentar ya!

#CeritaKotaMamad #AnimasiLucu #CeritaLucu #Shorts #KotaBerbisik #KomediAbsurd

## Tag
cerita kota mamad, animasi lucu, cerita lucu indonesia, kota berbisik, semua orang berbisik, klakson psst, dengkuran raksasa, komedi absurd, shorts indonesia, mamad

## Pengaturan upload
- Platform: YouTube saja (@CeritaKotaMamad)
- Audience: **Not made for kids**
- Bahasa: Indonesian
- Kategori: Entertainment
- Komentar: On
- Jadwal target: **Selasa 12 Jan 2027 12.30 WIB**

## Ringkasan naskah / QC
- Format: narasi orang pertama "gue" deadpan normal (bukan berbisik, agar jelas), arc kota berbisik 3 bagian.
- Hook kota harus berbisik; lampu kedip + kaca getar saat suara keras, klakson/toa jadi psst, bahasa isyarat ibu warung, pesanan salah dengar (nasi ayam→bayam→es teh anget); cliffhanger dengkuran raksasa dari balai warga.
- 17 beat, 153 kata, durasi timing 60.478 dtk.
- Bisikan tampil sebagai gelembung teks + gestur tangan ke mulut; narasi tanpa lip-sync. Tertawa wajah saja, caption kata-per-kata, ekspresi per beat + close-up punchline.
- Mamad hoodie oranye #f06423, jeans #2b3a55, sepatu putih, rambut messy hitam; bangunan gang/balai lebih tinggi dari tokoh; crowd warga hidup bergerak, foot planting.
- QC render: lihat `out/qc-report.json` (headPenetrations 0, cameraClips 0 wajib).
- Blackdetect master: belum dicatat.

## Ringkasan audio (terukur)
- VO: `avocado_v2:vg_id_m21`, bahasa `id`, per beat di `voice-lines/01.mp3`–`17.mp3`, speed 124.
- VO total 57.66 dtk = **159.2 wpm** (VO saja); dengan jeda antar beat 0,12 dtk = 154.1 wpm.
- Soundtrack: `audio/soundtrack.mp3.b64` (lofi loop orisinal + ducking mengikuti VO, loudnorm -18 LUFS target), ekor fade-out 0,9 dtk.
- Timing kata-per-kata di `timing.json` (estimasi bobot suku kata, kata persis sama dengan naskah).

## SFX (pada kata yang menyebut bunyinya)
| SFX | Kata pemicu | Waktu (dtk) |
|---|---|---|
| flicker_buzz | berkedip | 6.062 |
| glass_rattle | bergetar | 7.477 |
| horn_whisper | klaksonnya | 11.438 |
| psst | psst | 16.949 |
| psst | berbisik | 18.232 |
| laugh_small | haha | 35.218 |
| cat_whisper | meong | 42.115 |
| snore_big | dengkuran | 51.100 |
| glass_rattle | bergetar | 54.998 |

Catatan SFX: laugh_small/bite_crunch/car_horn dari sfx-kit template; horn_whisper/psst/whistle_psst/glass_rattle/flicker_buzz/snore_big/cat_whisper/door_creak/click/crowd_cheer/sneeze_big sintesis prosedural orisinal.

## File hasil render
- Master: `out/master.mp4` (1080x1920), Lite: `out/lite.mp4` (360x640, ≤3 MB), contact sheet `out/contact-sheet.jpg`, QC `out/qc-report.json`.
- Render GitHub Actions upgrade-render: belum render, 10 shard, internal 720x1280 upscale lanczos master 1080x1920, lite 360x640 ≤3 MB.
