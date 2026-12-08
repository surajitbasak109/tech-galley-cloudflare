---
title: "Cloudflare brings in Varlock as AI agents raise new questions about secrets"
date: 2026-12-08
summary: "Varlock is joining Cloudflare, bringing a schema-driven approach to environment configuration and safeguards for secrets used in AI-assisted development."
source: "https://blog.cloudflare.com/varlock-joins-cloudflare/"
category: "ai"
tags:
  [
    "ai-agents",
    "cloudflare",
    "developer-tools",
    "security",
    "secrets-management",
  ]
image: "/media/images/varlock-ai-configuration-cover.webp"
imageAlt: "AI-generated illustration of an AI assistant reading configuration beside a protected key"
draft: false
---

## What happened

An AI coding agent may need to understand how an application connects to a database or an API. But does it need to see the password or API key? That question is becoming harder to ignore as agents take on more development work.

On December 2, 2026, Cloudflare announced that [Varlock is joining the company](https://blog.cloudflare.com/varlock-joins-cloudflare/). Varlock is an open-source toolkit for managing environment configuration and secrets. Cloudflare says it will remain **MIT-licensed and vendor-neutral**.

Cloudflare also says it wants to develop the `.env.schema` format and its `@env-spec` syntax into an open standard. It plans to bring Varlock's approach to Cloudflare Secrets Store and other developer tools. Those are plans, not a promise that every integration is available today.

## Why it matters

Applications often use environment variables for settings such as a server address, a database password, or an API key. These values help the same application run in different environments without putting every setting directly in its code.

The problem is that configuration can become scattered. A setup guide may list one set of variables, an example file another, and the application code a third. A missing variable can stop an app from working. A leaked key can let someone use a service they should not be able to access.

AI agents add another reason to pay attention. An agent may read files, run commands, or inspect logs while helping with a task. If a secret is exposed in one of those places, it may reach a tool or service that did not need it. **The useful information is often the shape of the configuration, not the secret value itself.**

## How Varlock approaches the problem

Varlock uses a `.env.schema` file to describe the variables an application expects. According to its [schema documentation](https://varlock.dev/guides/schema/), that description can include types, validation rules, and documentation. Sensitive values can be marked explicitly, and plugins can load secrets from supported providers.

For example, a team might describe a required API URL and a sensitive API key in its schema. A developer or agent can then see what the application expects. The actual key should come from an appropriate secret source, not be written into a committed example.

Varlock's documentation also describes validation and redaction safeguards, as well as an agent proxy that can use placeholder credentials in supported workflows. These features depend on how the tool is configured and used. A schema file alone does not automatically hide a secret stored somewhere else. [Varlock overview](https://varlock.dev/about/)

## Is a schema the only option?

No. A team can document variables in an `.env.example` file and add validation in application code, for example with a schema validation library. That can work well when the documentation, validation, and secret-handling practices are maintained together.

Varlock offers a different approach: put the configuration description and its rules in a shared schema, then use its tooling and integrations around that description. The right choice depends on the application, the team's workflow, and which safeguards it needs. We have not tested the approaches side by side, so this article does not rank them by performance or security.

<figure>
  <img src="/media/images/varlock-configuration-comparison.svg" alt="A conceptual comparison: an example file lists settings and can be paired with separate validation and secret loading; a Varlock schema describes settings and rules for Varlock tooling. Both approaches supply configuration to an application." loading="lazy" width="800" height="610">
  <figcaption>Two conceptual approaches to configuration. Both need appropriate secret storage, access controls and maintenance.</figcaption>
</figure>

## What developers should still check

Varlock can reduce some risks, but **no configuration tool replaces good access controls**. Give people and agents only the access they need, keep real secrets out of committed files, and rotate credentials when appropriate. Check what an agent can read, what its commands can access, and where logs and tool outputs go.

Also review how sensitive values are classified. Varlock's [secrets guide](https://varlock.dev/guides/secrets/) describes limits to redaction, including cases where certain values cannot be protected in the same way as ordinary secret strings. A successful validation check does not prove that every secret is safe across the rest of the system.

Before adopting any new tool, test it with non-production credentials and confirm how its protections behave in your own environment.

## My understanding

What stands out to me is how easily configuration becomes a security problem. An agent may need to know that an application expects an API key, but that does not mean it needs to read the real key. A clear schema can help explain what the application needs without putting secret values in the example.

I like the idea of treating configuration as a shared contract. If the expected variables and their rules are written down together, developers have a clearer starting point and can catch some mistakes earlier. That becomes more useful when both people and AI agents work on the same project.

At the same time, I would not assume a schema makes the whole project secure. I would still check where secrets are stored, which files and tools an agent can access, and what happens when a key is exposed. I have not tested Varlock myself, so I would try it with non-production credentials before deciding whether it fits a real project.

## Takeaway

Cloudflare's announcement puts a familiar development problem in a new spotlight. A clear configuration schema can help teams and their tools understand what an application needs. Keeping the actual secrets safe still requires careful permissions, storage, and review—especially when an AI agent is part of the workflow.

## Sources

- [Varlock is joining Cloudflare — Cloudflare, December 2, 2026](https://blog.cloudflare.com/varlock-joins-cloudflare/)
- [Schema — Varlock documentation](https://varlock.dev/guides/schema/)
- [Secrets management — Varlock documentation](https://varlock.dev/guides/secrets/)
- [About Varlock — Varlock documentation](https://varlock.dev/about/)
