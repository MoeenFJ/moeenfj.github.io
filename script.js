(() => {
  const yearEl = document.getElementById("year");

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Recursive Sierpinski-subdivided triangle fractal borders between biomes
  const buildTriangleFractal = (container, seed) => {
    const W = 1600;
    const H = 84;
    const B = 96;
    const NS = "http://www.w3.org/2000/svg";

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

    const subdivide = (pts, depth, isCenter) => {
      const cx = (pts[0][0] + pts[1][0] + pts[2][0]) / 3;
      const cy = (pts[0][1] + pts[1][1] + pts[2][1]) / 3;
      const ridge =
        42 +
        11 * Math.sin(cx * 0.008 + seed * 1.7) +
        6 * Math.cos(cx * 0.021 - seed * 0.9);
      const u = (cy - ridge) / 28;
      const h = hashPts(pts);

      if (depth < 4 && Math.abs(u) < 1.15) {
        if (isCenter && depth >= 2 && h % 10 < 3) {
          // Preserve Sierpinski center triangle cutout
        } else if (h % 100 < 90 - depth * 7) {
          const [p0, p1, p2] = pts;
          const m01 = [(p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2];
          const m12 = [(p1[0] + p2[0]) / 2, (p1[1] + p2[1]) / 2];
          const m20 = [(p2[0] + p0[0]) / 2, (p2[1] + p0[1]) / 2];
          subdivide([p0, m01, m20], depth + 1, false);
          subdivide([m01, p1, m12], depth + 1, false);
          subdivide([m20, m12, p2], depth + 1, false);
          subdivide([m01, m12, m20], depth + 1, true);
          return;
        }
      }

      if (u < -0.92) return;
      if (u > 0.92) {
        leaves.push([pts, 1.0]);
        return;
      }

      const prob = (u + 0.92) / 1.84;
      const r = (h % 1000) / 1000;
      if (r < prob * 0.96 + 0.04) {
        const step = prob * 0.78 + r * 0.22;
        let op = 0.16;
        if (step > 0.8) op = 1.0;
        else if (step > 0.6) op = 0.8;
        else if (step > 0.42) op = 0.56;
        else if (step > 0.24) op = 0.34;
        leaves.push([pts, op]);
      }
    };

    for (let x = -B / 2; x < W + B / 2; x += B) {
      subdivide([[x, H], [x + B, H], [x + B / 2, 0]], 0, false);
      subdivide([[x + B / 2, 0], [x + 1.5 * B, 0], [x + B, H]], 0, false);
    }

    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    svg.setAttribute("preserveAspectRatio", "xMidYMid slice");

    const bgRect = document.createElementNS(NS, "rect");
    bgRect.setAttribute("width", String(W));
    bgRect.setAttribute("height", String(H));
    bgRect.setAttribute("fill", "var(--from)");
    svg.appendChild(bgRect);

    const frag = document.createDocumentFragment();
    for (const [pts, op] of leaves) {
      const poly = document.createElementNS(NS, "polygon");
      poly.setAttribute("points", pts.map((p) => `${p[0]},${p[1]}`).join(" "));
      poly.setAttribute("fill", "var(--to)");
      if (op < 1.0) {
        poly.setAttribute("fill-opacity", String(op));
      } else {
        poly.setAttribute("stroke", "var(--to)");
        poly.setAttribute("stroke-width", "0.6");
      }
      frag.appendChild(poly);
    }
    svg.appendChild(frag);

    const seamRect = document.createElementNS(NS, "rect");
    seamRect.setAttribute("y", String(H - 2));
    seamRect.setAttribute("width", String(W));
    seamRect.setAttribute("height", "4");
    seamRect.setAttribute("fill", "var(--to)");
    svg.appendChild(seamRect);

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
})();
