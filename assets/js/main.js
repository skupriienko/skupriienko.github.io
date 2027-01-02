/**
 * Main entry point: coordinates theme, i18n, audience lenses, directory filtering,
 * 23-workbench AI Lab Bento + inline Quick Preview, same-origin pulse telemetry,
 * WebMCP, and command palette.
 */

import { CURATED_REPOS } from "./catalog.js";
import { applyLanguage } from "./i18n.js";
import { initPlayground, openRepoInLab } from "./playground.js";
import { applyStarTelemetry, fetchGitHubPulse } from "./github-pulse.js";
import { initCommandPalette } from "./command-palette.js";
import { registerWebMcpTools } from "./webmcp.js";
import { copyToClipboard, el } from "./security.js";

const THEME_STORAGE_KEY = "skupriienko_theme";
const SEARCH_CAP = 36;
const DEFAULT_CAP = 24;

const state = {
  lang: "en",
  theme: "light",
  lens: "all",
  cluster: "all",
  track: "all",
  sort: "featured",
  query: "",
  showAll: false,
  showAllMatches: false,
  repos: [...CURATED_REPOS],
  totalStars: 151,
  publicCount: 161,
  daysRemaining: 180,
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
    copy.sort((a, b) => (b.stars || 0) - (a.stars || 0) || (a.featuredRank || 99) - (b.featuredRank || 99));
  } else if (state.sort === "updated") {
    copy.sort((a, b) => String(b.updatedAt).localeCompare(String(a.updatedAt)));
  } else {
    copy.sort((a, b) => (a.featuredRank || 99) - (b.featuredRank || 99));
  }
  return copy;
}

