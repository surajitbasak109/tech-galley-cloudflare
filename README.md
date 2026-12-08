# TechGalley

TechGalley is a static technology news site built with Astro and Markdown content collections. Its production URL on Cloudflare is [tech-galley.surajitbasak.dev](https://tech-galley.surajitbasak.dev/).

## Requirements

- Node.js 22.23.4 or newer
- pnpm

## Local development

```sh
pnpm install
pnpm run dev
```

Astro starts the development server at `http://localhost:4321` by default.

## Build and preview

```sh
pnpm run build
pnpm run preview
```

The production build is written to `dist/`. Preview it locally before publishing.

## Add an article

1. Copy `docs/article-template.md` into `src/content/news/` using a short, lowercase, hyphenated filename.
2. Fill in the required metadata and article sections. Keep new AI-drafted articles marked `draft: true` until approved.
3. Build the site with `pnpm run build` to check the content schema.
4. Preview the page and its links before publishing.

Articles require a title, date, summary, source URL, and category. Tags are optional and use lowercase, hyphenated values. See `src/content.config.ts` for the authoritative schema.

## Tool reviews

> [!TIP]
> Reviewing a tool you use? Start with the [Meta research prompt](docs/tool-reviews/meta-prompt.md), then log the review in the [tool review tracker](docs/tool-reviews/README.md).

The [growth roadmap](docs/tool-reviews/roadmap.md) covers the first reviews, how to work on them with Codex, and when to build a public Tools section.

Save Markdown reviews as `src/content/reviews/<tool-slug>.md` using the [review template](docs/tool-reviews/review-template.md). The Astro build validates `title`, `date` (quoted `YYYY-MM-DD`, when sources were checked), `summary`, `source` (HTTP or HTTPS), and one `category` from the [review categories](src/content/reviews/categories.ts). `tags` default to an empty list and `draft` defaults to `true`. The [metadata prompt](docs/tool-reviews/metadata-prompt.md) generates this frontmatter.

Set `image` to use a custom cover in the Tools list and on the review page. Add `imageAlt` and an optional `imageCaption` for the detail page. `geminiPrompt` is for editors. Omit `image` to use the default cover stored in R2. Keep local originals in the ignored `media/` directory, upload the corresponding object to local and remote R2 under `images/`, and check that `/media/images/…` loads in preview. Site icons and the default cover also use R2; their existing URLs are preserved by server endpoints.

Approve the review before setting `draft: false`. Run `pnpm run build` and `pnpm run preview`, then open `/tools/` to check the category and tag filters and follow the link to `/tools/<slug>/`. Drafts are excluded from both routes and the sitemap. The RSS feed contains news articles.

## Publishing

Cloudflare hosts the site. Check the project's GitHub integration for the production branch, build command, and output directory.

Astro uses the custom domain in `astro.config.mjs` for canonical URLs, the sitemap, and RSS. Keep the sitemap URL in `public/robots.txt` on the same domain.

## Project structure

- `src/content/news/` — article Markdown files
- `src/content/reviews/` — tool review Markdown files
- `src/pages/` — homepage, article, category, tag, About, and 404 routes
- `src/components/` — reusable Astro components
- `src/styles/` — global styles and Tailwind CSS
- `public/` — static assets and crawler files
- `docs/article-template.md` — starter template for articles
