---
title: "AWS Greenlight puts rules around AI agent actions"
date: 2026-12-08
summary: "AWS Greenlight is in preview, helping developers draft and check rules for AI agents before those rules are enforced outside the agent."
source: "https://aws.amazon.com/about-aws/whats-new/2026/12/aws-greenlight-preview/"
category: "ai"
tags:
  [
    "ai-agents",
    "aws",
    "security",
    "software-engineering",
    "automated-reasoning",
  ]
image: "/media/images/aws-greenlight-agent-checkpoint.webp"
imageAlt: "AI-generated illustration of an AI agent approaching a policy checkpoint"
draft: false
---

## What happened

An AI agent can answer a question in seconds. But what happens when it can also issue a refund, access a database, or call another service? A useful answer is no longer enough: the action has to follow the rules.

AWS announced **Greenlight in preview** on December 1, 2026. The service helps developers draft rules for AI agents, check those rules for conflicts, and enforce approved policies outside the agent. AWS says it is available as a Kiro power and as a plugin for Claude Code and Codex. Approved policies can be deployed to Amazon Bedrock AgentCore Gateway or Strands Box. [Source](https://aws.amazon.com/about-aws/whats-new/2026/12/aws-greenlight-preview/)

The idea is to give an agent room to work while placing limits around the tool calls it can make. A developer still needs to decide what those limits should be and where they are enforced.

## Why it matters

An instruction such as “never issue an unauthorized refund” is useful context for an AI model. It is a weak place to keep a critical business rule on its own: the model may misunderstand the request or fail to follow the instruction.

Greenlight's approach puts approved checks **outside the agent**. According to AWS, the enforcement point checks a tool call against the policy before the call runs and blocks calls that break a rule. The model can still decide what to do within its permitted scope; the policy sets boundaries on covered calls.

<figure>
  <img src="/media/images/agent-policy-comparison.svg" alt="Two conceptual agent workflows: one relies on prompt instructions, while the other checks covered tool calls against a policy before allowing or denying them." loading="lazy" width="340" height="300">
  <figcaption>A conceptual comparison. Policy checks protect only actions routed through the configured enforcement point.</figcaption>
</figure>

This matters as agents move from suggesting answers to taking actions. A bad suggestion may be caught before a person acts on it. An unauthorized refund or data change can have an immediate effect.

## How it works

AWS says Greenlight can use selected documents, procedures and records of past agent actions to suggest policies. A language model drafts the rules. Automated reasoning then uses mathematical logic to examine the rules and identify conflicts or risky combinations of access. A person reviews the proposed policies and decides what to approve.

Once approved, the policies are deployed to a supported enforcement point. AWS says agents start with tools and network destinations denied unless approved. Greenlight can suggest changes from newer action records as an agent's work evolves, but those suggestions still need review. [AWS product overview](https://aws.amazon.com/greenlight/)

**The boundary matters:** a rule can protect an action only when the action goes through the relevant enforcement point and the policy covers it. Teams must examine other routes to the same system, including tools and permissions outside that path.

## A practical example: an AI refund agent

Imagine a payment system with an agent that helps customer support handle refunds. This is a hypothetical example, not a claim about a real deployment.

<figure>
  <img src="/media/images/aws-greenlight-refund-policy-example.webp" alt="Hypothetical refund workflow: an agent proposes a call, an enforcement point checks the policy, and the call is allowed or blocked." loading="lazy" width="1600" height="900">
  <figcaption>A hypothetical refund workflow. Rules apply to covered calls through the configured enforcement point.</figcaption>
</figure>

The business might want the agent to follow these rules:

- Check the original transaction before issuing a refund.
- Send requests above $500 to a person for approval.
- Prevent the same order from being refunded twice.
- Record each completed refund for an audit.

The agent could gather information and suggest an action, while independent controls check whether it is allowed. For example, an approval check could block a covered refund request above the limit. The application would still need reliable transaction records, appropriate permissions and a way to handle concurrent requests. Logging also needs to be designed and verified; writing a policy alone does not create an audit system.

Here is the tricky part: **a $500 limit is not the same as a no-duplicate rule**. Two refunds could each fall under the limit and still refund the same order twice. A policy can be enforced exactly as written and still miss what the business intended.

## What formal checks cannot guarantee

Automated reasoning can help check whether a specified property holds under the system's model and assumptions. It cannot decide by itself whether the business wrote the right rule, included every important case, or connected every relevant action to enforcement.

[InfoQ reports](https://www.infoq.com/news/2026/12/aws-greenlight-agents/) that Greenlight's analysis has defined limits and that some checks can return an inconclusive result. Its report also describes a refund example where a limit did not prevent a second refund. Teams should treat a verified result as evidence about the property and scope actually checked—not as a guarantee that the whole system is safe.

Before relying on such a control, developers should review the policy with domain experts, test allowed and denied requests, verify the enforcement path, and keep monitoring and incident response in place. As Greenlight is a preview service, teams should also check its current documentation and suitability for their environment before production use.

## My understanding

What stands out to me is that an AI agent can be helpful and still make a costly mistake. If I give an agent the ability to issue refunds, I want the system to check the rules before the money moves. A prompt can guide the agent, but I would not rely on it alone to protect that action.

Greenlight's approach makes sense to me because the approved policy sits outside the agent. But I would still ask: **Are the rules complete, and do all important actions pass through the check?** A limit on each refund, for example, does not automatically stop duplicate refunds.

I see this as another tool for building safer workflows, not a guarantee that an agent is safe. I would start with a small task, review the policies carefully, and test both the actions that should work and the ones that should be blocked.

## Takeaway

AWS Greenlight offers a way to draft, check and enforce rules around supported AI agent actions. Its value depends on the quality of the rules and the systems enforcing them. **A verified policy is a useful control, not a substitute for sound requirements and security design.**

## Sources

- [AWS Greenlight preview announcement — AWS, December 1, 2026](https://aws.amazon.com/about-aws/whats-new/2026/12/aws-greenlight-preview/)
- [AWS Greenlight product overview — AWS](https://aws.amazon.com/greenlight/)
- [AWS Introduces Greenlight to Draft and Formally Verify Policies for AI Agents — InfoQ, December 4, 2026](https://www.infoq.com/news/2026/12/aws-greenlight-agents/)
