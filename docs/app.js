const archFlow = document.getElementById("arch-flow");
const archDetail = document.getElementById("arch-detail");

if (archFlow && archDetail) {
  archFlow.addEventListener("click", (event) => {
    const target = event.target.closest(".arch-step");
    if (!target) return;
    for (const step of archFlow.querySelectorAll(".arch-step")) {
      step.classList.remove("active");
    }
    target.classList.add("active");
    const detail = target.getAttribute("data-detail");
    if (detail) {
      archDetail.textContent = detail;
    }
  });
}

const copyBtn = document.getElementById("copy-email-btn");
if (copyBtn) {
  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText("work.bhanu2004@gmail.com");
      const original = copyBtn.textContent;
      copyBtn.textContent = "Copied!";
      setTimeout(() => {
        copyBtn.textContent = original || "Copy Email";
      }, 1500);
    } catch {
      copyBtn.textContent = "work.bhanu2004@gmail.com";
    }
  });
}
