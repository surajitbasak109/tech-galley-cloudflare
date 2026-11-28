// @ts-check
import { readFileSync } from "node:fs";
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import cloudflare from "@astrojs/cloudflare";
import tailwindcss from "@tailwindcss/vite";

const outDir = "./dist/";

export default defineConfig({
  adapter: cloudflare(),
  site: "https://tech-galley.surajitbasak109.workers.dev",
  outDir,
  integrations: [
    sitemap({
      filter(page) {
        const { pathname } = new URL(page);
        if (!pathname.startsWith("/tag/")) return true;

        // Use the published tag page's indexing decision as the source of truth.
        const directory = pathname.split("/").filter(Boolean).join("/");
        const file = new URL(
          `${outDir}client/${directory}/index.html`,
          import.meta.url,
        );
        return !readFileSync(file, "utf8").includes(
          'name="robots" content="noindex, follow"',
        );
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
