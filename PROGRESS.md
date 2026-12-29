# TechGalley: Progress

Task details and templates are in [PLAN.md](PLAN.md).

## How to use this file

- Tick a task (`[x]`) when it is finished.
- Move to the next phase only when its "Done when" check passes.
- Update the status table and log after each session.
- If a task changes, update both files.

Status values: `Not started`, `In progress`, `Done`, `Blocked`

## Status

| Phase | Name                             | Status      | Completed on |
| ----- | -------------------------------- | ----------- | ------------ |
| 0     | Project setup                    | Done        | 28/11/2026   |
| 1     | Content model                    | Done        | 28/11/2026   |
| 2     | Core pages                       | Done        | 28/11/2026   |
| 3     | Categories and tags              | Done        | 28/11/2026   |
| 4     | Design and usability             | Done        | 28/11/2026   |
| 5     | SEO                              | Done        | 28/11/2026   |
| 6     | Quality checks                   | In progress |              |
| 7     | Cloudflare Pages hosting         | In progress |              |
| 8     | After launch                     | Not started |              |
| 9     | Tool review pilot                | In progress |              |
| 10    | Public Tools directory           | In progress |              |
| 11    | Learning paths and review upkeep | Not started |              |

## Tool reviews checklist

**Pilot progress** — 0 of 3 tools selected and 0 of 3 reviews approved.

