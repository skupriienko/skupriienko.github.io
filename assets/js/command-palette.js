/**
 * Ctrl+K / Cmd+K instant command palette for navigating repos & sections.
 */

import { el } from "./security.js";

const SECTIONS = [
  { label: "Онлайн Правопис-2026 — Ukrainian Orthography 2026 Linter", href: "pravopys/", meta: "Live App" },
  { label: "Flagship Architecture & Bento Showcase", href: "#flagships", meta: "Section" },
  { label: "Interactive Zero-Install AI Lab (18 Tabs · 94+ Repos)", href: "#ai-lab", meta: "Lab" },
  { label: "Complete 137-Repo Open-Source & Product Directory", href: "#ecosystem", meta: "Directory" },
  { label: "Technical Stack, Soft Skills & Polymathic Horizon", href: "#skills-mind", meta: "Skills" },
  { label: "For CTOs, VPs of Engineering & Recruiters", href: "#hire-me", meta: "Hiring" },
  { label: "Shareable Theses & Road to 10,000 Stars", href: "#theses-media", meta: "Growth" },
];

export function initCommandPalette(getRepos) {
  const dialog = document.getElementById("cmdk-dialog");
  const trigger = document.getElementById("cmdk-trigger");
  const closeBtn = document.getElementById("cmdk-close");
  const input = document.getElementById("cmdk-input");
  const results = document.getElementById("cmdk-results");
  if (!dialog || !input || !results) return;

  const renderResults = (query) => {
    const q = query.trim().toLowerCase();
    const repoMatches = getRepos()
      .filter((r) => {
        if (!q) return true;
        const hay = `${r.name} ${r.cluster || ""} ${r.track || ""} ${r.summary} ${r.stack.join(" ")}`.toLowerCase();
        return hay.includes(q);
      })
      .slice(0, 10)
      .map((r) => ({
        label: r.name,
        href: r.url,
        meta: `${r.cluster || r.license} · ★ ${r.stars}`,
        external: true,
      }));

    const sectionMatches = SECTIONS.filter((s) => !q || s.label.toLowerCase().includes(q));
    const items = [...repoMatches, ...sectionMatches].map((item) => {
      const anchor = el(
        "a",
        {
          className: "cmdk-item",
          href: item.href,
          target: item.external ? "_blank" : null,
          rel: item.external ? "noopener noreferrer" : null,
        },
        [
          el("span", { textContent: item.label }),
          el("span", { className: "mono-stat", textContent: item.meta }),
        ],
      );
      anchor.addEventListener("click", () => dialog.close());
      return el("li", {}, anchor);
    });

    if (items.length === 0) {
      results.replaceChildren(
        el("li", { className: "cmdk-item", textContent: "No matching repositories or sections." }),
      );
      return;
    }
    results.replaceChildren(...items);
  };

  const openPalette = () => {
    input.value = "";
    renderResults("");
    dialog.showModal();
    input.focus();
  };

  trigger?.addEventListener("click", openPalette);
  closeBtn?.addEventListener("click", () => dialog.close());
  input.addEventListener("input", () => renderResults(input.value));

  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) dialog.close();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && dialog.open) {
      e.preventDefault();
      dialog.close();
      return;
    }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (dialog.open) dialog.close();
      else openPalette();
    }
  });
}
