# Meta prompt for a tool review

Replace `[TOOL_NAME]` throughout the prompt and paste the text inside the block into Meta. You can add the exact platform, version, or intended workflow on the first line.

```markdown
Research [TOOL_NAME] for a TechGalley tool review. Give me factual information that helps someone decide whether to try it and shows them one skill they can practice. If the name is ambiguous, ask which tool I mean.

Return one Markdown document. If your interface supports downloadable files, attach it as a .md file with a short, lowercase, hyphenated filename. Otherwise, return the complete Markdown so I can save it myself.

Use original wording. Cite direct links to official documentation, the project repository, release notes, or other primary sources next to the claims they support. Include the date you checked the sources. For pricing, availability, and version-specific features, state what you could verify and for which plan, region, or version when relevant. Flag anything you could not verify. Do not invent links, facts, quotes, usage experience, or a review consensus.

Follow this template. Leave the fields under “My hands-on review” blank for me to fill in. Label any research-based rating as provisional and leave it blank if the sources do not support a fair score.

## [TOOL_NAME]

## About [TOOL_NAME]

### Creator info if available

### Project info if available

### Objectives

### Usefulness

### How can I find it

### How can I use it

Give a first task, including any setup needed and what a successful result looks like.

### How it can help me

Connect it to one or more skills and give one short practice exercise with a concrete outcome.

### Useful for AI?

Explain any documented AI features or integrations. If the tool can also support an AI workflow without built-in AI, give a concrete example. Say when there is no clear AI use case.

## Conclusions

Summarize who could benefit, when the tool fits, and one limitation supported by the research.

## Your rating from worst (1) to Best (5) and reviews

Give a provisional research-based rating for the workflow described. Explain it in one or two sentences. Use 1 for a poor fit, 2 for limited usefulness, 3 for a workable choice, 4 for a strong choice, and 5 for a standout choice with few trade-offs for that workflow. If you cite published reviews, link to each and identify whose experience it describes.

## My hands-on review

- What I tried and what happened:
- My verdict and who I would recommend it to:
- My final rating out of 5:
```
