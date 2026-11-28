---
title: "OpenAI previews discounted background completion windows for the Responses API"
date: 2026-11-27
summary: "OpenAI's public beta offers 30% or 40% lower token rates for two-hour or eight-hour background windows. See what it means for developers."
source: "https://openai.com/products/release-notes/"
category: "ai"
tags:
  [
    "api-pricing",
    "asynchronous-processing",
    "background-mode",
    "cost-optimization",
    "openai",
    "response-api",
  ]
image: "/media/images/openai-responses-api-discounted-background-windows.webp"
imageAlt: "Illustration of code request cards moving toward a server along two paths: a 2h window at 30% off and an 8h window at 40% off."
draft: false
---

## What happened

OpenAI announced a public beta for discounted background completion windows in the Responses API. Developers can set a two-hour or eight-hour target for the initial response of an asynchronous request. The API targets completion within the selected window after it accepts the request. OpenAI says model token rates are 30% below Standard for the two-hour window and 40% below Standard for the eight-hour window. The windows require Standard processing and are available only on supported models. [Announcement](https://openai.com/products/release-notes/) · [Background mode documentation](https://developers.openai.com/api/docs/guides/background)

## Why it matters

For developers paying for API usage, the option could make some non-urgent jobs cheaper without changing the model. The public beta means teams should check its current availability and behavior, then test it with jobs that have flexible deadlines before building it into a time-sensitive workflow.

## My understanding

The API is adding a cost-versus-wait-time choice: developers can accept a longer processing window in exchange for lower token rates. That seems most useful for work that can run in the background, such as batch analysis or generating drafts, rather than a feature where a person is waiting for an immediate answer. The size of the discount alone doesn’t tell a team whether it will save money overall; they would need to measure how long the work can wait and compare the actual usage cost.

## Takeaway

Use the discounted windows for work that can wait, and compare measured cost and completion time before switching.

## Sources

- [Background mode — OpenAI API documentation](https://developers.openai.com/api/docs/guides/background)
- [Discounted background completion windows in the Responses API — OpenAI Release Notes, 17 November 2026](https://openai.com/products/release-notes/)
