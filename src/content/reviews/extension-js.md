---
title: "Extension.js"
date: "2026-12-08"
summary: "Explore a framework for creating and packaging browser extensions, then practice building a starter project with pnpm."
source: "https://extension.js.org/"
category: "developer-tools"
tags: ["browser-extensions", "javascript", "open-source", "developer-tools"]
image: "/media/images/extension-js-cross-browser-cover.webp"
imageAlt: "AI-generated illustration of extension components connecting to several browser windows"
imageCaption: "Conceptual AI-generated illustration of a cross-browser extension workflow."
draft: false
---

## Extension.js

- **Tool type** — Open-source developer tool
- **Sources checked** — December 8, 2026
- **Hands-on status** — Not yet tested; the exercise and results below need to be verified before publication.

### About Extension.js

Extension.js is a framework for building browser extensions. Its [project documentation](https://github.com/extension-js/extension.js) describes a shared development and build workflow for Chrome, Edge, Firefox, and Safari. It supports JavaScript, TypeScript, and frameworks including React, Vue, Svelte, and Preact. The project is MIT-licensed.

The appeal is a simpler starting point: developers can focus on the extension while the tool handles parts of the build and browser-specific setup. That does not mean every extension will behave identically in every browser. APIs, permissions, and store rules still need checking.

### Getting started

The project lists Node.js 22.12 or newer for its Node-based CLI. Check the [official documentation](https://extension.js.org/) for current requirements and browser setup. Safari development and packaging require macOS and Xcode, according to the project.

The official repository also says the CLI collects anonymous command-usage telemetry and documents how to disable it. Review the [project's telemetry information](https://github.com/extension-js/extension.js/blob/main/docs/TELEMETRY.md) before running the tool if that matters to your workflow.

### What I tried

The hands-on build has **not yet been completed**. Record the operating system, Node.js and Extension.js versions, selected template, actual output, and any problems here after testing. Do not treat the expected result below as a verified result.

### Practice exercise

<figure>
  <img src="/media/images/extension-js-browser-pipeline.svg" alt="Conceptual Extension.js workflow: the CLI scaffolds an extension, source code passes through development and build tools, and the project targets Chrome, Firefox, Edge, or Safari." loading="lazy" width="1000" height="720">
  <figcaption>A conceptual workflow based on the documentation. Test each browser separately; Safari packaging uses macOS and Xcode. This review's exercise has not yet been tested.</figcaption>
</figure>

**Skill:** Create a starter browser extension and produce a package for one browser.

**Prerequisites:** Node.js 22.12 or newer, pnpm, a supported browser, and a directory where you can create a new project. The commands download and run a package; check the current [official instructions](https://github.com/extension-js/extension.js) first.

1. Create a starter project and follow the tool's prompts:

   ```sh
   pnpm dlx extension@latest create my-extension
   ```

2. Enter the new directory. Follow its generated setup instructions, then start the development script:

   ```sh
   cd my-extension
   pnpm install
   pnpm run dev
   ```

3. Check that the starter extension loads in the selected browser. Stop the development server, then build a Firefox package:

   ```sh
   pnpm exec extension build --browser=firefox --zip
   ```

4. Inspect the generated output and confirm the package contains a browser manifest. Record the output path and test the package in Firefox before sharing it.

**Expected result:** A starter project runs in a supported browser and a Firefox ZIP is produced. This expectation comes from the project documentation; it has not yet been reproduced for this review.

### Limitations to check

The project supports several browsers, but a successful build does not prove that an extension works correctly in each one. Test browser APIs and permissions separately. Safari uses a different packaging path: the project says its Safari build creates a macOS app through Xcode, rather than the ZIP used in this exercise.

The `latest` command can install a different version over time. Record the version used when the exercise is tested so the results can be reproduced.

### My verdict

Extension.js looks promising if you want to build a browser extension without setting up every build tool yourself. I like that its documented workflow covers several browsers and supports familiar tools such as TypeScript and React.

I would still test the extension in every browser I plan to support. A shared build workflow cannot remove every browser-specific API difference or store requirement. Safari's separate macOS and Xcode packaging path is also worth considering before choosing it for a project.

**This is a provisional verdict based on the documentation.** I have not yet completed the hands-on exercise, so I cannot judge how smoothly the workflow runs or give it a fair rating. I would try a small extension first and update this review with the results.

### Sources

- [Extension.js official site](https://extension.js.org/)
- [Extension.js repository and setup instructions](https://github.com/extension-js/extension.js)
- [Extension.js telemetry documentation](https://github.com/extension-js/extension.js/blob/main/docs/TELEMETRY.md)
