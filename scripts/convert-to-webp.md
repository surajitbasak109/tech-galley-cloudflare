# Batch convert PNG/JPEG images to WebP

A Bash script that reads image paths from a text file and writes a `.webp` copy next to each image. Originals are kept.

## Setup and usage

### Step 1: Install `cwebp` (Ubuntu/Debian)

```bash
sudo apt install webp
```

### Step 2: Create the list file

Save as `files-to-convert-into-webp.txt`, one path per line:

```text
/home/surajitb/Projects/tech-galley-cloudflare/media/draftwick.png
/home/surajitb/Projects/tech-galley-cloudflare/media/webp.png
```

### Step 3: Make the script executable

```bash
chmod +x convert-to-webp.sh
```

### Step 4: Run it

```bash
./convert-to-webp.sh files-to-convert-into-webp.txt          # default quality 80
./convert-to-webp.sh -q 90 files-to-convert-into-webp.txt    # custom quality
./convert-to-webp.sh -f files-to-convert-into-webp.txt       # overwrite existing output
```

## How it was implemented

### 1. Shebang and safety settings

```bash
#!/usr/bin/env bash
# Convert the PNG/JPEG files listed in a text file (one path per line) to WebP.
# Each .webp is written next to its source; originals are kept.
#
# Usage: ./convert-to-webp.sh [-q quality] [-f] list.txt
#   -q  quality 0-100 (default 80)
#   -f  overwrite existing .webp files
set -euo pipefail
```

- `#!/usr/bin/env bash` runs the script with the `bash` found on your `PATH`.
- `set -e` stops on an unhandled error, `-u` treats unset variables as errors, and `pipefail` makes a pipeline fail if any command in it fails.

### 2. Options and arguments

```bash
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
```

- `getopts` reads `-q <quality>` and `-f`. The leading `:` in `':q:f'` turns off its default error messages, so `usage` handles bad input.
- `shift` removes the parsed options, leaving the list file as `$1`.
- The script requires exactly one argument, and it must be an existing file.
- The quality value is not validated here; `cwebp` receives it as given.

### 3. Dependency check

```bash
command -v cwebp >/dev/null || {
  echo "cwebp not found. Install it, e.g.: sudo apt install webp" >&2
  exit 1
}
```

- `command -v cwebp` checks that the converter is installed before any file is processed.

### 4. Counters, reading and cleaning each line

```bash
converted=0 skipped=0 failed=0

# '|| [[ -n $line ]]' handles a last line without a trailing newline
while IFS= read -r line || [[ -n $line ]]; do
  line=${line%$'\r'}                          # Windows line endings
  line=${line#"${line%%[![:space:]]*}"}       # leading spaces
  line=${line%"${line##*[![:space:]]}"}       # trailing spaces
  [[ -z $line || $line == \#* ]] && continue
```

- `IFS= read -r` keeps spaces and backslashes in paths intact.
- `|| [[ -n $line ]]` processes the last line even without a trailing newline.
- Parameter expansion removes the Windows carriage return and surrounding whitespace.
- Blank lines and lines starting with `#` are ignored.

### 5. Validating the file

```bash
  if [[ ! -f $line ]]; then
    echo "MISSING  $line" >&2
    failed=$((failed + 1))
    continue
  fi

  case ${line,,} in
    *.png|*.jpg|*.jpeg) ;;
    *) echo "SKIP     $line (not PNG/JPEG)"; skipped=$((skipped + 1)); continue ;;
  esac
```

- Missing files are reported to stderr and counted as failures.
- `${line,,}` lowercases the path (Bash 4+), so `.JPG` and `.PNG` also match.
- The check uses the file extension, not the file contents.

### 6. Output name and overwrite protection

```bash
  out="${line%.*}.webp"
  if [[ -e $out && $force -eq 0 ]]; then
    echo "SKIP     $out already exists (use -f)"
    skipped=$((skipped + 1))
    continue
  fi
```

- `${line%.*}` strips the extension, then `.webp` is added.
- Existing output is skipped unless `-f` is given.

### 7. Conversion

```bash
  if cwebp -quiet -q "$quality" -o "$out" -- "$line" </dev/null; then
    echo "OK       $out"
    converted=$((converted + 1))
  else
    echo "FAILED   $line" >&2
    failed=$((failed + 1))
  fi
```

- `-quiet` hides the encoder statistics, `-q` sets quality, and `-o` sets the output file.
- `--` marks the end of options, so the next argument is treated as the input file.
- `</dev/null` stops the command from consuming the list that the loop is reading.
- Running `cwebp` inside `if` means one failure does not stop the whole run.
- `x=$((x + 1))` is used because `((x++))` returns a failure status when `x` is 0, which would trip `set -e`.

### 8. Summary and exit status

```bash
done < "$1"

echo "Done: $converted converted, $skipped skipped, $failed failed."
[[ $failed -eq 0 ]]
```

- `done < "$1"` feeds the list file into the loop.
- The last test makes the script exit with status 1 if anything was missing or failed.

## Full script

```bash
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
```

## Testing

Tested on generated sample images with `cwebp` 1.3.2.

| Case | Result |
|---|---|
| Path containing a space, with a Windows line ending | Converted |
| Uppercase `.JPG` on a last line with no newline | Converted |
| Missing file | Reported as `MISSING`, exit status 1 |
| Blank line | Ignored |
| Second run | Existing outputs skipped |

The `-q` and `-f` options, `#` comments and non-image files were not covered by this test.

## Limitations

- `logo.png` and `logo.jpg` in the same folder both map to `logo.webp`. Without `-f`, the first wins; with `-f`, the last wins.
- `cwebp` does not apply EXIF rotation, so camera JPEGs may appear sideways.
