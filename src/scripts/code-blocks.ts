document.querySelectorAll<HTMLElement>(".news-content pre, .review-prose pre").forEach((block) => {
  const code = block.querySelector("code");
  if (!code || block.parentElement?.classList.contains("code-frame")) return;

  const frame = document.createElement("div");
  frame.className = "code-frame";
  const header = document.createElement("div");
  header.className = "code-frame-header";
  const label = document.createElement("span");
  label.className = "code-frame-language";
  const language = block.dataset.language;
  label.textContent = !language || language === "text" || language === "plaintext" ? "TEXT" : language.toUpperCase();

  const button = document.createElement("button");
  button.className = "code-frame-copy";
  button.type = "button";
  button.textContent = "Copy";
  button.setAttribute("aria-label", "Copy code block");
  const status = document.createElement("span");
  status.className = "code-frame-status";
  status.setAttribute("role", "status");
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(code.textContent ?? "");
      status.textContent = "Code copied";
      button.textContent = "Copied";
    } catch {
      status.textContent = "Copy unavailable. Select the code to copy it.";
      button.textContent = "Copy failed";
    }
    window.setTimeout(() => { button.textContent = "Copy"; status.textContent = ""; }, 2500);
  });

  block.before(frame);
  header.append(label, button, status);
  frame.append(header, block);
});
