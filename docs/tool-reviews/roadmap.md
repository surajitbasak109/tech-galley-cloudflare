# TechGalley tool reviews roadmap

Help readers answer two questions about a tool they could use every day. Is it worth trying, and what can they learn by using it?

The tasks and completion checks for the pilot, directory, and learning paths are in the [project plan](../../PLAN.md#phase-9-tool-review-pilot). Track individual reviews in the [review tracker](README.md).

## 1. Test the format with three tools

Start with tools you already use. Pick one from your operating system or productivity workflow, one from development or DevOps, and one from SaaS, AI, or IoT. Give each review a task you actually do, such as organizing a workspace, diagnosing a failed build, or testing how clearly an AI summary explains a topic. End each review with one exercise a reader can complete and an outcome they can check.

**Ready for the next step when** you have approved three reviews with verified sources, hands-on results, a practice exercise, and your own rating. Aim for one review per week while testing the format, then adjust the pace to fit your time.

## 2. Build the public Tools section

The static index at `/tools/` lists reviews with `draft: false`, with an individual page at `/tools/<slug>/`. Readers can filter by category and tag and see the last-checked date on each review. Use the pilot to decide whether tool type and the author's rating need their own fields. Test navigation, metadata, the sitemap, and draft visibility before release.

**Ready for the next step when** readers can find the three pilot reviews from the Tools index and follow the exercises, and the tracker links to the live reviews.

## 3. Give readers a reason to return

Build learning paths from related reviews once you have enough material. A first path could connect the tools you use to write a small program, troubleshoot its build, and monitor it after deployment. Expand into skills such as creative production, language learning, and communication as your own workflows give you examples worth sharing. Recheck reviews after major product changes and revisit published exercises periodically to make sure the steps still work.

**A practical progress check** is whether every published review links to an exercise, whether the tracker identifies reviews due for a refresh, and whether readers can finish a learning path by producing something they can show or verify.

## How we work together

| Who | Role |
| --- | --- |
| You | Choose tools you actually use, run the workflow, record your observations, and decide the verdict and score. |
| Meta | Produces a first pass at sourced background and a provisional rating using the reusable prompt. |
| Codex | Checks sources against the draft when asked, helps turn your notes into a reproducible exercise, edits for clarity, updates the tracker, and verifies the site's build and preview when pages are added. |

For your first session, pick a task you already repeat, note your platform or version, and run the prompt. Bring the Markdown and a few lines about what happened when you tried the task. Those notes give us enough to shape the first review around your experience.
