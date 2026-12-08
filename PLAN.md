# TechGalley: Plan

**Goal:** a free static news site. Upload a markdown file with metadata and it appears on the homepage.

**Design objective** — Give TechGalley a professional editorial look that makes its news and practical tool reviews easy to read and use on any screen. Draw on proven interaction patterns from established sites, adapt them to TechGalley's visual identity, and check mobile, desktop, touch, and keyboard use for design changes.

- Keep primary navigation easy to scan with clear labels and polished, colorful icons that match the TechGalley brand.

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
- RSS feed using `@astrojs/rss` for published news and tool reviews
- `noindex, follow` on tag pages with fewer than three articles
- Exclude those tag pages from the sitemap

**Done when:** the built HTML in `dist/` contains the correct tags and URLs.

## Phase 6: Quality checks

- Add `utm_source=tech-galley` to outbound source and editorial links in generated pages. Preserve existing query parameters and fragments; leave internal links and page metadata unchanged.
- Add actions to download the current article or review as Markdown, print/save it as PDF, and share its canonical URL through suitable social platforms or copy link.
- Place the action toolbar above review content with clear save/share groups and recognizable platform styling that matches the site's design.
- Keep social sharing as reader initiated links; do not add third-party tracking scripts. Verify the Markdown contains the current page content and PDF print output omits navigation and action controls.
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
- Confirm the custom domain serves the homepage over HTTPS
- Use `https://tech-galley.surajitbasak.dev` as the production URL in `astro.config.mjs`, `public/robots.txt`, and `README.md`
- After the next deployment, verify the custom domain serves the site and the generated canonical URLs, sitemap, and RSS use that hostname
- Push a test branch and check its preview deployment

**Done when:** the live site works and a push to `main` publishes a new article automatically.

## Phase 8: After launch

- Verify the site in Google Search Console and submit the sitemap
- Do the same in Bing Webmaster Tools
- Turn on Cloudflare Web Analytics
- Decide which copy is primary for articles also on WordPress
- Check Cloudflare's current terms before adding ads
- Add About, Contact and Privacy details needed for monetisation

**Done when:** the sitemap is accepted and analytics shows visits.

## Phase 9: Tool review pilot

- Prepare the editorial workflow.
  - Keep the [Meta research prompt](docs/tool-reviews/meta-prompt.md), [review tracker](docs/tool-reviews/README.md), and [growth roadmap](docs/tool-reviews/roadmap.md) linked from the repository README.
  - Provide a [Markdown review template](docs/tool-reviews/review-template.md) with space for hands-on results, a reader exercise, sources, and the author's score.
  - Define one [review category](src/content/reviews/categories.ts) per tool and use it in review drafts and the metadata prompt.
- Produce three pilot reviews.
  - Pick three tools the author already uses and record one workflow and skill per tool in the tracker.
  - Run the research prompt, verify the primary sources, and record the platform, version or plan if relevant, and last-checked date.
  - Reproduce a task, write a practice exercise with a checkable result, and capture a limitation.
  - Have the author write or approve the verdict and final 1–5 rating. Mark each review Approved in the tracker.

**Done when:** the tracker links to three author-approved reviews, each with verified sources, a hands-on result, and an exercise a reader can follow.

## Phase 10: Public Tools directory

- Define and validate the review metadata.
  - Load Markdown from `src/content/reviews/` in a separate `reviews` collection. Require `title`, a quoted `YYYY-MM-DD` verification `date`, `summary`, an HTTP(S) `source`, and a `category` from `REVIEW_CATEGORIES`.
  - Default `tags` to an empty list and `draft` to `true`. Preserve explicit draft values. Keep tool type and the author's rating in the review body for the pilot and decide whether they need their own metadata before using them in public browsing.
  - Accept optional `image`, `imageAlt`, `imageCaption`, and `geminiPrompt`. Store the generation prompt for editorial use.
  - Check that the ChatGPT review builds and invalid review metadata fails validation.
- Build the Astro pages.
  - Feature up to five published rated reviews on the homepage, ordered by rating and then verification date, without client-side fetching.
  - Generate `/tools/` and `/tools/<slug>/` from the same query for reviews with `draft: false`.
  - Paginate the Tools directory into static pages of 10 reviews, with visible shown/total/remaining counts and keyboard-accessible previous/next links.
  - Add category and tag filters to the index and link to Tools from the shared navigation. Keep the review list accessible without JavaScript.
  - Add an `/tools/ai-assistants/` learning category page that lists published reviews and provides a clear path from the Tools index and review breadcrumb.
  - Give the Category and Topic dropdowns a responsive layout, clear selected and focus states, and native keyboard and touch behavior. Style the menu where the browser supports it.
  - Surface useful review details in the listing so readers can choose what to practice. Show the workflow summary, verification date, category, and key topics, and preserve filter selections in the URL.
  - Use the shared layout for titles, descriptions, and canonical URLs. Show the last-checked date, category, and official source on each review.
  - Give long reviews a readable article layout and link directly to their sections and practice exercise using the Markdown headings.
  - Give comparison tables a clear educational reading hierarchy and allow horizontal scrolling on narrow screens.
  - Style review code blocks for comfortable reading and add a keyboard accessible copy control to every block.
  - Show a custom cover when `image` is present and the R2-hosted default otherwise. Use the same selection on the list and detail pages. Show a custom cover's alt text and optional caption on the detail page.
  - Support an optional author rating from 1 to 5 and show it with five active/inactive stars near the top of each review and in review cards.
  - Confirm how to capture tool type before adding dedicated browsing or display for that field.
- Verify the release.
  - Build and preview the index, an approved review, and a draft URL. Check mobile layout and keyboard navigation.
  - Preview one review with a custom cover and one without. Verify that both images load, the custom caption renders, and the generation prompt stays out of the page.
  - Verify that approved review URLs appear in the sitemap and shared RSS feed, drafts have no page, sitemap, or feed entry, and RSS items from both collections sort by date.
  - After authorized publication, check the live pages and link them from the tracker.

**Done when:** readers can navigate to the three pilot reviews and complete their exercises. The production build excludes drafts from the index, individual pages, sitemap, and RSS.

## Phase 11: Learning paths and review upkeep

- Publish a first learning path once enough related reviews are available.
  - Choose a skill and order published exercises from setup to a finished outcome.
  - Add prerequisites and a way for a reader to verify the result.
- Keep reviews useful as tools change.
  - Flag stale guidance in the tracker when pricing, availability, or steps change.
  - Re-run the exercise, record the new verification date, and update the published review.

**Done when:** readers can complete one learning path using published reviews and the tracker records the latest verification date for each review in the path.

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
