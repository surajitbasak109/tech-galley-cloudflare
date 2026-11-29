# TechGalley: Progress

Task details and templates are in [PLAN.md](PLAN.md).

## How to use this file

- Tick a task (`[x]`) when it is finished.
- Move to the next phase only when its "Done when" check passes.
- Update the status table and log after each session.
- If a task changes, update both files.

Status values: `Not started`, `In progress`, `Done`, `Blocked`

## Status

| Phase | Name                            | Status      | Completed on |
| ----- | ------------------------------- | ----------- | ------------ |
| 0     | Project setup                   | Done        | 28/11/2026   |
| 1     | Content model                   | Done        | 28/11/2026   |
| 2     | Core pages                      | Done        | 28/11/2026   |
| 3     | Categories and tags             | Done        | 28/11/2026   |
| 4     | Design and usability            | Done        | 28/11/2026   |
| 5     | SEO                             | Done        | 28/11/2026   |
| 6     | Quality checks                  | In progress |              |
| 7     | Cloudflare Pages hosting        | Not started |              |
| 8     | After launch                    | Not started |              |
| 9     | Tool reviews and skill practice | In progress |              |

## Phase 0: Project setup

- [x] Check that the installed Node.js version is supported by the current Astro release
- [x] Create the project: `pnpm create astro@latest tech-galley` (if the repo folder already has files, create it elsewhere and copy it in)
- [x] Add `.gitignore` entries for `node_modules/`, `dist/`, `.astro/`, `.env`
- [x] Save the Node version in `.nvmrc`
- [x] Commit `pnpm-lock.yaml` and push to GitHub

**Done when:** `pnpm run dev` and `pnpm run build` both succeed.

## Phase 1: Content model

- [x] Create `src/content.config.ts`
- [x] Define `title`, `date`, `summary`, `source`, `category`, `tags`, `draft`
- [x] Set categories: `ai`, `apps`, `computing`, `mobile`, `social-media`, `evs-transportation`
- [x] Allow only lowercase, hyphenated tags
- [x] Create `src/content/news/`
- [x] Add three sample articles, one of them with `draft: true`
- [x] Add an article template at `docs/article-template.md`

**Done when:** a file with missing or invalid metadata makes the build fail.

## Phase 2: Core pages

- [x] Shared layout: `src/layouts/BaseLayout.astro`
- [x] Homepage listing title links, newest first
- [x] Article page: `src/pages/news/[id].astro`
- [x] Source link on every article
- [x] Hide drafts from every list and page
- [x] Add `src/pages/404.astro`
- [x] Add an About page

**Done when:** a new markdown file appears on the homepage and opens correctly, and the draft does not.

## Phase 3: Categories and tags

- [x] `src/pages/category/[category].astro`
- [x] `src/pages/tag/[tag].astro`
- [x] Category and tag links on article pages
- [x] Category links in the header

**Done when:** every category and tag link opens a page with the correct articles.

## Phase 4: Design and usability

- [x] Mobile-friendly layout
- [x] Readable typography and code blocks
- [x] Header and footer
- [x] Show date and summary in article lists
- [ ] Paginate the homepage once it passes about 20 articles (deferred, two published)
- [x] Favicon

**Done when:** pages read well on a phone and a desktop, and keyboard navigation works.

## Phase 5: SEO

- [x] Set `site` in `astro.config.mjs`
- [x] Unique title and description on every page
- [x] Canonical URL and Open Graph tags
- [x] `NewsArticle` structured data on article pages
- [x] Sitemap: `pnpm astro add sitemap`
- [x] `public/robots.txt` pointing to the sitemap
- [x] RSS feed using `@astrojs/rss`
- [x] `noindex, follow` on tag pages with fewer than three articles
- [x] Exclude those tag pages from the sitemap

**Done when:** the built HTML in `dist/` contains the correct tags and URLs.

## Phase 6: Quality checks