function buildMcpJson(repo) {
  const args = Array.isArray(repo.mcpArgs) && repo.mcpArgs.length ? repo.mcpArgs : null;
  if (!args) return null;
  return JSON.stringify(
    {
      jsonrpc: "2.0",
      mcpServers: {
        [repo.name]: {
          command: "uvx",
          args: ["--from", `git+https://github.com/skupriienko/${repo.name}.git`, ...args],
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

  if (repo.hasMcp && Array.isArray(repo.mcpArgs) && repo.mcpArgs.length > 0) {
    const mcpBtn = el("button", {
      type: "button",
      className: "btn-mini",
      textContent: isUk ? "MCP JSON" : "Copy MCP JSON",
    });
    mcpBtn.addEventListener("click", () => {
      const payload = buildMcpJson(repo);
      if (payload) {
        copyToClipboard(payload, `${repo.name} MCP JSON copied`);
      }
    });
    actions.push(mcpBtn);
  }

  if (repo.subpageUrl) {
    actions.push(
      el("a", {
        className: "btn-mini btn-accent-outline",
        href: repo.subpageUrl,
        textContent: isUk ? "Відкрити стенд ↗" : "Open Workbench ↗",
      }),
    );
  } else if (repo.liveUrl) {
    actions.push(
      el("a", {
        className: "btn-mini btn-accent-outline",
        href: repo.liveUrl,
        textContent: isUk
          ? repo.liveLabelUk || "Онлайн Правопис-2026 ↗"
          : repo.liveLabel || "Live App ↗",
      }),
    );
  } else if (openRepoInLab(repo.name, true)) {
    const labBtn = el("button", {
      type: "button",
      className: "btn-mini btn-accent-outline",
      textContent: isUk ? "В Lab ↑" : "Preview in Lab ↑",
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

function getRepoHaystack(repo) {
  if (typeof repo._haystack === "string" && repo._haystack.length > 0) {
    return repo._haystack;
  }
  return `${repo.name} ${repo.cluster || ""} ${repo.summary} ${repo.summaryUk || ""} ${repo.stack.join(" ")}`.toLowerCase();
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
    const matchQuery = !q || getRepoHaystack(repo).includes(q);
    return matchCluster && matchTrack && matchLens && matchQuery;
  });

  const hasActiveFilter =
    state.cluster !== "all" || state.track !== "all" || state.lens !== "all" || Boolean(q);
  const cap = hasActiveFilter ? SEARCH_CAP : DEFAULT_CAP;
  const expanded = hasActiveFilter ? state.showAllMatches : state.showAll;
  const visible = expanded ? filtered : filtered.slice(0, cap);
  const nodes = visible.map(buildRepoCard);

  if (statusEl) {
    statusEl.textContent =
      state.lang === "uk"
        ? `Показано ${visible.length} з ${filtered.length} інструментів (${state.publicCount} публічних репо)`
        : `Showing ${visible.length} of ${filtered.length} tools (${state.publicCount} public repos)`;
  }

  if (toggleBtn) {
    if (filtered.length <= cap) {
      toggleBtn.hidden = true;
    } else {
      toggleBtn.hidden = false;
      if (hasActiveFilter) {
        toggleBtn.textContent = state.showAllMatches
          ? state.lang === "uk"
            ? `Згорнути до ${cap} збігів`
            : `Show first ${cap} matches`
          : state.lang === "uk"
            ? `Показати всі ${filtered.length} збігів`
            : `Show all ${filtered.length} matches`;
      } else {
        toggleBtn.textContent = state.showAll
          ? state.lang === "uk"
            ? "Згорнути до Топ-24"
            : "Show Top 24 Featured"
          : state.lang === "uk"
            ? `Показати всі ${filtered.length} інструментів`
            : `Show All ${filtered.length} Tools`;
      }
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
    applyStarTelemetry(state.totalStars, state.publicCount, state.lang, state.daysRemaining);
    renderDirectory();
  });

  for (const btn of document.querySelectorAll(".lens-btn")) {
    btn.addEventListener("click", () => {
      for (const b of document.querySelectorAll(".lens-btn")) b.classList.remove("is-active");
      btn.classList.add("is-active");
      state.lens = btn.getAttribute("data-lens") || "all";
      state.showAllMatches = false;
      applyBentoLens();
      renderDirectory();
    });
  }

  for (const btn of document.querySelectorAll(".cluster-btn")) {
    btn.addEventListener("click", () => {
      for (const b of document.querySelectorAll(".cluster-btn")) b.classList.remove("is-active");
      btn.classList.add("is-active");
      state.cluster = btn.getAttribute("data-cluster") || "all";
      state.showAllMatches = false;
      renderDirectory();
    });
  }

  for (const btn of document.querySelectorAll(".track-btn")) {
    btn.addEventListener("click", () => {
      for (const b of document.querySelectorAll(".track-btn")) b.classList.remove("is-active");
      btn.classList.add("is-active");
      state.track = btn.getAttribute("data-track") || "all";
      state.showAllMatches = false;
      renderDirectory();
    });
  }

  const toggleAllBtn = document.getElementById("toggle-all-repos");
  toggleAllBtn?.addEventListener("click", () => {
    const q = state.query.trim();
    const hasActiveFilter =
      state.cluster !== "all" || state.track !== "all" || state.lens !== "all" || Boolean(q);
    if (hasActiveFilter) {
      state.showAllMatches = !state.showAllMatches;
    } else {
      state.showAll = !state.showAll;
    }
    renderDirectory();
  });

  for (const jump of document.querySelectorAll("[data-track-jump]")) {
    jump.addEventListener("click", () => {
      const targetTrack = jump.getAttribute("data-track-jump") || "all";
      state.track = targetTrack;
      state.showAllMatches = false;
      for (const b of document.querySelectorAll(".track-btn")) {
        b.classList.toggle("is-active", b.getAttribute("data-track") === targetTrack);
      }
      renderDirectory();
    });
  }

  const searchForm = document.querySelector('form[toolname="search_skupriienko_repositories"]');
  searchForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const input = document.getElementById("repo-search");
    if (input) {
      state.query = input.value;
      state.showAllMatches = false;
      renderDirectory();
    }
  });

  const searchInput = document.getElementById("repo-search");
  let searchTimer = null;
  searchInput?.addEventListener("input", () => {
    if (searchTimer !== null) {
      window.clearTimeout(searchTimer);
    }
    searchTimer = window.setTimeout(() => {
      state.query = searchInput.value;
      state.showAllMatches = false;
      renderDirectory();
      searchTimer = null;
    }, 80);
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
    state.daysRemaining = pulse.daysRemaining;
    if (pulse.changed) {
      applyStarTelemetry(state.totalStars, state.publicCount, state.lang, state.daysRemaining);
      renderDirectory();
    }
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
  applyStarTelemetry(state.totalStars, state.publicCount, state.lang, state.daysRemaining);
  scheduleIdlePulse();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", bootstrap);
} else {
  bootstrap();
}
