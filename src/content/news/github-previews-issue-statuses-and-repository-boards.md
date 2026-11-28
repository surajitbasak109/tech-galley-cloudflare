---
title: "GitHub previews issue statuses and repository boards"
date: 2026-11-27
summary: "GitHub's public preview adds issue statuses and repository boards, with automatic updates and API and MCP support."
source: "https://github.blog/changelog/2026-11-23-issue-statuses-and-repository-boards-are-in-public-preview/"
category: "devtools"
tags: ["development", "engineering", "github"]
image: "/media/images/github-issue-statuses-repository-boards.webp"
imageAlt: "GitHub previews issue statuses and repository boards"
draft: false
---

## What happened

GitHub announced a public preview of issue statuses and repository boards. The available statuses are Backlog, Todo, In progress, In review, Done, Not planned, and Duplicate. Automatic updates include moving an issue to Todo when a user is assigned and to In progress when an agent is assigned. Linking a draft pull request moves an issue to In progress; marking that pull request ready for review or linking an open pull request moves it to In review. Repository saved views can use a board layout, with issues grouped and moved by status. Statuses can be read or set through GitHub's GraphQL and REST APIs and MCP server. [Source](https://github.blog/changelog/2026-11-23-issue-statuses-and-repository-boards-are-in-public-preview/)

## Why it matters

Small teams may be able to track work with repository issues and a board instead of maintaining another project tracker. API and MCP support also makes issue progress available to automation. Since the feature is in public preview, teams should try it on a low-risk repository first and check whether the built-in statuses fit their process.

## My understanding

Open and closed describe whether an issue is active, but they don’t say what work is happening. These added statuses make progress more explicit, and linking them to pull requests, assignees, and agents gives both people and automation a shared signal. That can reduce manual status updates. The trade-off is that automatic transitions may not match every team’s workflow, so teams should understand the default rules before relying on the board as their source of truth.

## Takeaway

Explicit issue progress can help both teammates and agents coordinate, as long as the automatic status changes match the team’s workflow.

## Sources

- [Issue statuses and repository boards are in public preview — GitHub Changelog, 23 November 2026](https://github.blog/changelog/2026-11-23-issue-statuses-and-repository-boards-are-in-public-preview)
