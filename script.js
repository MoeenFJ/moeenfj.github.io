(() => {
  const yearEl = document.getElementById("year");

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  const copyText = async (text, button, copiedLabel) => {
    const original = button.textContent;
    try {
      await navigator.clipboard.writeText(text);
      button.textContent = copiedLabel;
      window.setTimeout(() => {
        button.textContent = original;
      }, 1700);
    } catch {
      button.textContent = "Failed";
      window.setTimeout(() => {
        button.textContent = original;
      }, 1700);
    }
  };

  document.querySelectorAll(".arch-copy").forEach((btn) => {
    btn.addEventListener("click", () => {
      copyText(btn.getAttribute("data-bib") || "", btn, "Copied ✓");
    });
  });

  const copyEmailBtn = document.getElementById("copy-email-btn");
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", () => {
      copyText(copyEmailBtn.getAttribute("data-email") || "", copyEmailBtn, "Copied ✓");
    });
  }
})();
