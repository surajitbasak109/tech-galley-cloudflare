---
title: "How developers can use AI to learn a new technology"
date: 2026-12-08
summary: "Build a small project, ask AI for hints, verify its answers, and test what you understand with a practical learning workflow."
source: "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch"
category: "ai"
tags: ["ai", "developer-tools", "learning", "software-engineering"]
image: "/media/images/learning-with-ai-cover.webp"
imageAlt: "AI-generated illustration of a developer learning with an AI assistant and a small project"
draft: false
---

## Start with a project, not a giant prompt

You want to learn a new technology. You ask an AI assistant to explain everything, and it gives you a long answer full of unfamiliar terms. Ten minutes later, you have more tabs open but still do not know what to build.

Try a smaller goal: **learn one idea by making something you can test**. Let AI help you find the next step, then use documentation and your own experiments to check the answer.

This guide uses the browser's Fetch API as an example. The same approach can work for a framework, a database, or a command-line tool. You can use an AI assistant available to you; the important part is how you work with it.

<figure>
  <img src="/media/images/learning-with-ai-workflow.svg" alt="Learning workflow: choose a small goal, ask for hints, build and verify with documentation, then explain and change the result independently." loading="lazy" width="1000" height="720">
  <figcaption>A practical learning workflow: use AI for guidance, then verify and practice independently.</figcaption>
</figure>

## 1. Choose a small, checkable outcome

Instead of “teach me all of JavaScript,” choose a task with a visible result. For this exercise:

> Build a small page that reads a local JSON file and shows a list of three books. If the request fails, show an error message.

The goal is small enough to finish and broad enough to introduce a request, a response, JSON, and error handling. You do not need an account, a paid API, or real user data.

Before asking AI for code, write down what success looks like:

- A page displays three book titles from a JSON file.
- The page shows a helpful message if the file cannot be loaded.
- You can explain what `fetch()`, `response.ok`, and `response.json()` do.

## 2. Ask for a learning plan

Tell the assistant what you already know and ask it to guide you in small steps. For example:

```text
I know basic HTML and JavaScript. I want to learn the Fetch API by building
a page that displays three book titles from a local JSON file. Give me a short
plan with one step at a time. Ask me to try each step before showing a solution.
```

If the explanation is confusing, say which part is unclear. Ask for a smaller example or an explanation of one line. You can also ask for a hint instead of the full answer.

Some assistants have a dedicated learning mode. For example, [ChatGPT study mode](https://help.openai.com/en/articles/11780217-using-study-mode-in-chatgpt) can ask questions and guide a learner through a topic. It can still make mistakes, so check important answers.

## 3. Build the smallest version

<figure>
  <img src="/media/images/fetch-learning-exercise.svg" alt="Fetch exercise: a page requests JSON and checks the response; a successful response displays three titles, while an error or failed status shows an error message." loading="lazy" width="1000" height="700">
  <figcaption>A simplified view of the exercise, including both the successful and error paths.</figcaption>
</figure>

Create a folder with an HTML page, a JavaScript file, and a JSON file. Your data might look like this:

```json
[
  { "title": "Learning JavaScript" },
  { "title": "Web APIs in Practice" },
  { "title": "A Small Guide to HTTP" }
]
```

These are invented example titles. Use any three titles you like. Serve the folder with a local development server instead of opening the HTML file directly: browser restrictions can affect requests made from a `file://` URL.

First, try to write the request yourself. Ask AI to explain where you are stuck rather than completing the whole project for you. Then add the display and error message. Use text insertion methods such as `textContent` for the titles, especially when data may come from an untrusted source.

**Check your work:** load the page and confirm all three titles appear. Then temporarily rename the JSON file and reload the page. Your error message should appear. Restore the filename afterward.

## 4. Verify the answer against documentation

AI can produce code that looks convincing and still misses an important case. For example, a request can receive an HTTP error response without `fetch()` rejecting its promise. [MDN's Fetch guide](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch) explains why you should check the response status, such as with `response.ok`.

Ask the assistant to help you find the relevant documentation, then open the source and read it yourself. Check that the explanation matches your browser and the version of any library you are using. If a link or feature is unfamiliar, do not assume it exists just because an AI mentioned it.

You can ask:

```text
Explain why a 404 response needs a response.ok check in fetch().
Point me to the relevant documentation and give me one way to test it.
```

## 5. Test your understanding without AI

Close the assistant for a few minutes and answer these questions in your own words:

1. What does `fetch()` return before you read the response body?
2. Why might a 404 response need an explicit status check?
3. What happens when the JSON file is missing?
4. How would you add a fourth book without changing the display code?

Now try one small change without asking for a complete solution. Add an author to each book and show both the title and author. If you get stuck, describe what you tried and ask for a hint. Return to the documentation or the assistant afterward to check your reasoning.

## 6. Keep a short learning record

Write down the goal, what worked, what failed, and one thing you can explain now. Save useful documentation links. If you revisit the project later, try the change again before looking at your notes.

For team or school work, follow the applicable AI-use rules. Avoid putting passwords, private data, or work you do not have permission to share into an AI tool. Check how any service handles uploaded material before using it.

## My understanding

For me, the real benefit of AI is having a learning partner available when I get stuck. I can ask it to explain an unfamiliar idea in simpler words, suggest a small exercise, or give me a hint. That can make it easier to take the next step.

But getting working code is not the same as understanding it. If I cannot explain what the code does or make a small change myself, I know I need more practice. **I want to use AI to help me think, not to do all the thinking for me.**

I would start with a small project, check important details in the documentation, and try the task without AI afterward. The goal is not to memorize every command. It is to build enough understanding to solve a similar problem on my own.

## Takeaway

AI can be a useful learning partner when it helps you ask better questions and take the next step. **Build something small, check the sources, and prove to yourself that you can explain and change it.** That turns a quick answer into a skill you can use again.

## Sources

- [Using the Fetch API — MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch)
- [Using study mode in ChatGPT — OpenAI Help Center](https://help.openai.com/en/articles/11780217-using-study-mode-in-chatgpt)
