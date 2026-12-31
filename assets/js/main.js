/**
 * Main entry point: coordinates theme, i18n, audience lenses, directory filtering,
 * interactive AI lab, idle-deferred GitHub telemetry, WebMCP, and command palette.
 */

import { CURATED_REPOS } from "./catalog.js";
import { applyLanguage } from "./i18n.js";
import { initPlayground, openRepoInLab } from "./playground.js";
import { applyStarTelemetry, fetchGitHubPulse } from "./github-pulse.js";
import { initCommandPalette } from "./command-palette.js";
import { registerWebMcpTools } from "./webmcp.js";
import { copyToClipboard, el } from "./security.js";

const THEME_STORAGE_KEY = "skupriienko_theme";

const state = {
  lang: "en",
  theme: "light",
  lens: "all",
  cluster: "all",
  track: "all",
  sort: "featured",
  query: "",
  showAll: false,
  repos: [...CURATED_REPOS],
  totalStars: 151,
  publicCount: 155,
};

function readStoredTheme() {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    return saved === "dark" || saved === "light" ? saved : "light";
  } catch {
    return "light";
  }
}

function applyTheme(theme) {
  const resolved = theme === "dark" ? "dark" : "light";
  state.theme = resolved;
  document.documentElement.setAttribute("data-theme", resolved);
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute("content", resolved === "light" ? "#F6F4EF" : "#151412");
  }
}

function sortRepos(list) {
  const copy = [...list];
  if (state.sort === "stars") {
    copy.sort((a, b) => (b.stars || 0) - (a.stars || 0) || a.featuredRank - b.featuredRank);
  } else if (state.sort === "updated") {
    copy.sort((a, b) => String(b.updatedAt).localeCompare(String(a.updatedAt)));
  } else {
    copy.sort((a, b) => (a.featuredRank || 99) - (b.featuredRank || 99));
  }
  return copy;
}

function buildMcpJson(repo) {
  return JSON.stringify(
    {
      mcpServers: {
        [repo.name]: {
          command: "uvx",
          args: ["--from", `git+https://github.com/skupriienko/${repo.name}.git`, `${repo.name}-mcp`],
        },
      },
    },
    null,
    2,
  );
}

function buildRepoCard(repo) {
  const isUk = state.lang === "uk";
  const desc = isUk && repo.summaryUk ? repo.summaryUk : repo.summary;
  const pipBtn = el("button", {
    type: "button",
    className: "btn-mini",
    textContent: isUk ? "Копіювати pip" : "Copy pip",
  });
  pipBtn.addEventListener("click", () => {
    copyToClipboard(repo.installCmd, `${repo.name} pip command copied`);
  });

  const actions = [pipBtn];

  if (repo.hasMcp) {
    const mcpBtn = el("button", {
      type: "button",
      className: "btn-mini",
      textContent: isUk ? "MCP JSON" : "Copy MCP JSON",
    });
    mcpBtn.addEventListener("click", () => {
      copyToClipboard(buildMcpJson(repo), `${repo.name} MCP JSON copied`);
    });
    actions.push(mcpBtn);
  }

  if (repo.liveUrl) {
    actions.push(
      el("a", {
        className: "btn-mini btn-accent-outline",
        href: repo.liveUrl,
        textContent: isUk
          ? repo.liveLabelUk || "Онлайн Правопис-2026 ↗"
          : repo.liveLabel || "Live App ↗",
      }),
    );
  }

  if (openRepoInLab(repo.name, true)) {
    const labBtn = el("button", {
      type: "button",
      className: "btn-mini btn-accent-outline",
      textContent: isUk ? "В Lab ↑" : "Try in Lab ↑",
    });
    labBtn.addEventListener("click", () => openRepoInLab(repo.name, false));
    actions.push(labBtn);
  }

  actions.push(
    el("a", {
      className: "btn-mini",
      href: repo.url,
      target: "_blank",
      rel: "noopener noreferrer",
      textContent: `★ ${repo.stars} · Repo ↗`,
    }),
  );

  return el("article", { className: "repo-card" }, [
    el("div", { className: "repo-title-row" }, [
      el("h3", { className: "repo-title", textContent: repo.name }),
      el("span", { className: "pill", textContent: `${repo.version} · ${repo.license}` }),
    ]),
    el("p", { className: "repo-desc", textContent: desc }),
    el(
      "div",
      { className: "tag-row" },
      repo.stack.map((tag) => el("span", { className: "tag-chip", textContent: tag })),
    ),
    el("div", { className: "card-actions" }, actions),
  ]);
}

function renderDirectory() {
  const grid = document.getElementById("repo-grid");
  const statusEl = document.getElementById("repo-count-status");
  const toggleBtn = document.getElementById("toggle-all-repos");
  if (!grid) return;

  const q = state.query.trim().toLowerCase();
  const filtered = sortRepos(state.repos).filter((repo) => {
    const matchCluster = state.cluster === "all" || repo.cluster === state.cluster;
    const matchTrack =
      state.track === "all" ||
      (state.track === "safe-rust" ? Boolean(repo.hasRust) : repo.track === state.track);
    const matchLens = state.lens === "all" || (repo.lenses && repo.lenses.includes(state.lens));
    const haystack = `${repo.name} ${repo.cluster || ""} ${repo.summary} ${repo.summaryUk || ""} ${repo.stack.join(" ")}`.toLowerCase();
    const matchQuery = !q || haystack.includes(q);
    return matchCluster && matchTrack && matchLens && matchQuery;
  });

  const hasActiveFilter =
    state.cluster !== "all" || state.track !== "all" || state.lens !== "all" || Boolean(q);
  const expanded = hasActiveFilter || state.showAll;
  const visible = expanded ? filtered : filtered.slice(0, 24);
  const nodes = visible.map(buildRepoCard);

  if (statusEl) {
    statusEl.textContent =
      state.lang === "uk"
        ? `Показано ${visible.length} з ${filtered.length} репозиторіїв (усього ${state.repos.length})`
        : `Showing ${visible.length} of ${filtered.length} repositories (${state.repos.length} total)`;
  }

  if (toggleBtn) {
    if (hasActiveFilter || filtered.length <= 24) {
      toggleBtn.hidden = true;
    } else {
      toggleBtn.hidden = false;
      toggleBtn.textContent = state.showAll
        ? state.lang === "uk"
          ? "Згорнути до Топ-24"
          : "Show Top 24 Featured"
        : state.lang === "uk"
          ? `Показати всі ${filtered.length} репозиторіїв`
          : `Show All ${filtered.length} Repositories`;
    }
  }

  if (nodes.length === 0) {
    grid.replaceChildren(
      el("p", {
        className: "section-lead",
        textContent: state.lang === "uk" ? "Немає репозиторіїв за цим фільтром." : "No repositories match your current filter.",
      }),
    );
    return;
  }
  grid.replaceChildren(...nodes);
}

