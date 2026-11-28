# AGENTS.md

Instructions for any AI coding agent working in this repository. Humans can follow them too.

## Project

TechGalley is a developer-focused news and insight site. Each article is a markdown file with metadata. The homepage lists article title links, newest first.

- **Stack:** Astro, TypeScript, Markdown content collections
- **Hosting:** Cloudflare Pages (free plan), deployed from GitHub
- **Output:** fully static. No database, backend or server-side rendering.

## Before you start

1. Read `PLAN.md` for the phases and their "Done when" checks.
2. Read `PROGRESS.md` to find the current phase.
3. Check the existing code, `package.json` and `git status`. The repo is the source of truth for what exists.
4. If you cannot read files or run commands, say so and ask for the content you need.

## Workflow

- Work on one phase at a time, in order, unless the user asks otherwise.
- State a short plan before editing.
- Make small, focused changes. Do not refactor unrelated code.
- Preserve the user's uncommitted changes.
- Ask when a requirement is unclear or a decision is hard to undo.
- Only one agent should edit the working tree at a time.

## Commands

Check `package.json` first. The project may not be set up yet (Phase 0).

| Task    | Command                                                        |
| ------- | -------------------------------------------------------------- |
| Install | `pnpm ci` (use `pnpm install` only when changing dependencies) |
| Develop | `pnpm run dev`                                                 |
| Build   | `pnpm run build`                                               |
| Preview | `pnpm run preview`                                             |

## Structure

Target layout. Create files only when their phase needs them.

```text
src/
  content.config.ts
  content/news/          # articles (.md)
  layouts/BaseLayout.astro
  components/
  pages/
    index.astro
    404.astro
    news/[id].astro
    category/[category].astro
    tag/[tag].astro
public/                  # robots.txt, favicon
docs/article-template.md
```

## Content rules

Required metadata: `title`, `date`, `summary`, `source`, `category`. Optional: `tags` (default empty), `draft` (default false).

- `category` is one of: `ai`, `web`, `cloud`, `devtools`, `security`
- `tags` are lowercase and hyphenated, for example `node-js`
- File names are short, lowercase and hyphenated
- Drafts must not appear in pages, lists, the sitemap or RSS
- The schema in `src/content.config.ts` is authoritative. If it changes, update the template and docs.

### Editorial rules

- Write an original headline and original text. Do not copy or closely rewrite the source.
- Include: what happened, why it matters, own understanding, takeaway and source link.
- Never invent facts, quotes, dates or links.
- The "My understanding" section is the author's opinion. Do not write or change it unless asked.
- New AI-drafted articles stay `draft: true` until the author approves them.

## Code conventions

- Prefer `.astro` components. Add a UI framework only with approval.
- Ship no client-side JavaScript unless a feature needs it.
- Use TypeScript and avoid `any`.
- Use semantic HTML, mobile-first CSS and accessible links and headings.
- Check the installed Astro version and its documentation before using an API.

## SEO rules

- Every page has a unique title, description and canonical URL.
- Article pages have Open Graph tags and `NewsArticle` structured data.
- The site URL is set in `astro.config.mjs`; keep `public/robots.txt` consistent with it.
- Do not change published URLs without approval and a redirect.

## Ask before

- Adding or upgrading dependencies, except those listed in `PLAN.md`
- Deleting or renaming articles
- Changing the content schema, URL structure or hosting settings
- Committing, pushing or deploying (a push to `main` publishes the site)
- Adding analytics, ads or third-party scripts

## Never

- Commit secrets, tokens or `.env` files
- Force-push or rewrite shared history
- Edit `dist/`, `.astro/` or `node_modules/`
- Mark a task complete without checking it

## Definition of done

1. `pnpm run build` passes.
2. Affected pages are checked with `pnpm run preview`.
3. The phase's "Done when" check passes.
4. `PROGRESS.md` is updated: checkboxes, status table and one log row.
5. Your reply lists changed files, checks run and anything left unfinished.

If a check was not run, say so. Do not report it as passing.
