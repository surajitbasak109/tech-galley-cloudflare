---
title: "Sierra says Codex helped turn months of work into two days"
date: 2026-12-08
summary: "Sierra used Codex to help overhaul access controls in two days. The story offers a glimpse of a developer directing AI agents through a major project."
source: "https://openai.com/business/customer-stories/sierra-internal-ai-codex/"
category: "ai"
tags: ["ai-agents", "codex", "developer-tools", "software-engineering"]
image: "/media/images/sierra-codex-agent-workflow-cover.webp"
imageAlt: "AI-generated illustration of a developer coordinating AI agents through a software workflow"
draft: false
---

## What happened

What if a developer could direct a team of AI agents through a major software change? An [OpenAI customer story](https://openai.com/business/customer-stories/sierra-internal-ai-codex/) describes Sierra trying something close to that.

Sierra engineer Allen Chen says he used Codex to help overhaul access controls for Pinecone, the company's internal AI platform. Access controls decide who can use particular features and data. Chen says the overhaul took **two days**. He estimated it would have taken at least three months without Codex. That is his estimate, not a measured comparison.

OpenAI says the work covered 80 permissions, tools for requesting and managing access, testing, and rollout. Chen reports more than 100 pull requests and 50,000 lines of code, with AI agents helping to check the changes in a browser.

The two-day claim applies to the **access-control overhaul, not the whole platform**. OpenAI says Sierra had an early cloud agent running in one week. More than 90% of Sierra was using Pinecone within three months of its internal launch, according to the story.

## Why it matters

This is bigger than asking an AI to write a function. The story shows a developer using AI across a project: planning the work, dividing it into tasks, making changes and checking the results.

OpenAI says Chen used Pinecone and Codex to create diagrams and a detailed plan. After he approved it, Codex delegated work to other agents running in parallel. The system then used browser tools to check pull requests in a development environment and returned a report of the scenarios tested.

<figure>
  <img src="/media/images/sierra-codex-parallel-workflow.svg" alt="Illustrative workflow: the engineer and AI prepare a plan, the engineer approves it, Codex delegates parallel tasks that produce pull requests, and an orchestrator checks them using browser tools." loading="lazy" width="800" height="620">
  <figcaption>Illustrative workflow based on OpenAI's account; not Sierra's official architecture.</figcaption>
</figure>

For developers, that points to a possible shift in the workday. Writing code still matters, but so do breaking down a problem, setting boundaries and checking what comes back. One person may be able to coordinate more work at once. The hard part is knowing whether all those changes actually fit together.

Sierra also reused software around Codex that helps an AI model use tools and carry out tasks. OpenAI says this gave the team a starting point while it built its own features, including ways to separate internal and customer data.

## What the numbers do and do not show

The numbers grab attention. But more code does not automatically mean better software. A hundred pull requests can also mean a lot to review and maintain.

OpenAI's story is a **customer case study, not an independent test**. It does not say how much rework was needed later or whether another team would get the same result. The three-month figure is an estimate of work that was never timed without Codex.

Access controls also deserve extra care. A browser test can show that one scenario worked. It cannot prove every unauthorized route is blocked. Teams should review the code, test attempts that should be denied, and plan how to monitor or undo a change if needed. The story does not give enough detail to say which additional checks Sierra performed.

## Practical lessons for developers

You do not need a fleet of agents to try the idea. Start with one small task. Write down **what should happen, what must not change, and how you will check the result**. Let an agent propose a plan before it makes changes.

If you split work between agents, choose tasks that can be reviewed separately. Ask what each agent changed and which tests it ran. Keep a human responsible for decisions about system design and access.

Then look beyond speed. Did the change work for users? How long did review and fixes take? Did problems appear later? Those answers tell you more than the number of lines generated.

## My understanding

What stands out to me is how the developer guided the work from start to finish. He helped shape the plan, approved it, and directed agents through the changes and checks. That makes me think the skill of **breaking a big problem into clear tasks** will become even more valuable.

I also think faster code generation raises the bar for review. When agents can produce many changes at once, developers still need to understand what those changes do and whether the tests cover the risks. That matters even more when the work controls access to data.

The two-day result is exciting, but I would not assume every team can repeat it. I would start small, check the results, and measure the time spent reviewing and fixing the work. For me, the real win is useful, reliable software delivered faster—not simply more code.

## Takeaway

Sierra's story offers a striking look at an engineer directing AI agents through a large change. If the approach holds up across more projects, it could change how developers plan and ship software. For now, the big numbers are a reason to pay attention and ask better questions, not proof that every team will see the same results.

## Sources

- [Sierra completes 3 months of work in 2 days with Codex — OpenAI, December 4, 2026](https://openai.com/business/customer-stories/sierra-internal-ai-codex/)
