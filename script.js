(() => {
  const yearEl = document.getElementById("year");

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  const parseHex = (hex) => {
    const clean = hex.trim().replace("#", "");
    const full =
      clean.length === 3
        ? clean
            .split("")
            .map((c) => c + c)
            .join("")
        : clean;
    const n = parseInt(full, 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  };

  const mixRgb = (a, b, t) => {
    const r = Math.round(a[0] + (b[0] - a[0]) * t);
    const g = Math.round(a[1] + (b[1] - a[1]) * t);
    const bl = Math.round(a[2] + (b[2] - a[2]) * t);
    return `rgb(${r},${g},${bl})`;
  };

  // Solid-color recursive triangle fractal borders with crisp faceted steps
  const buildTriangleFractal = (container, seed) => {
    const W = 1600;
    const H = 96;
    const rowH = H / 2;
    const B = 54;
    const NS = "http://www.w3.org/2000/svg";

    const styles = getComputedStyle(container);
    const fromHex = styles.getPropertyValue("--from").trim() || "#ffffff";
    const toHex = styles.getPropertyValue("--to").trim() || "#000000";
    const fromRgb = parseHex(fromHex);
    const toRgb = parseHex(toHex);

    const hashPts = (pts) => {
      let h = (2166136261 ^ seed) >>> 0;
      for (let i = 0; i < pts.length; i++) {
        h ^= Math.round(pts[i][0] * 10);
        h = Math.imul(h, 16777619) >>> 0;
        h ^= Math.round(pts[i][1] * 10);
        h = Math.imul(h, 16777619) >>> 0;
      }
      return h >>> 0;
    };

    const leaves = [];

    const subdivide = (pts, depth) => {
      const cx = (pts[0][0] + pts[1][0] + pts[2][0]) / 3;
      const cy = (pts[0][1] + pts[1][1] + pts[2][1]) / 3;
      const ridge =
        rowH +
        10 * Math.sin(cx * 0.008 + seed * 1.7) +
        5 * Math.cos(cx * 0.021 - seed * 0.9);
      const dist = Math.abs(cy - ridge);
      const h = hashPts(pts);

      const maxSubChance = dist < 22 ? 88 : dist < 34 ? 58 : 22;
      if (depth < 3 && h % 100 < maxSubChance - depth * 11) {
        const [p0, p1, p2] = pts;
        const m01 = [(p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2];
        const m12 = [(p1[0] + p2[0]) / 2, (p1[1] + p2[1]) / 2];
        const m20 = [(p2[0] + p0[0]) / 2, (p2[1] + p0[1]) / 2];
        subdivide([p0, m01, m20], depth + 1);
        subdivide([m01, p1, m12], depth + 1);
        subdivide([m20, m12, p2], depth + 1);
        subdivide([m01, m12, m20], depth + 1);
        return;
      }

      // Stepped solid fractal facets following smooth vertical gradient
      const rawT = Math.max(0, Math.min(1, (cy - 5) / (H - 10)));
      const smoothT = rawT * rawT * (3 - 2 * rawT);
      const edgeFade = Math.sin(rawT * Math.PI);
      const facetOffset = (((h % 1000) / 1000) - 0.5) * 0.34 * edgeFade;
      const clamped = Math.max(0, Math.min(1, smoothT + facetOffset));
      const stepped = Math.round(clamped * 5) / 5;
      leaves.push([pts, mixRgb(fromRgb, toRgb, stepped)]);
    };

    // Full gapless 2-row triangular tessellation across -B .. W + B
    for (let x = -B; x < W + B; x += B) {
      // Row 0 (0 .. rowH)
      subdivide([[x, rowH], [x + B, rowH], [x + B / 2, 0]], 0);
      subdivide([[x + B / 2, 0], [x + 1.5 * B, 0], [x + B, rowH]], 0);
      // Row 1 (rowH .. H) sharing vertices along y = rowH
      subdivide([[x, rowH], [x + B, rowH], [x + B / 2, H]], 0);
      subdivide([[x + B / 2, H], [x + 1.5 * B, H], [x + B, rowH]], 0);
    }

    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    svg.setAttribute("preserveAspectRatio", "xMidYMid slice");

    const bgRect = document.createElementNS(NS, "rect");
    bgRect.setAttribute("width", String(W));
    bgRect.setAttribute("height", String(H));
    bgRect.setAttribute("fill", fromHex);
    svg.appendChild(bgRect);

    const frag = document.createDocumentFragment();
    for (const [pts, color] of leaves) {
      const poly = document.createElementNS(NS, "polygon");
      poly.setAttribute("points", pts.map((p) => `${p[0]},${p[1]}`).join(" "));
      poly.setAttribute("fill", color);
      poly.setAttribute("stroke", color);
      poly.setAttribute("stroke-width", "0.6");
      frag.appendChild(poly);
    }
    svg.appendChild(frag);

    container.appendChild(svg);
  };

  document.querySelectorAll(".fractal-bridge").forEach((el, idx) => {
    const seed = Number(el.getAttribute("data-seed")) || (idx + 1) * 13;
    buildTriangleFractal(el, seed);
  });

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

  // Slideshows & Image Lightbox
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCap = document.getElementById("lightbox-caption");
  const lightboxCounter = document.getElementById("lightbox-counter");
  const lightboxPrev = document.getElementById("lightbox-prev");
  const lightboxNext = document.getElementById("lightbox-next");
  const lightboxClose = document.getElementById("lightbox-close");

  let lbItems = [];
  let lbIndex = 0;

  const renderLightbox = () => {
    if (!lightbox || !lightboxImg || !lightboxCap || !lbItems.length) return;
    const item = lbItems[lbIndex];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.alt;
    lightboxCap.textContent = item.caption;
    if (lightboxCounter) {
      lightboxCounter.textContent = lbItems.length > 1 ? `${lbIndex + 1} / ${lbItems.length}` : "";
    }
    if (lightboxPrev && lightboxNext) {
      const single = lbItems.length <= 1;
      lightboxPrev.classList.toggle("hidden", single);
      lightboxNext.classList.toggle("hidden", single);
    }
  };

  const openLightbox = (items, index) => {
    if (!lightbox) return;
    lbItems = items;
    lbIndex = index;
    renderLightbox();
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
  };

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
  };

  document.querySelectorAll("[data-slideshow]").forEach((root) => {
    const slides = Array.from(root.querySelectorAll(".slide"));
    const prevBtn = root.querySelector(".slide-prev");
    const nextBtn = root.querySelector(".slide-next");
    const captionEl = root.querySelector(".slide-caption");
    const counterEl = root.querySelector(".slide-counter");
    const dotsWrap = root.querySelector(".slide-dots");
    if (!slides.length) return;

    let current = 0;
    const dots = [];

    slides.forEach((_, idx) => {
      if (!dotsWrap) return;
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "slide-dot" + (idx === 0 ? " active" : "");
      dot.setAttribute("aria-label", `Go to slide ${idx + 1}`);
      dot.addEventListener("click", () => goTo(idx));
      dotsWrap.appendChild(dot);
      dots.push(dot);
    });

    const goTo = (idx) => {
      current = (idx + slides.length) % slides.length;
      slides.forEach((s, i) => s.classList.toggle("active", i === current));
      dots.forEach((d, i) => d.classList.toggle("active", i === current));
      const cap = slides[current].querySelector("figcaption");
      if (captionEl && cap) captionEl.textContent = cap.textContent;
      if (counterEl) counterEl.textContent = `${current + 1} / ${slides.length}`;
    };

    if (prevBtn) prevBtn.addEventListener("click", () => goTo(current - 1));
    if (nextBtn) nextBtn.addEventListener("click", () => goTo(current + 1));

    const items = slides.map((s) => {
      const img = s.querySelector("img");
      const cap = s.querySelector("figcaption");
      return {
        src: img ? img.currentSrc || img.src : "",
        alt: img ? img.alt : "",
        caption: cap ? cap.textContent : ""
      };
    });

    slides.forEach((s, i) => {
      const img = s.querySelector("img");
      if (img) {
        img.addEventListener("click", () => openLightbox(items, i));
      }
    });

    goTo(0);
  });

  document.querySelectorAll(".media-card img").forEach((img) => {
    img.addEventListener("click", () => {
      const fig = img.closest("figure");
      const cap = fig ? fig.querySelector("figcaption") : null;
      openLightbox(
        [{ src: img.currentSrc || img.src, alt: img.alt, caption: cap ? cap.textContent : img.alt }],
        0
      );
    });
  });

  if (lightboxPrev) {
    lightboxPrev.addEventListener("click", () => {
      if (lbItems.length <= 1) return;
      lbIndex = (lbIndex - 1 + lbItems.length) % lbItems.length;
      renderLightbox();
    });
  }
  if (lightboxNext) {
    lightboxNext.addEventListener("click", () => {
      if (lbItems.length <= 1) return;
      lbIndex = (lbIndex + 1) % lbItems.length;
      renderLightbox();
    });
  }
  if (lightboxClose) {
    lightboxClose.addEventListener("click", closeLightbox);
  }
  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (!lightbox || !lightbox.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft" && lbItems.length > 1) {
      lbIndex = (lbIndex - 1 + lbItems.length) % lbItems.length;
      renderLightbox();
    }
    if (e.key === "ArrowRight" && lbItems.length > 1) {
      lbIndex = (lbIndex + 1) % lbItems.length;
      renderLightbox();
    }
  });
})();
