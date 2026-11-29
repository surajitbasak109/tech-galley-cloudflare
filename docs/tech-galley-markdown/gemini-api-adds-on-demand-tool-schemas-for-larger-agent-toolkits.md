---
title: "ChatGPT"
date: "2026-11-29"
summary: "A factual TechGalley review of ChatGPT covering what it does, its plans and limits, how to try it, and one structured prompting exercise with a checkable outcome."
source: "https://chatgpt.com/pricing/"
category: "ai-assistants"
tags: ["prompting"]
draft: true
image: "/media/images/chatgpt-structured-prompting-exercise.webp"
imageAlt: "Illustration showing a messy idea turning into a clear timed plan, practice questions, worked example, and checklist inside a ChatGPT-style workspace"
imageCaption: "ChatGPT turns a vague request into a structured, checkable plan you can actually edit and use."
geminiPrompt: "Create a clean, attractive, modern editorial illustration for a ChatGPT tool review. Show a glowing conversational AI workspace in the centre, with a messy thought bubble on the left transforming into a tidy, structured plan on the right: a timed outline, three practice questions, one worked example, and a short checklist. Use soft teal, violet, and warm amber tones, smooth gradients, rounded cards, floating prompt chips, subtle depth, and a calm, premium tech aesthetic. No readable brand logo, no realistic person, no cluttered text. Wide landscape composition, high detail, polished and inviting."
---

## What happened

[Google](https://search.brave.com/go/v1#AV_7fSNPAFlrawm3EAEQIzrDOSWAbf4ivU5LCWyYgIASpYqhQe6AsYCMQ80L70RnpsV5PeMQ3_sC2oRSzkm_pQo50DwjC_undcxng-7QRwJVAAiTR0U0267Q28Q31-7Y_bbsoFC1imJEh3-pTffpUQMw-qkNPw1KMbdelD-Jhgwo0FybqR_gvLsN) announced Tool Retrieval in preview for the [Gemini](https://gemini.google.com/) Interactions API. Developers can defer tool parameter schemas while leaving each tool's name and description visible. When the model selects a deferred tool, the API loads its schema and continues the call within the same request. The feature also supports remote MCP servers. There is no separate Tool Retrieval fee, but enabling `tool_search` adds a fixed block of input tokens, and loaded schemas use normal input-token billing. [Source](https://blog.google/innovation-and-ai/technology/developers-tools/gemini-api-tool-retrieval/)

## Why it matters

For developers building agents around many integrations, this offers another way to manage context and token use without maintaining a separate search service. It also makes tool selection part of the runtime path, so teams should test whether their agents find the right tool and compare actual token use before adopting it broadly. The feature is still in preview and applies to the Gemini Interactions API.

## My understanding

An agent with a large tool library can spend a lot of its prompt context describing tools it never uses. Tool Retrieval changes that trade-off: the model can see what tools exist, while the API loads detailed parameter schemas only for tools selected for the current task. That should help most when the library is large and each request uses only a small part of it. The savings are not automatic, though: Google still counts the search setup and any loaded schema as input tokens, so the benefit depends on how often tools are actually needed.

## Takeaway

Defer rarely used tool schemas when the token cost of loading them on every request is greater than the cost of retrieving them when needed.

## Sources

- [Introducing Tool Retrieval in the Gemini API — Google, 19 November 2026](https://blog.google/innovation-and-ai/technology/developers-tools/gemini-api-tool-retrieval/)
- [Google](https://www.google.com/)
