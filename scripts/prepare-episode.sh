#!/usr/bin/env bash
# Siapkan folder project/ = template kit + overlay episode dari episodes/<nama>/.
# File binary episode disimpan sebagai .b64 (teks) di repo, di-decode di sini.
set -euo pipefail
EP="${1:?pakai: prepare-episode.sh <nama-episode>}"
SRC="episodes/$EP"
[ -d "$SRC" ] || { echo "Episode tidak ditemukan: $SRC"; ls episodes/; exit 1; }
[ -d kit/template ] || { echo "kit/template tidak ada, clone kit dulu"; exit 1; }

rm -rf project
cp -a kit/template project

# Overlay semua file episode (story.json, scenes/, voice/*.json, dll)
cp -a "$SRC"/. project/

# Decode binary .b64 -> file asli, lalu hapus .b64 dari project
find project -name '*.b64' -print0 | while IFS= read -r -d '' f; do
  base64 -d "$f" > "${f%.b64}"
  rm "$f"
  echo "decoded: ${f%.b64}"
done

echo "Project siap: episode=$EP"
ls project/story.json project/scenes/ project/voice/
