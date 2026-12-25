const STEP_EXPLANATIONS = {
  request: "You ask a question, and the agent looks up which tools it can use.",
  write: "The model writes a short JavaScript function to get and process the data.",
  check: "The code is saved and checked for blocked operations before it can run.",
  sandbox:
    "It runs in an isolated Cloudflare Worker with no internet access and no secrets, using only approved tools.",
  answer: "Only a compact summary goes back to the model, which writes the reply.",
};

const flowSteps = document.getElementById("flow-steps");
const flowDetail = document.getElementById("flow-detail");

if (flowSteps && flowDetail) {
  const tabs = Array.from(flowSteps.querySelectorAll('[role="tab"]'));

  function selectTab(tab) {
    const stepKey = tab.getAttribute("data-step");
    if (!stepKey || !(stepKey in STEP_EXPLANATIONS)) return;

    for (const item of tabs) {
      const selected = item === tab;
      item.setAttribute("aria-selected", selected ? "true" : "false");
      item.setAttribute("tabindex", selected ? "0" : "-1");
    }

    flowDetail.setAttribute("aria-labelledby", tab.id);
    flowDetail.textContent = STEP_EXPLANATIONS[stepKey];
  }

  flowSteps.addEventListener("click", (event) => {
    const tab = event.target.closest('[role="tab"]');
    if (tab) {
      selectTab(tab);
    }
  });

  flowSteps.addEventListener("keydown", (event) => {
    const currentIndex = tabs.indexOf(document.activeElement);
    if (currentIndex === -1) return;

    let nextIndex = -1;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      nextIndex = (currentIndex + 1) % tabs.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = tabs.length - 1;
    }

    if (nextIndex !== -1) {
      event.preventDefault();
      const targetTab = tabs[nextIndex];
      targetTab.focus();
      selectTab(targetTab);
    }
  });
}

const themeToggle = document.getElementById("theme-toggle");
const rootEl = document.documentElement;

function applyTheme(theme) {
  const isDark = theme === "dark";
  rootEl.setAttribute("data-theme", isDark ? "dark" : "light");
  if (themeToggle) {
    themeToggle.textContent = isDark ? "Light" : "Dark";
    themeToggle.setAttribute("aria-pressed", isDark ? "true" : "false");
  }
}

try {
  const saved = localStorage.getItem("portfolio-theme");
  if (saved === "dark" || saved === "light") {
    applyTheme(saved);
  }
} catch {
  // Ignore storage restrictions
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const current = rootEl.getAttribute("data-theme") === "dark" ? "dark" : "light";
    const next = current === "dark" ? "light" : "dark";
    applyTheme(next);
    try {
      localStorage.setItem("portfolio-theme", next);
    } catch {
      // Ignore storage restrictions
    }
  });
}

const copyBtn = document.getElementById("copy-email-btn");
const copyStatus = document.getElementById("copy-status");
if (copyBtn) {
  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText("work.bhanu2004@gmail.com");
      if (copyStatus) copyStatus.textContent = "Copied";
      setTimeout(() => {
        if (copyStatus) copyStatus.textContent = "";
      }, 1800);
    } catch {
      if (copyStatus) copyStatus.textContent = "Copy manually: work.bhanu2004@gmail.com";
    }
  });
}
