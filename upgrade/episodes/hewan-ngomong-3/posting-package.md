# Posting Package — Ternyata Pakan Burung Beo! 😱🦜 (Bagian 3)

Status: **siap dijadwalkan** slot target Minggu 10 Jan 2027 06.30 WIB. YouTube saja (@CeritaKotaMamad), bukan Instagram. Arc "Kota yang Semua Hewannya Bisa Ngomong" (3 bagian). Verifikasi Scheduled Studio live sebelum upload, satu salinan, jangan geser stok terjadwal.

## Judul
Ternyata Pakan Burung Beo! 😱🦜 (Bagian 3)

## Deskripsi
Ternyata petshop gang salah kirim pakan. Semua hewan dikasih pakan burung beo pintar, jadi mereka meniru semua suara yang didengar bertahun-tahun. Warga akhirnya kasih makan beneran, gang kembali bunyi biasa, eh beo warung malah bicara.

Kalau hewan di gang kalian bisa meniru suara warga, suara siapa yang paling sering ditiru? Tulis di komentar ya!

#CeritaKotaMamad #AnimasiLucu #CeritaLucu #Shorts #PakanBeo #HewanBicara

## Tag
cerita kota mamad, animasi lucu, cerita lucu indonesia, pakan burung beo, petshop salah kirim, beo bicara, komedi absurd, shorts indonesia, mamad

## Pengaturan upload
- Platform: YouTube saja (@CeritaKotaMamad)
- Audience: **Not made for kids**
- Bahasa: Indonesian
- Kategori: Entertainment
- Komentar: On
- Jadwal target: **Minggu 10 Jan 2027 06.30 WIB**

## Ringkasan naskah / QC
- Format: narasi orang pertama "gue" deadpan, arc hewan bicara 3 bagian.
- Reveal: petshop salah kirim pakan beo pintar, hewan meniru suara warga bertahun-tahun; tuntutan dipenuhi, pakan habis; punchline beo warung memang bisa bicara dari kemarin.
- 17 beat, 153 kata, durasi timing 60.702 dtk.
- Dialog hewan tampil sebagai gelembung teks + mulut/paruh hewan bergerak hanya pada dialog kutipan; narasi tanpa lip-sync. Tertawa wajah saja, caption kata-per-kata.
- Mamad hoodie oranye #f06423, jeans #2b3a55, sepatu putih, rambut messy hitam; bangunan gang lebih tinggi dari tokoh; crowd warga hidup bergerak.
- QC render: lihat `out/qc-report.json` (headPenetrations 0, cameraClips 0 wajib).

## Ringkasan audio (terukur)
- VO: `avocado_v2:vg_id_m21`, bahasa `id`, per beat di `voice-lines/01.mp3`–`17.mp3`, speed 126.
- VO total 58.78 dtk = **156.2 wpm** (VO saja); dengan jeda antar beat 0,12 dtk total 60.70 dtk = 151.2 wpm.
- Soundtrack: `audio/soundtrack.mp3.b64` (lofi loop orisinal + ducking mengikuti VO, loudnorm -18 LUFS target), ekor fade-out 0,4 dtk.
- Timing kata-per-kata di `timing.json` (estimasi bobot suku kata, kata persis sama dengan naskah).

## SFX (pada kata yang menyebut bunyinya)
| SFX | Kata pemicu | Waktu (dtk) |
|---|---|---|
| bite_crunch | nyam | 38.388 |
| rooster_crow | kokoknya | 40.927 |
| dog_bark | gonggongnya | 44.865 |
| cat_meow | meong | 50.790 |
| bird_chirp | bicara | 54.871 |
| laugh_small | haha | 59.293 |

Catatan SFX: cat_meow/laugh_small/police_whistle/bite_crunch/thud_big dari sfx-kit template; rooster_crow/dog_bark/bird_chirp sintesis prosedural orisinal (kit tidak punya bunyi ayam/anjing/burung).

## File hasil render
- Master: `out/master.mp4` (1080x1920), Lite: `out/lite.mp4` (360x640, ≤3 MB), contact sheet `out/contact-sheet.jpg`, QC `out/qc-report.json`.
- Render GitHub Actions upgrade-render: TBD
