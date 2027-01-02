/**
 * Ctrl+K / Cmd+K instant command palette indexing all 24 standalone browser apps
 * (/lab/, /pravopys/, and all 23 /lab/<slug>/ workbenches) + all 159 cataloged repos.
 */

import { el } from "./security.js";

const STANDALONE_APPS = [
  { label: "AI Lab Directory — All 24 Offline Workbenches", href: "/lab/", meta: "Hub" },
  { label: "Онлайн Правопис-2026 — Ukrainian Orthography Linter", href: "/pravopys/", meta: "NLP" },
  { label: "pause-effect — Prosodic Pause & 8k Context Skeletonizer", href: "/lab/pause-effect/", meta: "Core" },
  { label: "qloom — 6-Plane Agent State & Bernstein Wave DAG", href: "/lab/qloom/", meta: "Protocol" },
  { label: "mcp-spendguard — L7 MCP Proxy & OWASP MCP03", href: "/lab/mcp-spendguard/", meta: "AppSec" },
  { label: "quipu — Typed @table Ledger & Double-Entry Math", href: "/lab/quipu/", meta: "Protocol" },
  { label: "orchestration-memory — 5-Package Funnel & DAG Suite", href: "/lab/orchestration-memory/", meta: "Protocol" },
  { label: "safety-spec-harness — 8-Package Security & AST Suite", href: "/lab/safety-spec-harness/", meta: "AppSec" },
  { label: "ukrainian-nlp — Stopwords & Sentiment Analyzer", href: "/lab/ukrainian-nlp/", meta: "NLP" },
  { label: "eloquence-engine — Classical Rhetoric & Anti-Slop", href: "/lab/eloquence-engine/", meta: "Rhetoric" },
  { label: "rationale-engine — 5-Layer Proposal Rationale", href: "/lab/rationale-engine/", meta: "Logic" },
  { label: "roster-engine — Multi-Agent Governance Runtime", href: "/lab/roster-engine/", meta: "Protocol" },
  { label: "siglum — OKF v0.3 Validation & Trust Tier", href: "/lab/siglum/", meta: "Logic" },
  { label: "rostra — Adversarial Debate & Dung Semantics", href: "/lab/rostra/", meta: "Logic" },
  { label: "taxis — 28-Role Subagent Map & BWM Weights", href: "/lab/taxis/", meta: "Protocol" },
  { label: "diamonds-workbench — Universal 100+ Gate Suite", href: "/lab/diamonds-workbench/", meta: "Suite" },
  { label: "toc-flake-semver — Flow Muda, Flake Chaos & SemVer", href: "/lab/toc-flake-semver/", meta: "CI Gate" },
  { label: "logos-kredo — Argument Borrow-Checker & Veto", href: "/lab/logos-kredo/", meta: "Logic" },
  { label: "cogtop-crucible — Cognitive Load, HabitOps & IFR", href: "/lab/cogtop-crucible/", meta: "Cognitive" },
  { label: "systems-physics — Agent-Ready, Cascade & USL Scaling", href: "/lab/systems-physics/", meta: "Systems" },
  { label: "causal-formal — Causal / SMT / ZPD Formal Suite", href: "/lab/causal-formal/", meta: "Formal" },
  { label: "git-cortex — Cognitive Memory & Focus Router", href: "/lab/git-cortex/", meta: "Memory" },
  { label: "pulse-spine — Hybrid SQLite WAL Event Broker", href: "/lab/pulse-spine/", meta: "Protocol" },
  { label: "formal-verify — 5-Engine Formal Verification Suite", href: "/lab/formal-verify/", meta: "Formal" },
  { label: "probatio — Verification Epistemology Prover", href: "/lab/probatio/", meta: "Formal" },
];

const SECTIONS = [
  { label: "Flagship Architecture & Bento Showcase", href: "#flagships", meta: "Section" },
  { label: "Interactive Zero-Install AI Lab (23 Workbenches)", href: "#ai-lab", meta: "Lab" },
  { label: "Complete 159-Tool Directory (161 Public Repos)", href: "#ecosystem", meta: "Directory" },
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
    const appMatches = STANDALONE_APPS.filter(
      (a) => !q || a.label.toLowerCase().includes(q) || a.meta.toLowerCase().includes(q),
    ).slice(0, q ? 12 : 6);

    const repoMatches = getRepos()
      .filter((r) => {
        if (!q) return true;
        const hay =
          typeof r._haystack === "string" && r._haystack
            ? r._haystack
            : `${r.name} ${r.cluster || ""} ${r.track || ""} ${r.summary} ${r.stack.join(" ")}`.toLowerCase();
        return hay.includes(q);
      })
      .slice(0, 10)
      .map((r) => ({
        label: r.name,
        href: r.subpageUrl || r.url,
        meta: `${r.cluster || r.license} · ★ ${r.stars}`,
        external: !r.subpageUrl,
      }));

    const sectionMatches = SECTIONS.filter((s) => !q || s.label.toLowerCase().includes(q));
    const items = [...appMatches, ...repoMatches, ...sectionMatches].map((item) => {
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
        el("li", { className: "cmdk-item", textContent: "No matching workbenches, repositories, or sections." }),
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