- [x] Prepare the [Meta prompt](docs/tool-reviews/meta-prompt.md), [review template](docs/tool-reviews/review-template.md), and [review tracker](docs/tool-reviews/README.md).
- [x] Define the 25 [reviews-only categories](src/content/reviews/categories.ts) and classify the ChatGPT example as `ai-assistants`.
- [x] Add the separate Astro `reviews` collection and validate its frontmatter.
- [ ] **Next** — Choose the first tool you use regularly and add one everyday task and skill to the tracker.
- [ ] Research the tool, verify primary sources, and record when you checked them.
- [ ] Try the task, record the result and one limitation, and draft a reader exercise with an expected result.
- [ ] Approve your verdict and 1–5 rating. Repeat for two more tools to finish the [pilot](#phase-9-tool-review-pilot).
- [x] Build the [Tools directory](#phase-10-public-tools-directory) and review detail pages with category and tag filters.
- [x] Show review-specific cover images or the R2-hosted default cover on both Tools views.
- [x] Verify that drafts stay out of the index, public pages, sitemap, and RSS feed.
- [ ] Verify that readers can find all three author-approved pilot reviews.
- [ ] Once enough related reviews are live, connect their exercises into a [learning path](#phase-11-learning-paths-and-review-upkeep).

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

- [x] Add a colorful, accessible Tools icon and highlighted hover/current-page state to the main navigation.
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
- [x] RSS feed using `@astrojs/rss` for published news and tool reviews
- [x] `noindex, follow` on tag pages with fewer than three articles
- [x] Exclude those tag pages from the sitemap

**Done when:** the built HTML in `dist/` contains the correct tags and URLs.

## Phase 6: Quality checks

- [x] Add the TechGalley source parameter to outbound links in generated pages without changing internal links or metadata.
- [ ] Add article and review actions for Markdown download, PDF print/save, and sharing through Facebook, LinkedIn, WhatsApp, and copy link.
- [x] Connect the shared actions component to published tool review pages and generate review-specific Markdown downloads.
- [x] Move the tool review actions above the article and style them as grouped save and share controls.
- [ ] Verify Markdown download content, print layout, share URLs, and keyboard accessible controls in preview.
- [x] `pnpm run build` completes without errors
- [x] `pnpm run preview`: check home, article, category, tag and 404 pages
- [x] No broken internal routes or fragment links in the production build
- [ ] Run Lighthouse and fix major issues
- [x] No secrets found in tracked project files or local `.env` files
- [x] Write the README with setup and publishing steps

**Done when:** all checks above pass on the production build.

## Phase 7: Cloudflare Pages hosting

- [x] Create a Cloudflare account
- [x] Open **Workers & Pages**, create a **Pages** project and connect to Git
- [x] Give access to the `tech-galley` repo only
- [x] Production branch: `main`
- [x] Framework preset: Astro
- [x] Build command: `pnpm run build`
- [x] Output directory: `dist`
- [x] Set the `NODE_VERSION` environment variable to match `.nvmrc`
- [x] Deploy
- [x] Confirm the custom domain serves the homepage over HTTPS
- [x] Set the custom production URL in `astro.config.mjs`, `public/robots.txt`, and `README.md`
- [ ] After deployment, verify the custom domain serves the site and the generated canonical URLs, sitemap, and RSS use that hostname
- [ ] Push a test branch and check its preview deployment

**Done when:** the live site works and a push to `main` publishes a new article automatically.

## Phase 8: After launch

- [x] Add the supplied Google Tag Manager snippet to the shared layout.
- [ ] Verify Google analytics receives visits after deployment and container configuration.
- [ ] Verify the site in Google Search Console and submit the sitemap
- [ ] Do the same in Bing Webmaster Tools
- [ ] Turn on Cloudflare Web Analytics
- [ ] Decide which copy is primary for articles also on WordPress
- [ ] Check Cloudflare's current terms before adding ads
- [ ] Add About, Contact and Privacy details needed for monetisation

**Done when:** the sitemap is accepted and analytics shows visits.

## Phase 9: Tool review pilot

- [x] Prepare the editorial workflow.
  - [x] Link the Meta prompt, review tracker, and growth roadmap from the repository README.
  - [x] Add the reusable Markdown review template and link it from the tracker.
  - [x] Define the review categories and align the metadata prompt with them.
- [ ] Produce three pilot reviews.
  - [ ] Choose three tools and record a workflow and skill for each in the tracker.
  - [ ] Run the Meta prompt, verify primary sources, and record the platform, version or plan as relevant, and last-checked date.
  - [ ] Test each workflow and write an exercise with a checkable result and a limitation.
  - [ ] Record the author's approved verdict and 1–5 rating for each review, link the review, and mark it Approved in the tracker.

**Done when:** three author-approved reviews are linked from the tracker, each with verified sources, a hands-on result, and an exercise.

## Phase 10: Public Tools directory

- [x] Define and validate the review metadata.
  - [x] Load Markdown from `src/content/reviews/` and validate the required fields and review category.
  - [x] Default missing `tags` to `[]` and missing `draft` to `true`.
  - [x] Accept optional `image`, `imageAlt`, `imageCaption`, and `geminiPrompt` fields.
  - [x] Check that the ChatGPT review builds and invalid metadata fails validation.
- [ ] Build the static Astro pages.
  - [x] Feature up to five highest-rated published reviews on the homepage, using verification date to break ties.
  - [x] Paginate the Tools directory into static pages of 10 and show the number displayed and remaining.
  - [x] Generate `/tools/` and `/tools/<slug>/` from one query for reviews with `draft: false`.
  - [x] Add category and tag filters, a shared navigation link, and a readable list with JavaScript disabled.
  - [x] Add the AI Assistants category page with published reviews, a beginner workflow, and links from the directory and review breadcrumb.
  - [x] Style responsive Category and Topic dropdowns, including their selected and keyboard focus states.
  - [x] Redesign the listing around exercise summaries, verification dates, and topics. Verify shareable filters, keyboard controls, and mobile layout.
  - [x] Add page metadata, verification date, and source links.
  - [x] Build a responsive review layout with a contents list and a direct link to the practice exercise.
  - [x] Style Markdown comparison tables for readable headers, rows, and narrow-screen scrolling.
  - [x] Validate an optional 1–5 review rating and display it in the first screen of review pages and cards using yellow and gray stars.
  - [x] Improve code block readability and add per-block copy controls.
  - [x] Use the supplied cover or the R2-hosted default in both views. Show the custom caption and alt text on review pages.
  - [ ] Decide whether tool type and rating need dedicated frontmatter fields for display and browsing.
- [ ] Verify the release.
  - [x] Check the build, preview routes, mobile layout, and keyboard navigation for the index and detail page.
  - [x] Verify that both cover variants load on mobile and desktop and the generation prompt stays out of the rendered HTML.
  - [x] Verify sitemap and RSS inclusion for published reviews and draft exclusion.
  - [ ] Verify that readers can find and complete the exercises in all three author-approved pilot reviews.
  - [ ] Check live pages after authorized publication and link them from the tracker.

**Done when:** readers can navigate to the three pilot reviews and complete their exercises. The production build excludes drafts from the index, individual pages, sitemap, and RSS.

## Phase 11: Learning paths and review upkeep

- [ ] Publish a first learning path from related reviews.
  - [ ] Order the exercises and document prerequisites.
  - [ ] Define how the reader can verify the finished outcome.
- [ ] Refresh tool reviews when details change.
  - [ ] Use the tracker to flag stale guidance.
  - [ ] Recheck the sources and exercise and update the verification date.

**Done when:** one learning path can be completed with published exercises and the tracker records the latest verification date for every review in that path.

---

## Progress log

| Date       | Phase     | What was done                                                                                                                                                                                                                        | Next step                                                                        | Blockers                                                                       |
| ---------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| 2026-12-29 | 8 | Added the supplied Google Tag Manager snippet; build passed and preview homepage includes it. | Verify container configuration and visits after deployment | Deployment and visit data pending |
| 2026-12-08 | 8         | Added the supplied Cloudflare Web Analytics beacon to the shared layout; the build passed and sampled pages include one beacon.                                                                                                      | Verify analytics after authorized deployment                                     | Live deployment and visit data pending                                         |
| 2026-12-08 | 8 | Added Google and Bing site verification tags; build and homepage metadata checked. | Deploy and verify ownership in both webmaster tools | Deployment pending |
| 2026-12-08 | 7         | Moved editorial images and existing site graphics to local and remote R2, preserved existing asset URLs, and checked the build and local media responses.                                                                            | Verify media URLs after authorized deployment                                    | Remote production URLs await deployment                                        |
| 2026-12-08 | 4         | Expanded news headline width and made its font size responsive; the build passed.                                                                                                                                                    | Check headline layout at mobile and desktop widths                               | Browser access unavailable                                                     |
| 2026-12-08 | Editorial | Added a conceptual cover and two explanatory diagrams to the AI learning guide; the build passed.                                                                                                                                    | Check images in preview and test the exercise                                    | Browser access unavailable; exercise not yet tested                            |
| 2026-12-08 | 4         | Softened article contents link weight; the build passed.                                                                                                                                                                             | Check navigation in preview                                                      | Browser access unavailable                                                     |
| 2026-12-08 | 4         | Changed article contents to match the review sidebar layout; the build passed.                                                                                                                                                       | Check navigation in preview at mobile and desktop widths                         | Browser access unavailable                                                     |
| 2026-12-08 | 4         | Added article contents navigation with nested H3 links; the build and generated anchor check passed.                                                                                                                                 | Check navigation in preview at mobile and desktop widths                         | Browser access unavailable                                                     |
| 2026-12-08 | 4         | Added shared labeled code-block headers and copy controls for news and reviews; the build passed.                                                                                                                                    | Check layout and copy controls in preview at mobile and desktop widths           | Browser access unavailable                                                     |
| 2026-12-08 | Editorial | Drafted the developer learning guide's author perspective at the author's request; the build passed.                                                                                                                                 | Author review of the perspective                                                 | None                                                                           |
| 2026-12-08 | 4         | Added vertical spacing around news article code blocks; the build passed.                                                                                                                                                            | Check code blocks in preview                                                     | Browser access unavailable                                                     |
| 2026-12-08 | Editorial | Drafted an AI-assisted developer learning guide using a small Fetch API exercise; the build passed.                                                                                                                                  | Review the guide and test the exercise                                           | Exercise not yet tested                                                        |
| 2026-12-08 | 9         | Replaced the Extension.js workflow figure with a cross-browser pipeline diagram; the build passed.                                                                                                                                   | Check the diagram in preview and test the exercise                               | Browser access unavailable; hands-on test pending                              |
| 2026-12-08 | 10        | Nested review contents H3 links beneath their H2 parents; the build and generated anchor checks passed.                                                                                                                              | Check contents navigation in preview at mobile and desktop widths                | Browser access unavailable                                                     |
| 2026-12-08 | 4         | Moved the shared caption accent to the top to distinguish it from blockquotes; the build passed.                                                                                                                                     | Check captions in preview at mobile and desktop widths                           | Browser access unavailable                                                     |
| 2026-12-08 | 4         | Added a shared editorial caption treatment for news and reviews; the build passed.                                                                                                                                                   | Check captions in preview at mobile and desktop widths                           | Browser access unavailable                                                     |
| 2026-12-08 | 9         | Added a conceptual Extension.js workflow diagram and review figure styling; the build passed.                                                                                                                                        | Check the diagram in preview and test the exercise                               | Browser access unavailable; hands-on test pending                              |
| 2026-12-08 | 9         | Drafted a provisional Extension.js verdict without a rating; the build passed.                                                                                                                                                       | Test the exercise and author-review the verdict                                  | Hands-on test pending                                                          |
| 2026-12-08 | 9         | Added a conceptual AI-generated cover to the Extension.js review; the build passed.                                                                                                                                                  | Check the cover in preview and test the exercise                                 | Browser access unavailable; hands-on test pending                              |
| 2026-12-08 | 9         | Drafted an Extension.js developer-tool review from official sources; the build passed. The exercise remains untested.                                                                                                                | Run the exercise and obtain the author's verdict and rating                      | Hands-on test pending                                                          |
| 2026-12-08 | Editorial | Added an illustrative post-quantum migration path to the article; the build passed.                                                                                                                                                  | Check the diagram in preview at mobile and desktop widths                        | Browser access unavailable                                                     |
| 2026-12-08 | Editorial | Drafted the post-quantum article's author perspective at the author's request; the build passed.                                                                                                                                     | Author review of the perspective                                                 | None                                                                           |
| 2026-12-08 | Editorial | Added factual roadmap and connection-security SVG graphics to the post-quantum draft; the build passed.                                                                                                                              | Check images in preview after author review                                      | Browser access unavailable                                                     |
| 2026-12-08 | Editorial | Drafted the Cloudflare post-quantum news analysis with verified sources; the build passed and public output excludes the draft.                                                                                                      | Author review and perspective                                                    | None                                                                           |
| 2026-12-08 | Editorial | Drafted the Varlock article's author perspective at the author's request; the build passed.                                                                                                                                          | Author review of the perspective                                                 | None                                                                           |
| 2026-12-08 | Editorial | Replaced the Varlock workflow image with a balanced configuration comparison SVG; the build passed.                                                                                                                                  | Review the diagram in preview at mobile and desktop widths                       | Browser access unavailable                                                     |
| 2026-12-08 | Editorial | Created and added a conceptual cover and configuration diagram to the Varlock article; the build passed.                                                                                                                             | Review images and article in preview                                             | Browser access unavailable                                                     |
| 2026-12-08 | Editorial | Drafted the Cloudflare and Varlock news analysis; the build passed and generated public output excludes the draft.                                                                                                                   | Author review and perspective                                                    | None                                                                           |
| 2026-12-08 | Editorial | Replaced the Sierra workflow illustration with a source-based parallel-agent diagram; the build passed.                                                                                                                              | Check the diagram in preview at mobile and desktop widths                        | Browser access unavailable                                                     |
| 2026-12-08 | Editorial | Added a source-contextualized agent policy comparison diagram to the Greenlight article; the build passed.                                                                                                                           | Check the diagram in preview at mobile and desktop widths                        | Browser access unavailable                                                     |
| 2026-12-08 | Editorial | Drafted the Greenlight article's author perspective at the author's request; the build passed.                                                                                                                                       | Author review of the perspective                                                 | None                                                                           |
| 2026-12-08 | 4         | Added shared purple markers and spacing for news and review lists; build and generated markup checks passed.                                                                                                                         | Check lists in preview at mobile and desktop widths                              | Browser access unavailable                                                     |
| 2026-12-08 | Editorial | Uploaded the Greenlight images to local and remote R2 and added them to the article; the build passed.                                                                                                                               | Review the article and images in preview                                         | Browser access unavailable                                                     |
| 2026-12-08 | Editorial | Created a conceptual cover and a labeled hypothetical refund diagram for the AWS Greenlight article.                                                                                                                                 | Review the images and article                                                    | None                                                                           |
| 2026-12-08 | Editorial | Drafted an AWS Greenlight news analysis with a hypothetical refund example; the build passed and public output excludes the draft.                                                                                                   | Author review and perspective                                                    | None                                                                           |
| 2026-12-08 | Editorial | Changed the news quote mark to purple and removed rounded corners; the build passed.                                                                                                                                                 | Check the blockquote in preview at mobile and desktop widths                     | Browser access unavailable                                                     |
| 2026-12-08 | Editorial | Refined news blockquotes with a purple quote badge and soft gradient; the build passed.                                                                                                                                              | Check the blockquote in preview at mobile and desktop widths                     | Browser access unavailable                                                     |
| 2026-12-08 | Editorial | Styled news blockquotes with a subtle background, border, and quotation mark; the build passed.                                                                                                                                      | Check the blockquote in preview at mobile and desktop widths                     | Browser access unavailable                                                     |
| 2026-12-08 | Editorial | Drafted the Sierra article's author perspective at the author's request; the build passed.                                                                                                                                           | Author review of the perspective                                                 | None                                                                           |
| 2026-12-08 | Editorial | Added emphasis to key claims and practical advice in the Sierra article; the build passed.                                                                                                                                           | Review the article before publication                                            | None                                                                           |
| 2026-12-08 | Editorial | Added spacing between consecutive news article paragraphs; the build passed.                                                                                                                                                         | Check article typography in preview at mobile and desktop widths                 | Browser access unavailable                                                     |
| 2026-12-08 | Editorial | Added spacing and a semantic caption for the Sierra workflow diagram; the build passed.                                                                                                                                              | Check the figure in preview at mobile and desktop widths                         | Browser access unavailable                                                     |
| 2026-12-08 | Editorial | Created a conceptual cover and source-attributed workflow diagram for the Sierra news draft.                                                                                                                                         | Review the images and draft before publication                                   | None                                                                           |
| 2026-12-08 | Editorial | Simplified the Sierra news draft and strengthened its explanation of why the reported workflow matters.                                                                                                                              | Author review and approval before publication                                    | None                                                                           |
| 2026-12-08 | Editorial | Drafted a news analysis of Sierra's reported Codex workflow, with source attribution and an empty author perspective.                                                                                                                | Author review and approval before publication                                    | None                                                                           |
| 2026-11-28 | Planning  | Plan created                                                                                                                                                                                                                         | Start Phase 0                                                                    | None                                                                           |
| 2026-11-28 | 0         | Astro project set up; build, dev and preview checked                                                                                                                                                                                 | Commit and push                                                                  | None                                                                           |
| 2026-11-28 | 1         | Content schema, template and samples added; invalid metadata fails build                                                                                                                                                             | Start Phase 2                                                                    | None                                                                           |
| 2026-11-28 | 2         | Layout, homepage, article, 404 and About pages added; drafts hidden                                                                                                                                                                  | Start Phase 3                                                                    | None                                                                           |
| 2026-11-28 | 3         | Category and tag pages and links added                                                                                                                                                                                               | Start Phase 4                                                                    | None                                                                           |
| 2026-11-28 | 4         | Styled shared layout and lists, added favicon, verified build and keyboard navigation at 320px and 1280px                                                                                                                            | Start Phase 5                                                                    | None                                                                           |
| 2026-11-28 | 5         | Verified metadata on 11 pages, RSS, sitemap, and thin-tag exclusions using the reserved techgalley.example hostname                                                                                                                  | Start Phase 6 and replace placeholder at deployment                              | None                                                                           |
| 2026-11-28 | 5         | Recorded the production Workers subdomain in README.md and verified the generated URLs in local preview                                                                                                                              | Start Phase 6                                                                    | None                                                                           |
| 2026-11-28 | 6         | Corrected two article categories, built 53 pages, and checked the affected articles and listings in preview                                                                                                                          | Continue quality checks                                                          | None                                                                           |
| 2026-11-29 | 6         | Replaced the starter README, fixed the featured Computing URL and skip-link targets; production preview routes and 54-page internal-link scan pass                                                                                   | Run Lighthouse                                                                   | Lighthouse CLI is not installed                                                |
| 2026-11-29 | 9         | Added the Meta prompt, review tracker, and growth roadmap. Checked Markdown links, built the site, and checked existing routes in preview.                                                                                           | Pilot a review with a tool the author uses                                       | None                                                                           |
| 2026-11-29 | 9         | Added the review template and broke the pilot, public directory, and learning paths into phases with subtasks. Checked Markdown links and built the site.                                                                            | Choose the pilot tools and confirm the proposed directory routes and fields      | None for the pilot                                                             |
| 2026-11-29 | 9         | Reconciled the Tools checklists with the plan and recorded the pilot count, next actions, and release dependencies.                                                                                                                  | Choose the first tool and an everyday task                                       | Public directory awaits author approval of routes and content fields           |
| 2026-11-29 | 9         | Added a checklist at the top of the progress tracker, with links to the detailed phases.                                                                                                                                             | Choose the first tool and record a task and skill                                | Public directory awaits author approval of routes and content fields           |
| 2026-11-29 | 9         | Defined 25 review categories, aligned the metadata prompt, and classified the ChatGPT draft as `ai-assistants`.                                                                                                                      | Validate categories and add browsing in Phase 10                                 | Public directory awaits author approval of routes and remaining content fields |
| 2026-11-29 | 10        | Added the reviews collection and aligned the template and docs with the ChatGPT frontmatter. Verified the defaults, rejection of invalid metadata, a clean build, and news pages and RSS in preview.                                 | Confirm the public Tools routes and finish the pilot reviews                     | Public routes await confirmation                                               |
| 2026-11-29 | 10        | Built the static Tools index and review pages, added filters and navigation, and verified responsive preview, keyboard access, sitemap, RSS, and draft exclusion.                                                                    | Finish the three pilot reviews and confirm whether to add type and rating fields | Author-approved pilot reviews and release checks are pending                   |
| 2026-11-29 | 10        | Added cover metadata and bundled WebP illustrations. Verified the custom and default covers, caption, alt text, and editorial prompt handling in production preview.                                                                 | Continue the pilot reviews                                                       | Author-approved pilot reviews and release checks are pending                   |
| 2026-11-29 | 10        | Redesigned the Tools listing to highlight what readers can practice. Verified filter combinations, shareable URLs, keyboard use, and the desktop and mobile layouts.                                                                 | Continue the pilot reviews                                                       | Author-approved pilot reviews and release checks are pending                   |
| 2026-11-29 | 10        | Refined the Browse reviews heading with smaller, bolder type and a purple accent. Verified it in the build and in mobile and desktop preview.                                                                                        | Continue the pilot reviews                                                       | Author-approved pilot reviews and release checks are pending                   |
| 2026-11-29 | 10        | Switched Tools listing headings to self-hosted Inter and bundled its license. Verified the font loads and the layout fits in mobile and desktop preview.                                                                             | Continue the pilot reviews                                                       | Author-approved pilot reviews and release checks are pending                   |
| 2026-11-29 | 7         | Confirmed the live custom domain serves the homepage. Updated Astro, robots.txt, and README and verified the new domain in canonical URLs, Open Graph, structured data, sitemap, and RSS in local production preview.                | Verify the same outputs after the next authorized deployment                     | The live homepage still serves the previous canonical URL                      |
| 2026-11-29 | 10        | Pointed Astro and the review instructions to `src/content/reviews/` and quoted the FFmpeg draft date. Verified the build, ChatGPT URL, and draft exclusion in preview.                                                               | Continue the pilot reviews                                                       | Author-approved pilot reviews and release checks are pending                   |
| 2026-11-29 | 10        | Redesigned the review filters and recorded the project-wide design standard in `AGENTS.md` and `PLAN.md`. Verified touch, keyboard, layout at phone, tablet, and desktop widths, and the native fallback with menu styling disabled. | Continue the pilot reviews                                                       | Author-approved pilot reviews and release checks are pending                   |
| 2026-11-29 | 10        | Redesigned review detail pages with a clear introduction, section links, a practice exercise shortcut, and readable typography. Checked the ChatGPT page at phone, tablet, and desktop widths with JavaScript disabled.              | Continue the pilot reviews                                                       | Author-approved pilot reviews and release checks are pending                   |
| 2026-11-29 | 6         | Added `utm_source=tech-galley` to outbound source and Markdown links at build time. Checked existing query strings, fragments, and generated review links.                                                                           | Continue quality checks                                                          | Lighthouse remains pending                                                     |
| 2026-11-29 | 10        | Styled review Markdown tables with a distinct header, spaced rows, and horizontal scrolling on phones.                                                                                                                               | Continue the pilot reviews                                                       | Author-approved pilot reviews and release checks are pending                   |
| 2026-11-29 | 10        | Added the AI Assistants category landing page and linked it from Tools and review breadcrumbs.                                                                                                                                       | Continue the pilot reviews                                                       | Author-approved pilot reviews and release checks are pending                   |
| 2026-11-29 | 6         | Planned downloads and reader initiated sharing for articles and tool reviews. Added the initial ArticleActions component; page integration and preview checks remain.                                                                | Complete actions and verify generated files and sharing links                    | PDF uses browser print-to-save                                                 |
| 2026-11-29 | 10        | Moved the review share/download toolbar above the content and grouped the controls with platform cues and responsive styling.                                                                                                        | Check toolbar at phone and desktop sizes                                         | None                                                                           |
| 2026-11-29 | 10        | Increased review code block size and contrast, added spacing and a copy button to each block.                                                                                                                                        | Continue the pilot reviews                                                       | None                                                                           |
| 2026-11-29 | 4         | Added a gradient tool icon and polished hover/current-page treatment to the Tools navigation link.                                                                                                                                   | Continue quality checks                                                          | None                                                                           |
| 2026-11-30 | 10        | Added five top-rated published review cards to the homepage, ordered by rating and latest verification date. Build confirmed five cards and correct ordering.                                                                        | Continue the pilot reviews                                                       | None                                                                           |
| 2026-11-30 | 10        | Added static Tools pagination at 10 reviews per page, with visible review counts and previous/next links.                                                                                                                            | Review pagination with a larger review collection                                | None                                                                           |
| 2026-11-30 | 7         | Author completed Cloudflare Pages project setup and deployment. Marked hosting setup tasks complete; post-deployment URL checks and preview-branch check remain.                                                                     | Verify live canonical URLs, sitemap, RSS, and a test branch deployment           | Waiting on the next live deployment for URL checks                             |
| 2026-11-30 | 10        | Added published tool reviews to the shared RSS feed, kept drafts excluded, and documented the combined news and review feed.                                                                                                         | Verify feed items, ordering, and draft exclusion in production preview           | None                                                                           |
