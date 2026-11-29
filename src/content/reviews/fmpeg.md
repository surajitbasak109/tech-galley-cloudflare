---
title: FFmpeg
date: "2026-11-29"
summary: FFmpeg converts, records, and streams audio and video from the command line — try a 15-minute beginner test converting a video to MP4.
source: https://ffmpeg.org/
category: developer-tools
tags:
  - video
  - audio
  - command-line
draft: false
image: /media/images/fmpeg-review-and-exercise.webp
imageAlt: FFmpeg command-line video conversion
imageCaption: Convert audio and video with one FFmpeg command.
rating: 4
---

## Description

- **Tool type** — Command-line dev tool

**Tested on** — Kubuntu 26.04 LTS (Long Term Support), FFmpeg 8.0.1 via Ubuntu repository (`sudo apt install ffmpeg`)

```bash
lsb_release -a
```

**Output:**

```txt
Distributor ID: Ubuntu
Description: Ubuntu 26.04.1 LTS
Release: 26.04
Codename: resolute
```

```bash
bansuri ffmpeg -version
```

**Output:**

```txt
ffmpeg version 8.0.1-3ubuntu2 Copyright (c) 2000-2025 the FFmpeg developers
built with gcc 15 (Ubuntu 15.2.0-13ubuntu3)
configuration: --prefix=/usr --extra-version=3ubuntu2 --toolchain=hardened --libdir=/usr/lib/x86_64-linux-gnu --incdir=/usr/include/x86_64-linux-gnu --arch=amd64 --enable-gpl --disable-stripping --disable-pocketsphinx --disable-libcaca --disable-libmfx --disable-omx --enable-gnutls --enable-libaom --enable-libass --enable-libbs2b --enable-libcdio --enable-libcodec2 --enable-libdav1d --enable-libflite --enable-libfontconfig --enable-libfreetype --enable-libfribidi --enable-libglslang --enable-libgme --enable-libgsm --enable-libharfbuzz --enable-libmp3lame --enable-libmysofa --enable-libopenjpeg --enable-libopenmpt --enable-libopus --enable-librubberband --enable-libshine --enable-libsnappy --enable-libsoxr --enable-libspeex --enable-libtheora --enable-libtwolame --enable-libvidstab --enable-libvorbis --enable-libvpx --enable-libwebp --enable-libx265 --enable-libxml2 --enable-libxvid --enable-libzimg --enable-openal --enable-opencl --enable-opengl --disable-sndio --enable-libvpl --enable-libdc1394 --enable-libdrm --enable-libiec61883 --enable-chromaprint --enable-frei0r --enable-ladspa --enable-libbluray --enable-libdvdnav --enable-libdvdread --enable-libjack --enable-libjxl --enable-libpulse --enable-librabbitmq --enable-librist --enable-libsrt --enable-libssh --enable-libsvtav1 --enable-libx264 --enable-libzmq --enable-libzvbi --enable-lv2 --enable-sdl2 --enable-libplacebo --enable-librav1e --enable-librsvg --enable-shared
libavutil      60.  8.100 / 60.  8.100
libavcodec     62. 11.100 / 62. 11.100
libavformat    62.  3.100 / 62.  3.100
libavdevice    62.  1.100 / 62.  1.100
libavfilter    11.  4.100 / 11.  4.100
libswscale      9.  1.100 /  9.  1.100
libswresample   6.  1.100 /  6.  1.100

Exiting with exit code 0
```

> Quick check: run `ffmpeg -version` — the first line should confirm 8.0.1. Ubuntu 26.04 LTS ships FFmpeg 8.0.1.
>
> If you're on Kubuntu 26.10 instead, use: **Kubuntu 26.10, FFmpeg 8.1.2**

## About FFmpeg

FFmpeg is a complete, cross-platform solution to record, convert, and stream audio and video, and its homepage shows the basic conversion example `ffmpeg -i input.mp4 output.avi`. [FFmpeg](https://ffmpeg.org/)

## Getting started

Get FFmpeg from the official download page, which notes that FFmpeg only provides source code and links to compiled packages and executable files. [Download FFmpeg](https://ffmpeg.org/download.html) Check the official documentation before running commands. [FFmpeg Documentation](https://ffmpeg.org/documentation.html)

## What I tried

> **Real-world problem:** A 2-minute phone video saved as `birthday.mov` was too large to send on WhatsApp / upload easily, and some players wouldn't play it smoothly.
>
> **What I did:** Converted it to a smaller, widely compatible MP4:
>
> ```bash
> ffmpeg -i birthday.mov -c:v libx264 -crf 23 -c:a aac -b:a 128k birthday.mp4
> ```
>
> **What happened:** FFmpeg created `birthday.mp4`. The video kept the same picture and sound, played on my phone and laptop, and the file was noticeably smaller than the original `.mov`.
>
> **One limitation:** The conversion re-encoded the video, so it took a minute or two and there can be a tiny quality loss compared to the original. For a perfect-quality copy with no re-encode, `-c copy` would be better when the format allows it.

## Practice exercise

- **Skill** — Convert a video file to MP4 with FFmpeg
- **Prerequisites** — FFmpeg installed, one short test video file, a terminal, 15 minutes
- **Steps** —
  1. Open a terminal and check FFmpeg is installed with `ffmpeg -version`.
  2. Copy or move a short test video into a practice folder.
  3. Run `ffmpeg -i input.mp4 output.avi` using your own input filename, or run `ffmpeg -i input.avi output.mp4` to convert to MP4.
  4. Wait for FFmpeg to finish and note any warnings or errors.
  5. Play the new output file to check picture and sound.
  6. Compare the input and output file sizes and duration.
- **Expected result** — A playable converted file with the same content as the input. Check it by opening the output file in a media player and confirming the video plays, the audio plays, and the duration matches the original.

## My verdict

> I'd recommend _FFmpeg_ to anyone who needs to work with video or audio files — whether you want to convert a file, make it smaller, extract the audio, or fix a file that won't play.
>
> It's free, powerful, and works on Kubuntu without needing a heavy video editor. Use it when you want a quick, reliable fix from the terminal. Skip it only if you'd rather use a simple drag-and-drop app and don't want to type commands.

## My rating

> **My rating** — 4/5
>
> FFmpeg does exactly what it promises — it converts, compresses, and fixes audio/video files quickly and for free. I took off 1 star only because it's command-line only, so beginners need a little time to learn the commands.

## Sources

- [FFmpeg](https://ffmpeg.org/)
- [Download FFmpeg](https://ffmpeg.org/download.html)
- [FFmpeg Documentation](https://ffmpeg.org/documentation.html)
