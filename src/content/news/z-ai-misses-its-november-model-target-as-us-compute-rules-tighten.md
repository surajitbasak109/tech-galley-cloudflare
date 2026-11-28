---
title: "Z.AI misses its November model target as US compute rules tighten"
date: 2026-11-27
summary: "Z.AI missed its November GLM-5.5 target, partly linked to distillation safeguards. A separate US compute rule also took effect."
source: "https://www.reuters.com/world/china/us-chip-curbs-distillation-crackdown-threaten-chinese-ai-model-development-2026-11-26/"
category: "ai"
tags:
  [
    "ai",
    "ai-compute",
    "artificial-intelligence",
    "chatgpt",
    "china",
    "glm-5-5",
    "model-distillation",
    "moonshot-ai",
    "technology",
    "us-export-controls",
    "z-ai",
  ]
image: "/media/images/zai-glm-5-5-missed-november-target-us-compute-rules.webp"
imageAlt: "Flat illustration of two blocked paths for hardware and knowledge transfer leading to a longer development cycle."
draft: false
---

## What happened

[Reuters](https://www.reuters.com/) reported on 26 November 2026 that [Z.AI](https://chat.z.ai/) missed its November target for its next flagship model, [GLM-5.5](https://z.ai/blog/glm-5). People familiar with the matter linked part of the delay to safeguards US AI companies such as [OpenAI](https://openai.com/) and [Anthropic](https://www.anthropic.com/) use to prevent unauthorized distillation, where a developer trains a model on another model’s outputs.

A separate US Commerce Department rule took effect on 19 November. It introduced licensing requirements for certain arrangements that give Chinese firms access to advanced US computing chips in overseas data centres. A person familiar with [Moonshot AI](https://www.moonshot.ai/)’s plans told Reuters that the time between its major releases could stretch from about six months to a year or longer if it lost access to overseas computing power.

## Why it matters

This is a strategic inflection point in the global AI race. The tightening of both hardware and knowledge-transfer channels means the US is no longer just restricting _what_ China can buy, but _how_ Chinese firms can learn and iterate.

Here’s why this matters in practice:

**1. It slows the pace of innovation** AI progress is heavily dependent on iteration speed. Longer development cycles mean Chinese labs take more time to test hypotheses, debug models, and ship updates. In a field where capability can double in months, this delay can create a widening performance gap.

**2. It increases costs significantly** Without access to efficient distillation pipelines, Chinese developers must either:

- Invest billions in domestic chip manufacturing (a years-long effort)
- Redundantly train models from scratch, consuming more energy and computing resources
- Rely on less efficient architectures

**3. It fragments the global AI ecosystem** We may be moving toward two distinct AI ecosystems — one US-aligned and one China-aligned — with different standards, different model capabilities, and different regulatory frameworks. This complicates international collaboration, security coordination, and even trade.

**4. It’s a double-edged sword** While these restrictions may slow China in the short term, they also create a powerful incentive for China to achieve full semiconductor self-sufficiency. If successful, that could eventually weaken US leverage and create a fully independent, competitive AI infrastructure that operates outside US control.

**5. It affects the global competitiveness of US firms** By limiting how much Chinese AI can catch up, US companies may retain a lead — but they also lose the benefits of a competitive global market. A fragmented world means smaller total addressable markets, less cross-border innovation, and potentially slower progress on AI safety and alignment, since fewer labs are working on shared problems.

**Bottom line:** This isn’t just a tech trade dispute — it’s reshaping the geopolitical balance of power in the 21st century’s most critical technology domain.

## My understanding

My understanding of this story, based on the Reuters excerpt and how these two mechanisms interact:

**The core dynamic:** The US has been restricting China's access to advanced AI chips (like Nvidia's high-end GPUs) to slow Chinese AI progress. But developers found a workaround — **model distillation**. Instead of training a model from scratch on huge hardware clusters, you train a smaller "student" model by having it imitate the outputs of a powerful "teacher" model that was trained elsewhere (often on US-controlled infrastructure). This lets you get much of the capability without needing the compute yourself.

**Why both curbs matter together:**

- **Chip curbs alone** were leaky — if you can't buy the hardware, you can still "borrow" its intelligence through API access or distilled weights.
- **The distillation crackdown** plugs that leak by restricting who can use teacher-model outputs to train competing models.
- Together they attack **both ends** of the pipeline: the physical hardware _and_ the knowledge transfer path.

**What "longer development cycles" implies:** Chinese labs now have to do more work with less — building domestic chip alternatives (e.g., Huawei's Ascend line), optimizing inefficiently, or retraining from scratch rather than leveraging existing frontier models. It doesn't stop Chinese AI, but it raises cost and time per model iteration.

## Takeaway

The US is closing the two main loopholes that allowed Chinese AI companies to bypass hardware restrictions: **chip exports** and **model distillation**. This forces Chinese developers into **longer, more expensive development cycles**, slowing their progress in the global AI race while accelerating the fragmentation of the worldwide AI ecosystem into competing US and Chinese spheres.

## Sources

- [US Commerce Department interim final rule, effective 19 November 2026](https://www.govinfo.gov/content/pkg/FR-2026-11-19/html/2026-23529.htm)
- [US chip curbs, distillation crackdown threaten Chinese AI model development, sources say, 26 November 2026](https://www.reuters.com/world/china/us-chip-curbs-distillation-crackdown-threaten-chinese-ai-model-development-2026-11-26/)
- [Reuters reporting on Z.AI and Moonshot AI, syndicated by Taipei Times](https://www.taipeitimes.com/News/biz/archives/2026/11/27/2003868457)
