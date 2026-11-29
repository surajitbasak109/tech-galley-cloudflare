# TechGalley tool reviews

First-hand reviews of everyday tools, with one practical exercise in each review. The collection can cover operating systems, desktop and mobile apps, SaaS, developer tools, IoT devices, and AI tools. Use skill tags to connect tools across categories, such as `productivity`, `creativity`, `language-learning`, `communication`, `programming`, `monitoring`, `devops`, and `software-engineering`.

Choose one [review category](../../src/content/reviews/categories.ts) based on the tool's primary purpose. Use the [metadata prompt](metadata-prompt.md) to prepare frontmatter with the date sources were checked, an official source URL, and optional lowercase, hyphenated tags. Keep generated reviews marked as drafts until the author approves them.

## Start a review

1. Add a row to the tracker for a tool you use and a skill you want to practice.
2. Copy the [Meta research prompt](meta-prompt.md) and replace `[TOOL_NAME]`. Add the platform or version if it matters.
3. Download the Markdown response or save it locally. Copy the [review template](review-template.md) to `src/content/reviews/<tool-slug>.md` and use the research to fill in the frontmatter and review. Run `pnpm run build` to validate the metadata, then link the file from the tracker.
4. Check the source links and run one task yourself. Capture what you tried, the result, one limitation, and a small exercise with a clear finish line.
5. Write your own conclusion and decide on a 1–5 rating. Update the tracker when each stage is complete.
6. When you approve a review, set `draft: false`, build the site, and check its link from `/tools/` in preview.

## Review tracker

Use one row per tool. Delete the starter row once you add your first entry. Record the last date you checked the facts and hands-on example. Link a public review after it goes live.

| Tool | Type | Skill tags | Status | Last checked | Review | Next action |
| --- | --- | --- | --- | --- | --- | --- |
| Your first tool | Choose a type | `skill-tag` | Queued | — | — | Pick one everyday task to test |

- **Queued** means the tool is selected and ready for research.
- **Researching** means sources or hands-on results still need checking.
- **Draft** means the review is written and awaits the author's approval.
- **Approved** means the author has signed off on the verdict and rating.
- **Published** means the public review is live.
- **Needs update** means a change or outdated claim needs another check.

Use the [growth roadmap](roadmap.md) to pick the next review or plan a feature for the public Tools section.