- [x] `pnpm run build` completes without errors
- [x] `pnpm run preview`: check home, article, category, tag and 404 pages
- [x] No broken internal routes or fragment links in the production build
- [ ] Run Lighthouse and fix major issues
- [x] No secrets found in tracked project files or local `.env` files
- [x] Write the README with setup and publishing steps

**Done when:** all checks above pass on the production build.

## Phase 7: Cloudflare Pages hosting

- [ ] Create a Cloudflare account
- [ ] Open **Workers & Pages**, create a **Pages** project and connect to Git
- [ ] Give access to the `tech-galley` repo only
- [ ] Production branch: `main`
- [ ] Framework preset: Astro
- [ ] Build command: `pnpm run build`
- [ ] Output directory: `dist`
- [ ] Set the `NODE_VERSION` environment variable to match `.nvmrc`
- [ ] Deploy
- [ ] Update `site` and `robots.txt` with the production URL listed in README.md, then push
- [ ] Push a test branch and check its preview deployment
- [ ] Optional: connect a custom domain (paid registration), then update both URLs again

**Done when:** the live site works and a push to `main` publishes a new article automatically.

## Phase 8: After launch

- [ ] Verify the site in Google Search Console and submit the sitemap
- [ ] Do the same in Bing Webmaster Tools
- [ ] Turn on Cloudflare Web Analytics
- [ ] Decide which copy is primary for articles also on WordPress
- [ ] Check Cloudflare's current terms before adding ads
- [ ] Add About, Contact and Privacy details needed for monetisation

**Done when:** the sitemap is accepted and analytics shows visits.

## Phase 9: Tool reviews and skill practice

- [x] Add the reusable Meta prompt, review tracker, and growth roadmap. Link them from the README.
- [ ] Test the workflow with three tools the author already uses and approve the reviews.
- [ ] Agree on the content fields and URLs, then build the public Tools section.
- [ ] Verify that approved reviews appear in the Tools index and sitemap and that drafts have no public page.

**Done when:** readers can find three approved reviews and follow a practice exercise in each. Drafts are excluded from the public site build.

---

## Progress log

| Date       | Phase    | What was done                                                                                                                                      | Next step                                           | Blockers                        |
| ---------- | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------- | ------------------------------- |
| 2026-11-28 | Planning | Plan created                                                                                                                                       | Start Phase 0                                       | None                            |
| 2026-11-28 | 0        | Astro project set up; build, dev and preview checked                                                                                               | Commit and push                                     | None                            |
| 2026-11-28 | 1        | Content schema, template and samples added; invalid metadata fails build                                                                           | Start Phase 2                                       | None                            |
| 2026-11-28 | 2        | Layout, homepage, article, 404 and About pages added; drafts hidden                                                                                | Start Phase 3                                       | None                            |
| 2026-11-28 | 3        | Category and tag pages and links added                                                                                                             | Start Phase 4                                       | None                            |
| 2026-11-28 | 4        | Styled shared layout and lists, added favicon, verified build and keyboard navigation at 320px and 1280px                                          | Start Phase 5                                       | None                            |
| 2026-11-28 | 5        | Verified metadata on 11 pages, RSS, sitemap, and thin-tag exclusions using the reserved techgalley.example hostname                                | Start Phase 6 and replace placeholder at deployment | None                            |
| 2026-11-28 | 5        | Recorded the production Workers subdomain in README.md and verified the generated URLs in local preview                                            | Start Phase 6                                       | None                            |
| 2026-11-28 | 6        | Corrected two article categories, built 53 pages, and checked the affected articles and listings in preview                                        | Continue quality checks                             | None                            |
| 2026-11-29 | 6        | Replaced the starter README, fixed the featured Computing URL and skip-link targets; production preview routes and 54-page internal-link scan pass | Run Lighthouse                                      | Lighthouse CLI is not installed |
| 2026-11-29 | 9        | Added the Meta prompt, review tracker, and growth roadmap. Checked Markdown links, built the site, and checked existing routes in preview.         | Pilot a review with a tool the author uses          | None                            |
