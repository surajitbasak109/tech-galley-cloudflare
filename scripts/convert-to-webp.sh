#!/usr/bin/env bash
# Convert the PNG/JPEG files listed in a text file (one path per line) to WebP.
# Each .webp is written next to its source; originals are kept.
#
# Usage: ./convert-to-webp.sh [-q quality] [-f] list.txt
#   -q  quality 0-100 (default 80)
#   -f  overwrite existing .webp files
set -euo pipefail

quality=80
force=0
usage() { echo "Usage: $0 [-q quality] [-f] list.txt" >&2; exit 1; }

while getopts ':q:f' opt; do
  case $opt in
    q) quality=$OPTARG ;;
    f) force=1 ;;
    *) usage ;;
  esac
done
shift $((OPTIND - 1))
[[ $# -eq 1 && -f $1 ]] || usage

command -v cwebp >/dev/null || {
  echo "cwebp not found. Install it, e.g.: sudo apt install webp" >&2
  exit 1
}

converted=0 skipped=0 failed=0

# '|| [[ -n $line ]]' handles a last line without a trailing newline
while IFS= read -r line || [[ -n $line ]]; do
  line=${line%$'\r'}                          # Windows line endings
  line=${line#"${line%%[![:space:]]*}"}       # leading spaces
  line=${line%"${line##*[![:space:]]}"}       # trailing spaces
  [[ -z $line || $line == \#* ]] && continue

  if [[ ! -f $line ]]; then
    echo "MISSING  $line" >&2
    failed=$((failed + 1))
    continue
  fi

  case ${line,,} in
    *.png|*.jpg|*.jpeg) ;;
    *) echo "SKIP     $line (not PNG/JPEG)"; skipped=$((skipped + 1)); continue ;;
  esac

  out="${line%.*}.webp"
  if [[ -e $out && $force -eq 0 ]]; then
    echo "SKIP     $out already exists (use -f)"
    skipped=$((skipped + 1))
    continue
  fi

  if cwebp -quiet -q "$quality" -o "$out" -- "$line" </dev/null; then
    echo "OK       $out"
    converted=$((converted + 1))
  else
    echo "FAILED   $line" >&2
    failed=$((failed + 1))
  fi
done < "$1"

echo "Done: $converted converted, $skipped skipped, $failed failed."
[[ $failed -eq 0 ]]
