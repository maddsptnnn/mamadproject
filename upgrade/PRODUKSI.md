# Produksi Cerita Kota Mamad — Pipeline Upgrade (resmi sejak 2 Jan 2027)

Disetujui Achmad 2 Jan 2027 setelah menilai episode "Satu Kota Antri di
Belakang Gue!": pipeline ini jalur produksi resmi episode berikutnya.
Skill roblox-shorts lama tetap utuh sebagai fallback saja bila render
baru gagal dan slot terancam (wajib lapor jujur bila dipakai).

## Modul
- `lib/character.js` — rig root/pelvis/spine/chest/neck/head,
  shoulder/upperArm/forearm/hand, hip/thigh/shin/foot; two-bone IK
  tangan+kaki; foot planting terikat jarak; weight shift, arm swing,
  head stabilization, secondary motion rambut/hem; facial controller
  terinterpolasi + blink; state idle/walk/run/jump/sit/stand/pickUp/
  surprise/talk/laugh + blending. Tertawa wajah saja; lip-sync hanya
  dialog kutipan, tidak pernah narasi.
- `lib/environment.js` — gang + warung Indonesia, lighting preset
  pagi/siang/sore/malam/horor, registry `clearance[]`.
- `lib/director.js` — crowd figuran bervariasi + LOD, camera director
  establishing/tracking/push-in anti-tembus, QC otomatis.
- `lib/materials.js`, `lib/merge.js` — tekstur prosedural, merge statis.
- `render-ci.mjs` — render deterministik `updateSceneAtTime(t)`,
  portabel lokal + GitHub Actions.

## Aturan wajib
- Desain Mamad: hoodie oranye `#f06423`, jeans `#2b3a55`, sepatu putih,
  rambut messy hitam. Jangan redesign.
- Bangunan lebih tinggi dari tokoh (rumah gang ±8,5–9,9 unit vs tokoh
  ±5,8; pintu 6,2; header/kanopi/papan/jemuran/banner di atas kepala).
  QC head-clearance WAJIB 0 pelanggaran sebelum render/jadwal.
- QC wajib lolos: headPenetrations 0, cameraClips 0, crowd bergerak,
  shadow contact, foot sliding/floating diperiksa, framing diperiksa
  (cutaway disengaja dicatat), ekspresi per beat, aksi sinkron kata.
- Narasi orang pertama "gue" deadpan 150–165 wpm, lofi di bawah VO,
  caption kata-per-kata, SFX pada kata yang menyebut bunyinya,
  not made for kids, komentar on, YouTube saja (tidak IG).
- 3 episode/hari 06.30/12.30/18.30 WIB, satu tema maks 3 episode,
  cerita menarik hook kuat, tidak template/ganti judul.

## Struktur episode baru
```
episodes/<slug>/
  index.html            (caption overlay, load src/episode.js)
  src/episode.js        (import ../../../lib/* dan ../../../vendor/*)
  timing.json           (totalDuration + timing kata)
  script.json
  audio/soundtrack.mp3.b64
  posting-package.md
```
Contoh kerja: `episodes/antri/`. Episode.js wajib expose
`window.__ready`, `window.__render(t)`, `window.__qc()`.

## Render produksi (GitHub Actions shard)
Repo `maddsptnnn/mamadproject`, workflow `upgrade-render.yml`,
10 shard matrix, internal 720x1280, encode master 1080x1920 lanczos
+ lite 360x640. Helper custom github-render (JANGAN connector resmi):
```bash
# staging lokal: ~/workspace/mamadproject-render/upgrade/ = salinan
# lib/ vendor/ episodes/ render-ci.mjs package.json dari folder ini
python3 ~/workspace/custom-connectors/custom.github-render/bin/github_render.py \
  push-dir ~/workspace/mamadproject-render/upgrade "Pesan" upgrade
python3 ~/workspace/custom-connectors/custom.github-render/bin/github_render.py \
  dispatch-upgrade <slug> <durasi>
python3 ~/workspace/custom-connectors/custom.github-render/bin/github_render.py runs-upgrade 3
python3 ~/workspace/custom-connectors/custom.github-render/bin/github_render.py wait <run_id> 3600
python3 ~/workspace/custom-connectors/custom.github-render/bin/github_render.py artifacts <run_id>
python3 ~/workspace/custom-connectors/custom.github-render/bin/github_render.py download <artifact_id> <zip>
```
Artifact final: `out/video.mp4`, `out/video-lite.mp4`,
`out/contact-sheet.jpg`, `out/qc-report.json`, benchmark per shard.
Encode job gagal bila QC headPenetrations/cameraClips bukan 0.

Render lokal (cek cepat saja):
```bash
node render-ci.mjs --episode=<slug> --duration=<dtk> --width=720 --height=1280 \
  --start=0 --end=3 --frames-dir=/tmp/frames --out-dir=/tmp/out --qc=1
```

## Fallback
Pipeline lama (skill roblox-shorts + workflow render.yml cpu-vivid)
hanya bila render upgrade gagal berulang dan slot tayang terancam.
Bila fallback dipakai, laporkan jujur di laporan harian.
