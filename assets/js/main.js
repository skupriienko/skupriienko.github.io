/**
 * Main entry point: coordinates theme, i18n, audience lenses, directory filtering,
 * interactive AI lab, idle-deferred GitHub telemetry, WebMCP, and command palette.
 */

import { CURATED_REPOS, PRERELEASE_CARD } from "./catalog.js";
import { applyLanguage } from "./i18n.js";
import { initPlayground, openRepoInLab } from "./playground.js";
import { applyStarTelemetry, fetchGitHubPulse } from "./github-pulse.js";
import { initCommandPalette } from "./command-palette.js";
import { registerWebMcpTools } from "./webmcp.js";
import { copyToClipboard, el } from "./security.js";

const state = {
  lang: "en",
  theme: "light",
  lens: "all",
  track: "all",
  sort: "featured",
  query: "",
  repos: [...CURATED_REPOS],
  totalStars: 145,
  publicCount: 30,
};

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

function buildRepoCard(repo) {
  const isUk = state.lang === "uk";
  const desc = isUk && repo.summaryUk ? repo.summaryUk : repo.summary;
  const actions = [
    el("button", {
      type: "button",
      className: "btn-mini",
      textContent: isUk ? "Копіювати pip/git" : "Copy Install",
    }),
    el("a", {
      className: "btn-mini",
      href: repo.url,
      target: "_blank",
      rel: "noopener noreferrer",
      textContent: `★ ${repo.stars} · Repo ↗`,
    }),
  ];

  actions[0].addEventListener("click", () => {
    copyToClipboard(repo.installCmd, `${repo.name} install command copied`);
  });

  const labBtn = el("button", {
    type: "button",
    className: "btn-mini btn-accent-outline",
    textContent: isUk ? "В Lab ↑" : "Try in Lab ↑",
  });
  if (openRepoInLab(repo.name, true)) {
    labBtn.addEventListener("click", () => openRepoInLab(repo.name, false));
    actions.splice(1, 0, labBtn);
  }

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

function buildPrereleaseCard() {
  const isUk = state.lang === "uk";
  return el("article", { className: "repo-card repo-card-prerelease" }, [
    el("div", { className: "repo-title-row" }, [
      el("h3", {
        className: "repo-title",
        textContent: isUk ? PRERELEASE_CARD.nameUk : PRERELEASE_CARD.name,
      }),
      el("span", { className: "pill pill-amber", textContent: PRERELEASE_CARD.version }),
    ]),
    el("p", {
      className: "repo-desc",
      textContent: isUk ? PRERELEASE_CARD.summaryUk : PRERELEASE_CARD.summary,
    }),
    el(
      "div",
      { className: "tag-row" },
      PRERELEASE_CARD.stack.map((tag) => el("span", { className: "tag-chip", textContent: tag })),
    ),
    el("div", { className: "card-actions" }, [
      el("a", {
        className: "btn-mini btn-accent-outline",
        href: PRERELEASE_CARD.url,
        target: "_blank",
        rel: "noopener noreferrer",
        textContent: isUk ? "Стежити за релізами @skupriienko ↗" : "Follow @skupriienko for Release Alerts ↗",
      }),
    ]),
  ]);
}

function renderDirectory() {
  const grid = document.getElementById("repo-grid");
  if (!grid) return;

  const q = state.query.trim().toLowerCase();
  const filtered = sortRepos(state.repos).filter((repo) => {
    const matchTrack = state.track === "all" || repo.track === state.track;
    const matchLens = state.lens === "all" || repo.lenses.includes(state.lens);
    const haystack = `${repo.name} ${repo.summary} ${repo.summaryUk || ""} ${repo.stack.join(" ")}`.toLowerCase();
    const matchQuery = !q || haystack.includes(q);
    return matchTrack && matchLens && matchQuery;
  });

  const nodes = filtered.map(buildRepoCard);
  const showPrerelease =
    (state.track === "all" || state.track === "business") &&
    (state.lens === "all" || PRERELEASE_CARD.lenses.includes(state.lens)) &&
    (!q || PRERELEASE_CARD.summary.toLowerCase().includes(q) || "pre-release".includes(q));

  if (showPrerelease) {
    nodes.push(buildPrereleaseCard());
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
    state.theme = state.theme === "light" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", state.theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", state.theme === "light" ? "#FAF9F6" : "#090B0E");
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

  for (const btn of document.querySelectorAll(".track-btn")) {
    btn.addEventListener("click", () => {
      for (const b of document.querySelectorAll(".track-btn")) b.classList.remove("is-active");
      btn.classList.add("is-active");
      state.track = btn.getAttribute("data-track") || "all";
      renderDirectory();
    });
  }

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
