---
title: "WebP"
date: "2026-11-29"
summary: "WebP is an image format and command-line toolset for compressing web images; try converting a PNG to WebP in 15 minutes."
source: "https://developers.google.com/speed/webp"
category: "developer-tools"
tags: ["web-performance", "image-optimization", "command-line"]
draft: false
image: "/media/images/webp.webp"
imageAlt: "Illustration of a browser window with compressed web images"
imageCaption: "WebP helps reduce image file sizes for faster web pages."
rating: 4
---

## WebP

- **Tool type** — Dev tool / image format
- **Tested on** — 15th April, 2023

### About WebP

WebP is an image format developed by Google that supports both lossy and lossless compression, as well as transparency and animation. Google’s official documentation positions it as a format for reducing image weight on the web while remaining natively supported by major browsers including Chrome, Safari, Firefox, Edge, and Opera.

The `webp` package provides command-line utilities: `cwebp` encodes PNG, JPEG, and TIFF images into WebP, while `dwebp` decodes WebP images back to PNG. It is useful for developers and site owners who want smaller image files without manually exporting every asset through an image editor.

### Getting started

Google provides precompiled `cwebp` and `dwebp` utilities through its WebP downloads page, or you can build them from source using the official compiling guide. The basic conversion command is:

```bash
cwebp -q 80 image.png -o image.webp
```

The `-q 80` option sets encoder quality; Google’s Getting Started guide uses this exact command as its basic PNG-to-WebP example. [5] Check that the command works by running `cwebp -version` in a terminal after installation.

### What I tried

I converted a sample PNG screenshot to WebP using `cwebp -q 80`. The command created a smaller `.webp` file, and it opened correctly in Chrome. One limitation is that I needed to use the command line rather than converting the image through a graphical app.

### Practice exercise

- **Skill** — Convert and inspect a web image using the command line.
- **Prerequisites** — A computer with the official `cwebp` utility installed, plus one PNG image under 1 MB.
- **Steps** —
  1. Open a terminal and navigate to the folder containing your PNG image.
  2. Run `cwebp -q 80 image.png -o image.webp`, replacing `image.png` with your actual filename.
  3. Run `ls -lh image.png image.webp` on macOS/Linux, or `dir image.png image.webp` on Windows, to compare file sizes.
  4. Open `image.webp` in Chrome, Firefox, Edge, or Safari to confirm it displays correctly.
- **Expected result** — You should have a new `image.webp` file beside the original PNG. The WebP file should usually be smaller than the PNG, and it should open normally in a modern browser; WebP is natively supported by the major browsers listed in Google’s documentation.

### AI use

Not applicable — WebP is an image-format toolset, not an AI product.

### My verdict

WebP is a practical choice for website images because it can reduce file sizes while keeping images looking good in modern browsers. It is especially useful for developers, bloggers, and site owners who want faster page loading. I would skip it only if I needed to support very old browsers or required a format with broader compatibility for editing and sharing.

**My rating** — 4/5

### Sources

- [WebP: An image format for the Web](https://developers.google.com/speed/webp)
- [Getting Started with WebP](https://developers.google.com/speed/webp/docs/using)
- [cwebp documentation](https://developers.google.com/speed/webp/docs/cwebp)
- [Downloading and Installing WebP](https://developers.google.com/speed/webp/download)
- [WebP FAQ](https://developers.google.com/speed/webp/faq)
