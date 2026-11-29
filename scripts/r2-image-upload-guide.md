# Uploading WebP Images to Cloudflare R2

This guide covers converting images to WebP, listing them in a text file, and uploading them to remote and local R2 with `upload-r2.sh`.

## Requirements

- Bash 4 or newer
- `cwebp` (for converting images)
- `pnpm`, with `wrangler` installed in the project
- A Wrangler login with access to the `tech-galley-assets` bucket (for remote uploads)

## Step 1: Convert an image to WebP

```bash
cwebp -q <compression factor> <source image> -o <converted_image.webp>
```

Example:

```bash
cwebp -q 80 photo.jpg -o media/photo.webp
```

`-q` sets the quality from 0 to 100 (default 75). Higher values usually give larger files.

## Step 2: Create the list file

Create `files.txt` with one image path per line:

```text
/home/surajitb/Projects/tech-galley-cloudflare/media/fmpeg-review-and-exercise.webp
/home/surajitb/Projects/tech-galley-cloudflare/media/chatgpt-structured-prompting-exercise.webp
/home/surajitb/Projects/tech-galley-cloudflare/media/inkspace-paper-to-digital.webp
```

## Step 3: Add the script

Save this as `upload-r2.sh` in the project root:

```bash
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
```

## Step 4: Run it

```bash
cd /home/surajitb/Projects/tech-galley-cloudflare
chmod +x upload-r2.sh

./upload-r2.sh files.txt local    # local R2 only (try this first)
./upload-r2.sh files.txt remote   # remote R2 only
./upload-r2.sh files.txt          # both
```

To run it from another directory, set the project path. A relative list path is resolved from your current directory, while relative image paths inside the list are resolved from the project directory.

```bash
PROJECT_DIR=/home/surajitb/Projects/tech-galley-cloudflare /path/to/upload-r2.sh files.txt
```

## How it was implemented

### Settings

```bash
set -uo pipefail

BUCKET="tech-galley-assets"
PREFIX="images"
PROJECT_DIR="${PROJECT_DIR:-$PWD}"
```

- `-u` stops on unset variables, and `pipefail` makes a pipeline fail if any part fails.
- `-e` is left out so that one failed upload does not stop the rest.
- `PROJECT_DIR` defaults to the current directory.

### Argument handling

```bash
[[ $# -ge 1 && $# -le 2 ]] || usage
list_file="$1"
mode="${2:-both}"

case "$mode" in
  remote) targets=(remote) ;;
  local)  targets=(local) ;;
  both)   targets=(remote local) ;;
  *)      usage ;;
esac
```

The mode becomes an array of targets, so one upload command serves both destinations.

### Reading the list

```bash
exec 3< "$list_file"
cd "$PROJECT_DIR" || exit 1

while IFS= read -r file <&3 || [[ -n "$file" ]]; do
  ...
done
```

- The list is opened on file descriptor 3 before `cd`, so a relative list path still works.
- `IFS= read -r` keeps spaces and backslashes as written.
- `|| [[ -n "$file" ]]` processes a last line that has no newline.

### Cleaning each line

```bash
file="${file%$'\r'}"
file="${file#"${file%%[![:space:]]*}"}"
file="${file%"${file##*[![:space:]]}"}"
[[ -z "$file" || "$file" == \#* ]] && continue
```

These lines remove a Windows line ending, trim spaces at both ends, and skip blank lines and `#` comments.

### Validation

```bash
if [[ ! -f "$file" ]]; then ... fi
if [[ "${file,,}" != *.webp ]]; then ... fi
```

Missing files and non-WebP files are reported and counted as problems. `${file,,}` lowercases the path, so `.WEBP` is accepted too.

### Uploading

```bash
name="$(basename -- "$file")"

pnpm exec wrangler r2 object put "$BUCKET/$PREFIX/$name" \
    --file "$file" \
    --content-type image/webp \
    "--$target" </dev/null
```

- `basename` turns the full path into the object name: `images/<filename>.webp`.
- `"--$target"` expands to `--remote` or `--local`.
- Quoting keeps filenames with spaces intact.
- `</dev/null` stops the command from reading the script's standard input.

### Summary and exit status

```bash
echo "Done. Successful uploads: $uploaded, problems: $failed"
(( failed == 0 ))
```

The count is per upload, so one file sent to both targets counts twice. The script exits with `0` only when there were no problems.

## Testing

The script passed a syntax check (`bash -n upload-r2.sh`) and a dry run with a stand-in for `pnpm` that only printed each command. The dry run covered:

| Case | Result |
| --- | --- |
| Normal file | Remote and local commands generated |
| Filename with a space | Passed through to the command |
| Windows line ending | Handled |
| Blank line | Skipped |
| Last line without a newline | Processed |
| Missing file | Reported, script continued, exit status 1 |

It has **not** been run against a real R2 bucket.

## Things to watch

- Files with the same name in different folders share one R2 key, so the later upload overwrites the earlier one.
- Local R2 data belongs to the project, so use the correct project directory.
