/**
 * Live GitHub API pulse with 8s AbortController timeout, 15-min sessionStorage cache,
 * native <progress> telemetry (zero inline CSSOM mutations), and strict slug/URL validation.
 */

import { isValidRepoSlug, isValidSkupriienkoRepoUrl, safeJsonParse } from "./security.js";

const CACHE_KEY = "skupriienko_gh_pulse_v3";
const CACHE_TTL_MS = 15 * 60 * 1000;
const TARGET_STARS = 10000;
const TARGET_DATE = new Date("2027-07-01T00:00:00Z");

function daysUntilTarget() {
  const diffMs = TARGET_DATE.getTime() - Date.now();
  return Math.max(0, Math.ceil(diffMs / (1000 * 60 * 60 * 24)));
}

export function applyStarTelemetry(totalStars, publicRepoCount, lang = "en") {
  const navPill = document.getElementById("nav-star-count");
  const heroPill = document.getElementById("hero-star-pill");
  const metricStars = document.getElementById("metric-stars");
  const metricRepos = document.getElementById("metric-repos");
  const metricCountdown = document.getElementById("metric-countdown");
  const goalText = document.getElementById("goal-status-text");
  const progressBar = document.getElementById("star-progress-bar");

  if (navPill) navPill.textContent = `★ ${totalStars}`;
  if (heroPill) heroPill.textContent = `★ ${totalStars}`;
  if (metricStars) metricStars.textContent = `${totalStars.toLocaleString()} / 10,000 ★`;
  if (metricRepos) metricRepos.textContent = `${publicRepoCount}+`;

  const days = daysUntilTarget();
  if (metricCountdown) {
    metricCountdown.textContent =
      lang === "uk"
        ? `До 1 липня 2027: ${days} дн.`
        : `${days} days to July 1, 2027`;
  }

  const pct = Math.min(100, Math.max(1.5, (totalStars / TARGET_STARS) * 100));
  if (progressBar) {
    progressBar.value = Math.min(TARGET_STARS, Math.max(150, totalStars));
  }
  if (goalText) {
    goalText.textContent =
      lang === "uk"
        ? `Наживо зібрано ${totalStars.toLocaleString()} / 10,000 ★ (${pct.toFixed(2)}%) на ${publicRepoCount}+ публічних репозиторіях. Залишилось ${days} днів до 1 липня 2027.`
        : `Currently at ${totalStars.toLocaleString()} / 10,000 ★ (${pct.toFixed(2)}%) across ${publicRepoCount}+ public repositories with ${days} days remaining until July 1, 2027.`;
  }
}

export async function fetchGitHubPulse(curatedRepos) {
  try {
    const cachedRaw = window.sessionStorage.getItem(CACHE_KEY);
    if (cachedRaw) {
      const cached = safeJsonParse(cachedRaw);
      if (cached && Date.now() - cached.savedAt < CACHE_TTL_MS && Array.isArray(cached.data?.repos)) {
        return cached.data;
      }
    }
  } catch {
    // Ignore storage errors in private browsing
  }

  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 8000);
  try {
    const fetchPage = async (page) => {
      const resp = await fetch(
        `https://api.github.com/users/skupriienko/repos?per_page=100&page=${page}&sort=updated`,
        {
          headers: { Accept: "application/vnd.github+json" },
          credentials: "omit",
          referrerPolicy: "no-referrer",
          signal: controller.signal,
        },
      );
      if (!resp.ok) {
        throw new Error(`HTTP ${resp.status}`);
      }
      const rawBody = await resp.text();
      const parsed = safeJsonParse(rawBody);
      if (!Array.isArray(parsed)) {
        throw new Error("Invalid API shape");
      }
      return parsed;
    };

    const page1 = await fetchPage(1);
    const page2 = page1.length >= 100 ? await fetchPage(2) : [];
    const items = [...page1, ...page2];

    const byName = new Map();
    let totalStars = 0;
    for (const r of items) {
      if (r && typeof r.name === "string" && isValidRepoSlug(r.name)) {
        byName.set(r.name.toLowerCase(), r);
        if (!r.private) {
          totalStars += Number(r.stargazers_count || 0);
        }
      }
    }

    const merged = curatedRepos.map((entry) => {
      const live = byName.get(entry.name.toLowerCase());
      if (!live) return entry;
      return {
        ...entry,
        stars: Number(live.stargazers_count ?? entry.stars),
        forks: Number(live.forks_count ?? entry.forks),
        updatedAt: live.pushed_at || entry.updatedAt,
      };
    });

    const knownNames = new Set(curatedRepos.map((c) => c.name.toLowerCase()));
    const ignoredMeta = new Set(["skupriienko", "skupriienko.github.io"]);
    for (const live of items) {
      if (!live || typeof live.name !== "string") continue;
      const lname = live.name.toLowerCase();
      if (
        !live.private &&
        !knownNames.has(lname) &&
        !ignoredMeta.has(lname) &&
        isValidRepoSlug(live.name) &&
        isValidSkupriienkoRepoUrl(live.html_url)
      ) {
        if (live.pushed_at && live.pushed_at > "2026-11-27T00:00:00Z") {
          merged.push({
            name: live.name,
            track: "business",
            lenses: ["all", "python-rust", "appsec-finops"],
            version: "New Release",
            license: live.license?.spdx_id || "Open Source",
            stars: Math.max(0, Math.min(1000000, Number(live.stargazers_count || 0))),
            forks: Math.max(0, Math.min(1000000, Number(live.forks_count || 0))),
            updatedAt: String(live.pushed_at || "").slice(0, 32),
            featuredRank: 99,
            stack: [String(live.language || "Python").slice(0, 32), ...(Array.isArray(live.topics) ? live.topics.slice(0, 2).map((t) => String(t).slice(0, 24)) : [])],
            summary: String(live.description || "Newly published repository on GitHub.").slice(0, 280),
            summaryUk: String(live.description || "Нещодавно опублікований репозиторій на GitHub.").slice(0, 280),
            installCmd: `pip install "git+https://github.com/skupriienko/${live.name}.git"`,
            url: live.html_url,
          });
        }
      }
    }

    const result = {
      repos: merged,
      totalStars,
      publicCount: items.filter((r) => r && !r.private).length,
    };

    try {
      window.sessionStorage.setItem(CACHE_KEY, JSON.stringify({ savedAt: Date.now(), data: result }));
    } catch {
      // Ignore storage quota errors
    }

    return result;
  } catch {
    const fallbackStars = curatedRepos.reduce((acc, r) => acc + (r.stars || 0), 0);
    return {
      repos: curatedRepos,
      totalStars: Math.max(fallbackStars, 145),
      publicCount: Math.max(curatedRepos.length, 93),
    };
  } finally {
    window.clearTimeout(timer);
  }
}
