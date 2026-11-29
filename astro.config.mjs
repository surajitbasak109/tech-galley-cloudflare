// @ts-check
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import cloudflare from "@astrojs/cloudflare";
import tailwindcss from "@tailwindcss/vite";
import { tagExternalAnchors } from "./src/lib/outbound-links.mjs";

const outDir = "./dist/";

function tagOutboundLinks() {
  return {
    name: "tech-galley-outbound-links",
    hooks: {
      "astro:build:done"({ dir }) {
        function visit(directory) {
          for (const entry of readdirSync(directory, { withFileTypes: true })) {
            const path = new URL(entry.name + (entry.isDirectory() ? "/" : ""), directory);
            if (entry.isDirectory()) visit(path);
            else if (entry.name.endsWith(".html")) {
              const html = readFileSync(path, "utf8");
              writeFileSync(path, tagExternalAnchors(html));
            }
          }
        }
        visit(dir);
      },
    },
  };
}

export default defineConfig({
  adapter: cloudflare(),
  site: "https://tech-galley.surajitbasak.dev",
  outDir,
  integrations: [
    tagOutboundLinks(),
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