function applyBentoLens() {
  for (const card of document.querySelectorAll(".bento-card")) {
    const lenses = (card.getAttribute("data-lenses") || "all").split(/\s+/);
    const match = state.lens === "all" || lenses.includes(state.lens);
    card.classList.toggle("is-dimmed", !match);
  }
}

function bindGlobalInteractions() {
  const themeBtn = document.getElementById("theme-toggle");
  themeBtn?.addEventListener("click", () => {
    const nextTheme = state.theme === "light" ? "dark" : "light";
    applyTheme(nextTheme);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  });

  const langBtn = document.getElementById("lang-toggle");
  langBtn?.addEventListener("click", () => {
    state.lang = state.lang === "en" ? "uk" : "en";
    applyLanguage(state.lang);
    applyStarTelemetry(state.totalStars, state.publicCount, state.lang);
    renderDirectory();
  });

  for (const btn of document.querySelectorAll(".lens-btn")) {
    btn.addEventListener("click", () => {
      for (const b of document.querySelectorAll(".lens-btn")) b.classList.remove("is-active");
      btn.classList.add("is-active");
      state.lens = btn.getAttribute("data-lens") || "all";
      applyBentoLens();
      renderDirectory();
    });
  }

  for (const btn of document.querySelectorAll(".cluster-btn")) {
    btn.addEventListener("click", () => {
      for (const b of document.querySelectorAll(".cluster-btn")) b.classList.remove("is-active");
      btn.classList.add("is-active");
      state.cluster = btn.getAttribute("data-cluster") || "all";
      renderDirectory();
    });
  }

  for (const btn of document.querySelectorAll(".track-btn")) {
    btn.addEventListener("click", () => {
      for (const b of document.querySelectorAll(".track-btn")) b.classList.remove("is-active");
      btn.classList.add("is-active");
      state.track = btn.getAttribute("data-track") || "all";
      renderDirectory();
    });
  }

  const toggleAllBtn = document.getElementById("toggle-all-repos");
  toggleAllBtn?.addEventListener("click", () => {
    state.showAll = !state.showAll;
    renderDirectory();
  });

  for (const jump of document.querySelectorAll("[data-track-jump]")) {
    jump.addEventListener("click", () => {
      const targetTrack = jump.getAttribute("data-track-jump") || "all";
      state.track = targetTrack;
      for (const b of document.querySelectorAll(".track-btn")) {
        b.classList.toggle("is-active", b.getAttribute("data-track") === targetTrack);
      }
      renderDirectory();
    });
  }

  const searchInput = document.getElementById("repo-search");
  searchInput?.addEventListener("input", () => {
    state.query = searchInput.value;
    renderDirectory();
  });

  const sortSelect = document.getElementById("repo-sort");
  sortSelect?.addEventListener("change", () => {
    state.sort = sortSelect.value;
    renderDirectory();
  });

  for (const btn of document.querySelectorAll(".copy-install-btn")) {
    btn.addEventListener("click", () => {
      const cmd = btn.getAttribute("data-cmd") || "";
      copyToClipboard(cmd, "Install command copied");
    });
  }

  for (const btn of document.querySelectorAll(".copy-quote-btn")) {
    btn.addEventListener("click", () => {
      const quote = btn.getAttribute("data-quote") || "";
      copyToClipboard(quote, "Shareable quote copied");
    });
  }

  // Close mobile menu when a link is clicked
  const mobileNav = document.getElementById("mobile-nav-details");
  if (mobileNav) {
    for (const link of mobileNav.querySelectorAll("a")) {
      link.addEventListener("click", () => {
        mobileNav.open = false;
      });
    }
  }
}

function scheduleIdlePulse() {
  const runPulse = async () => {
    const pulse = await fetchGitHubPulse(CURATED_REPOS);
    state.repos = pulse.repos;
    state.totalStars = pulse.totalStars;
    state.publicCount = pulse.publicCount;
    applyStarTelemetry(state.totalStars, state.publicCount, state.lang);
    renderDirectory();
  };
  if (typeof window.requestIdleCallback === "function") {
    window.requestIdleCallback(() => {
      runPulse();
    }, { timeout: 1500 });
  } else {
    window.setTimeout(runPulse, 120);
  }
}

function bootstrap() {
  applyTheme(readStoredTheme());
  registerWebMcpTools();
  applyLanguage(state.lang);
  bindGlobalInteractions();
  initPlayground();
  renderDirectory();
  initCommandPalette(() => state.repos);
  applyStarTelemetry(state.totalStars, state.publicCount, state.lang);
  scheduleIdlePulse();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", bootstrap);
} else {
  bootstrap();
}
