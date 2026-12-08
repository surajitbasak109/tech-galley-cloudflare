# Metadata prompt for tool reviews

Using the tool review above, return only the YAML frontmatter. Use exactly one category from this review list. Use the date the review's sources were checked and keep `draft: true` for the author to approve.

If a custom illustration is wanted, suggest a hyphenated `.webp` filename under `/media/images/`, concise alt text, a reader-facing caption, and an editorial illustration prompt for Gemini. Omit the image fields when using TechGalley's default cover. The suggested path must be backed by an R2 object before you publish the review.

`ai-assistants`, `analytics`, `browsers`, `cloud-infrastructure`, `communication`, `content-management`, `crm`, `cybersecurity`, `databases`, `design`, `developer-tools`, `e-commerce`, `education`, `entertainment`, `erp`, `finance`, `gaming`, `healthcare`, `hr-management`, `marketing`, `operating-systems`, `productivity`, `project-management`, `social-media`, `utilities`

```markdown
---
title: "[YOUR_GIVEN_TITLE]"
date: "[YOUR_DATE_IN_YYYY-MM-DD_FORMAT]"
summary: "[SHORT_SUMMARY_OF_THE_TOOL_AND_EXERCISE]"
source: "[OFFICIAL_PRODUCT_OR_PROJECT_URL]"
category: "[ONE_REVIEW_CATEGORY]"
tags: ["skill-tag"]
draft: true
# Optional custom cover fields
# image: "/media/images/[IMAGE_NAME].webp"
# imageAlt: "[ALT_TEXT]"
# imageCaption: "[IMAGE_CAPTION]"
# geminiPrompt: "[IMAGE_GENERATION_PROMPT]"
---
```
