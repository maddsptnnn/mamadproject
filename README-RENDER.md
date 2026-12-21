# Render Cerita Kota Mamad di GitHub Actions

Render episode roblox-shorts di runner GitHub (ubuntu, Node 20, Puppeteer Chrome,
ffmpeg) — jauh lebih cepat dan stabil daripada render lokal. Hasil master + lite
diunduh sebagai **artifact** dari run Actions.

## Cara pakai

1. Tab **Actions** → workflow **Render Cerita Kota Mamad** → **Run workflow**.
2. Isi `episode` = nama folder di `episodes/` (contoh: `ep21-warung`),
   `preset` = `cpu-vivid` (atau `cpu-vivid-night` untuk horor/malam),
   `mode` = `video` (render penuh), `check` (preflight saja), atau `stills`.
3. Tunggu run selesai, unduh artifact `epXX-...` berisi `video.mp4` (master
   1080x1920, upscale dari render internal 720x1280), `video-lite.mp4` (≤3 MB),
   `render-report.json`, dan `render.log`.

## Struktur episode baru

Buat folder `episodes/epNN-nama/` berisi overlay di atas template kit:

```
episodes/epNN-nama/
  story.json            # preset cpu-vivid, music menunjuk file di audio/
  scenes/<scene>.js     # scene episode (import dari ../lib/blocky/index.js)
  voice/timing.json
  voice/mouth.json
  voice/voice.mp3.b64   # voice.mp3 di-base64 (binary tidak bisa push via connector)
  audio/<musik>.mp3.b64 # musik mp3 128k di-base64
```

Workflow meng-clone kit publik `Nbill27/Roblox-short-skill` (MIT, v4.2.0),
menyalin `template/` jadi `project/`, men-overlay folder episode, men-decode
file `.b64`, `npm ci`, lalu `node render.mjs video --preset cpu-vivid
--segment 10 --resume`. Preflight CLIP/framing tetap aktif — render gagal
kalau ada isu, perbaiki scene lalu run lagi.

## Catatan

- Repo publik: Actions gratis tanpa batas menit. Jangan taruh kredensial,
  token, atau file `.env` di repo ini.
- Voice/music disimpan base64 karena push lewat connector hanya menerima
  file teks UTF-8 (maks 16 MiB per snapshot). Kompres musik ke mp3 128k dulu.
- Contoh terpasang: `episodes/ep21-warung/` (Warung Ini Menolak Uang).
