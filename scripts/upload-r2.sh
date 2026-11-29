#!/usr/bin/env bash
#
# Upload the images listed in a text file to R2 (remote and local).
#
# Usage:   ./upload-r2.sh files.txt [remote|local|both]
# Run it from the project root, or set PROJECT_DIR=/path/to/project

set -uo pipefail

BUCKET="tech-galley-assets"
PREFIX="images"
PROJECT_DIR="${PROJECT_DIR:-$PWD}"

usage() {
  echo "Usage: $0 <list-file> [remote|local|both]" >&2
  exit 1
}

[[ $# -ge 1 && $# -le 2 ]] || usage
list_file="$1"
mode="${2:-both}"

case "$mode" in
  remote) targets=(remote) ;;
  local)  targets=(local) ;;
  both)   targets=(remote local) ;;
  *)      usage ;;
esac

[[ -f "$list_file" ]] || { echo "Error: list file not found: $list_file" >&2; exit 1; }
command -v pnpm >/dev/null || { echo "Error: pnpm is not installed" >&2; exit 1; }

# Open the list before cd, so a relative list path still works.
exec 3< "$list_file"
cd "$PROJECT_DIR" || exit 1

uploaded=0
failed=0

# "|| [[ -n $file ]]" handles a last line without a newline.
while IFS= read -r file <&3 || [[ -n "$file" ]]; do
  file="${file%$'\r'}"                              # strip Windows line ending
  file="${file#"${file%%[![:space:]]*}"}"           # trim leading spaces
  file="${file%"${file##*[![:space:]]}"}"           # trim trailing spaces
  [[ -z "$file" || "$file" == \#* ]] && continue    # skip blanks and comments

  if [[ ! -f "$file" ]]; then
    echo "MISSING: $file" >&2
    ((failed++))
    continue
  fi

  if [[ "${file,,}" != *.webp ]]; then
    echo "SKIPPED (not .webp): $file" >&2
    ((failed++))
    continue
  fi

  name="$(basename -- "$file")"

  for target in "${targets[@]}"; do
    echo "==> [$target] $name"
    if pnpm exec wrangler r2 object put "$BUCKET/$PREFIX/$name" \
        --file "$file" \
        --content-type image/webp \
        "--$target" </dev/null; then
      ((uploaded++))
    else
      echo "FAILED [$target]: $file" >&2
      ((failed++))
    fi
  done
done

exec 3<&-

echo
echo "Done. Successful uploads: $uploaded, problems: $failed"
(( failed == 0 ))
