#!/usr/bin/env bash
# -----------------------------------------------------------------------------
# ROLLA — préparation des vidéos du site (nécessite ffmpeg)
#
# Principes : proportions et cadence d'origine conservées, aucun
# agrandissement, aucune image interpolée ou générée.
#
#   ./scripts/prepare-media.sh sequence <reel> "<plans>"
#       Séquence « Live » pilotée par le défilement (ordinateur). <plans> décrit
#       les trois chapitres (trompette ; platines ; salle) : chapitres séparés
#       par « ; », plans d'un chapitre par « , », chaque plan « début-fin » en
#       secondes (fin exclue). Exemple, depuis ROLLA_reel_v2.mp4 :
#         "0.96-1.88,8.56-9.52,20.00-20.48;14.28-15.24,20.96-21.88;3.80-6.64,16.20-17.12"
#       → public/media/live/sequence.mp4   (une image-clé toutes les 4 images,
#                                           sans son : positionnement image par image)
#         public/media/live/montage-mobile.mp4  (même montage, 540 px, léger :
#                                           boucle muette sur téléphone)
#         public/media/live/sequence-poster.jpg  (première image de la séquence)
#         public/media/live/chapter-1.jpg … chapter-3.jpg  (images fixes)
#       Le script affiche les repères (cues) à reporter dans src/content/media.ts.
#
#   ./scripts/prepare-media.sh clip <video> <dossier/nom> <instant-affiche> [largeur] [crf]
#       Extrait à regarder avec le son, à la demande.
#       → public/media/<dossier/nom>.mp4         (largeur 720 px par défaut, AAC)
#         public/media/<dossier/nom>-mobile.mp4  (480 px de large)
#         public/media/<dossier/nom>-poster.jpg  (image à <instant-affiche> s)
# -----------------------------------------------------------------------------
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
MODE="${1:-}"

dims() { ffprobe -v error -select_streams v:0 -show_entries stream=width,height -of csv=s=x:p=0 "$1"; }
size() { du -h "$1" | cut -f1; }

encode_sequence() {
  local src="$1" spec="$2" out="$ROOT/public/media/live"
  mkdir -p "$out"

  local filter="" labels="" n=0 total=0 cues="" chapter=1 first_of_chapter
  IFS=';' read -ra chapters <<<"$spec"
  for shots in "${chapters[@]}"; do
    local start_total="$total"
    first_of_chapter=""
    IFS=',' read -ra list <<<"$shots"
    for shot in "${list[@]}"; do
      local a="${shot%-*}" b="${shot#*-}"
      [ -n "$first_of_chapter" ] || first_of_chapter="$a $b"
      filter+="[0:v]trim=start=${a}:end=${b},setpts=PTS-STARTPTS[v${n}];"
      labels+="[v${n}]"
      total=$(awk -v t="$total" -v a="$a" -v b="$b" 'BEGIN { printf "%.3f", t + b - a }')
      n=$((n + 1))
    done
    cues+="${start_total} ${total}"$'\n'
    # Image fixe du chapitre : milieu de son dernier plan.
    local la="${list[-1]%-*}" lb="${list[-1]#*-}"
    ffmpeg -v error -y -ss "$(awk -v a="$la" -v b="$lb" 'BEGIN { printf "%.2f", (a + b) / 2 }')" -i "$src" \
      -frames:v 1 -vf "scale=720:-2:flags=lanczos" -q:v 3 "$out/chapter-${chapter}.jpg"
    chapter=$((chapter + 1))
  done

  ffmpeg -v error -y -i "$src" -an \
    -filter_complex "${filter}${labels}concat=n=${n}:v=1:a=0,format=yuv420p[v]" -map "[v]" \
    -c:v libx264 -preset slow -crf 26 -profile:v high \
    -g 4 -keyint_min 4 -sc_threshold 0 -bf 0 -movflags +faststart \
    "$out/sequence.mp4"

  ffmpeg -v error -y -i "$src" -an \
    -filter_complex "${filter}${labels}concat=n=${n}:v=1:a=0,scale=540:-2:flags=lanczos,format=yuv420p[v]" -map "[v]" \
    -c:v libx264 -preset slow -crf 30 -profile:v main -movflags +faststart \
    "$out/montage-mobile.mp4"

  # Affiche de la séquence : sa toute première image.
  ffmpeg -v error -y -i "$out/sequence.mp4" -frames:v 1 -vf "scale=720:-2:flags=lanczos" -q:v 3 "$out/sequence-poster.jpg"

  echo "✓ Séquence : $(dims "$out/sequence.mp4"), ${total} s — $(size "$out/sequence.mp4")"
  echo "✓ Montage mobile : $(dims "$out/montage-mobile.mp4") — $(size "$out/montage-mobile.mp4")"
  echo "→ src/content/media.ts, liveSequence.cues (fractions de la séquence) :"
  echo "$cues" | awk -v t="$total" 'NF { printf "    [%.3f, %.3f],\n", $1 / t, $2 / t }'
}

encode_clip() {
  local src="$1" name="$2" at="$3" width="${4:-720}" crf="${5:-27}" out="$ROOT/public/media/$2"
  mkdir -p "$(dirname "$out")"
  ffmpeg -v error -y -i "$src" -vf "scale='min(${width},iw)':-2:flags=lanczos,format=yuv420p" \
    -c:v libx264 -preset slow -crf "$crf" -profile:v high -c:a aac -b:a 128k -movflags +faststart "$out.mp4"
  ffmpeg -v error -y -i "$src" -vf "scale='min(480,iw)':-2:flags=lanczos,format=yuv420p" \
    -c:v libx264 -preset slow -crf "$((crf + 3))" -profile:v main -c:a aac -b:a 96k -movflags +faststart "$out-mobile.mp4"
  ffmpeg -v error -y -ss "$at" -i "$src" -frames:v 1 -vf "scale='min(900,iw)':-2:flags=lanczos" -q:v 3 "$out-poster.jpg"
  echo "✓ ${name} : $(dims "$out.mp4") — $(size "$out.mp4") (mobile : $(size "$out-mobile.mp4"), affiche : $(size "$out-poster.jpg"))"
}

case "$MODE" in
  sequence) [ "$#" -ge 3 ] || { echo "Usage: $0 sequence <reel> \"<plans>\"" >&2; exit 1; }
        encode_sequence "$2" "$3" ;;
  clip) [ "$#" -ge 4 ] || { echo "Usage: $0 clip <video> <dossier/nom> <instant-affiche> [largeur] [crf]" >&2; exit 1; }
        encode_clip "$2" "$3" "$4" "${5:-720}" "${6:-27}" ;;
  *) sed -n '2,25p' "$0"; exit 1 ;;
esac
