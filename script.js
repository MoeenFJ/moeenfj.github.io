(() => {
  const yearEl = document.getElementById("year");
  const navToggle = document.getElementById("nav-toggle");
  const biomeLinksWrap = document.getElementById("biome-links");
  const biomeLinks = document.querySelectorAll(".biome-link");
  const biomeSections = document.querySelectorAll("[data-biome-section]");

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Mobile menu
  if (navToggle && biomeLinksWrap) {
    navToggle.addEventListener("click", () => {
      const isOpen = biomeLinksWrap.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    biomeLinks.forEach((link) => {
      link.addEventListener("click", () => {
        biomeLinksWrap.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Active biome tracking via IntersectionObserver
  const setActiveBiome = (id) => {
    biomeLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("data-biome") === id);
    });
  };

  if ("IntersectionObserver" in window && biomeSections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("data-biome-section");
            if (id) setActiveBiome(id);
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );

    biomeSections.forEach((sec) => observer.observe(sec));
  }

  // Clipboard helper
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
