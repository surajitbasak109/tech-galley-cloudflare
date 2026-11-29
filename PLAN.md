# TechGalley: Plan

**Goal:** a free static news site. Upload a markdown file with metadata and it appears on the homepage.

**Stack:** Astro, Markdown, GitHub, Cloudflare Pages (no database, no backend)

**Repo:** `tech-galley`

Track completion in [PROGRESS.md](PROGRESS.md).

---

## Phase 0: Project setup

- Check that the installed Node.js version is supported by the current Astro release
- Create the project: `pnpm create astro@latest tech-galley` (if the repo folder already has files, create it elsewhere and copy it in)
- Add `.gitignore` entries for `node_modules/`, `dist/`, `.astro/`, `.env`
- Save the Node version in `.nvmrc`
- Commit `pnpm-lock.yaml` and push to GitHub

**Done when:** `pnpm run dev` and `pnpm run build` both succeed.

## Phase 1: Content model

- Create `src/content.config.ts`
- Define `title`, `date`, `summary`, `source`, `category`, `tags`, `draft`
- Use the editorial category list: `ai`, `apps`, `computing`, `mobile`, `social-media`, `evs-transportation`
- Allow only lowercase, hyphenated tags
- Create `src/content/news/`
- Add three sample articles, one of them with `draft: true`
- Add an article template at `docs/article-template.md`

Template:

```markdown
---
title: ""
date: 2026-11-28
summary: ""
source: "https://example.com/original"
category: "web"
tags: ["javascript"]
draft: true
---

## What happened

## Why it matters

## My understanding

## Takeaway
```

**Done when:** a file with missing or invalid metadata makes the build fail.

## Phase 2: Core pages

- Shared layout: `src/layouts/BaseLayout.astro`
- Homepage listing title links, newest first
- Article page: `src/pages/news/[id].astro`
- Source link on every article
- Hide drafts from every list and page
- Add `src/pages/404.astro`
- Add an About page

**Done when:** a new markdown file appears on the homepage and opens correctly, and the draft does not.

## Phase 3: Categories and tags

- `src/pages/category/[category].astro`
- `src/pages/tag/[tag].astro`
- Category and tag links on article pages
- Category links in the header

**Done when:** every category and tag link opens a page with the correct articles.

## Phase 4: Design and usability

- Mobile-friendly layout
- Readable typography and code blocks
- Header and footer
- Show date and summary in article lists
- Paginate the homepage once it passes about 20 articles
- Favicon

**Done when:** pages read well on a phone and a desktop, and keyboard navigation works.

## Phase 5: SEO

- Set `site` in `astro.config.mjs`
- Unique title and description on every page
- Canonical URL and Open Graph tags
- `NewsArticle` structured data on article pages
- Sitemap: `pnpm astro add sitemap`
- `public/robots.txt` pointing to the sitemap
- RSS feed using `@astrojs/rss`
- `noindex, follow` on tag pages with fewer than three articles
- Exclude those tag pages from the sitemap

**Done when:** the built HTML in `dist/` contains the correct tags and URLs.

## Phase 6: Quality checks

- `pnpm run build` completes without errors
- `pnpm run preview`: check home, article, category, tag and 404 pages
- No broken links
- Run Lighthouse and fix major issues
- No secrets in the repo
- Write the README with setup and publishing steps

**Done when:** all checks above pass on the production build.

## Phase 7: Cloudflare Pages hosting

Dashboard labels can change, so follow the closest match.

- Create a Cloudflare account
- Open **Workers & Pages**, create a **Pages** project and connect to Git
- Give access to the `tech-galley` repo only
- Production branch: `main`
- Framework preset: Astro
- Build command: `pnpm run build`
- Output directory: `dist`
- Set the `NODE_VERSION` environment variable to match `.nvmrc`
- Deploy
- Update `site` and `robots.txt` with the production URL listed in README.md, then push
- Push a test branch and check its preview deployment
- Optional: connect a custom domain (paid registration), then update both URLs again

**Done when:** the live site works and a push to `main` publishes a new article automatically.

## Phase 8: After launch

- Verify the site in Google Search Console and submit the sitemap
- Do the same in Bing Webmaster Tools
- Turn on Cloudflare Web Analytics
- Decide which copy is primary for articles also on WordPress
- Check Cloudflare's current terms before adding ads
- Add About, Contact and Privacy details needed for monetisation

**Done when:** the sitemap is accepted and analytics shows visits.

## Phase 9: Tool reviews and skill practice

- Keep a reusable [Meta research prompt](docs/tool-reviews/meta-prompt.md), a [review tracker](docs/tool-reviews/README.md), and a [growth roadmap](docs/tool-reviews/roadmap.md) in the repository.
- Pilot the workflow with three tools the author already uses. Each review includes a verified source, a hands-on example, a reader exercise, and the author's verdict.
- Agree on the content fields and URLs with the author before building a static Tools section with a browsable index and individual review pages.
- Verify that approved reviews appear in the Tools index and sitemap, and that drafts are absent from both and have no public page.

**Done when:** readers can find three approved reviews and follow a practice exercise in each. Drafts are excluded from the public site build.

---

## Publishing checklist (every article)

1. Copy the template into `src/content/news/` with a short, hyphenated file name.
2. Fill in the metadata and write the article.
3. Set `draft: false`.
4. Run `pnpm run build` (or check the preview deployment).
5. Push to `main`.
6. Open the live page and check the links.

## Later ideas (not in the first release)

- Search (for example, Pagefind)
- Browser editor (Pages CMS or Decap CMS)
- Newsletter signup
- Related articles
