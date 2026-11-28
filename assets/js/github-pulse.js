/**
 * Live GitHub API pulse with 8s AbortController timeout, 15-min sessionStorage cache,
 * and automatic discovery of newly published public repositories.
 */

const CACHE_KEY = "skupriienko_gh_pulse_v1";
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
    progressBar.style.width = `${pct.toFixed(1)}%`;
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
      const cached = JSON.parse(cachedRaw);
      if (Date.now() - cached.savedAt < CACHE_TTL_MS) {
        return cached.data;
      }
    }
  } catch {
    // Ignore storage errors in private browsing
  }

  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 8000);
  try {
    const resp = await fetch(
      "https://api.github.com/users/skupriienko/repos?per_page=100&sort=updated",
      {
        headers: { Accept: "application/vnd.github+json" },
        signal: controller.signal,
      },
    );
    if (!resp.ok) {
      throw new Error(`HTTP ${resp.status}`);
    }
    const items = await resp.json();
    if (!Array.isArray(items)) {
      throw new Error("Invalid API shape");
    }

    const byName = new Map(items.map((r) => [r.name.toLowerCase(), r]));
    let totalStars = 0;
    for (const r of items) {
      if (!r.private) {
        totalStars += Number(r.stargazers_count || 0);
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

    // Surface newly published public repositories automatically if pushed after initial curation
    const knownNames = new Set(curatedRepos.map((c) => c.name.toLowerCase()));
    const ignoredMeta = new Set(["skupriienko", "skupriienko.github.io"]);
    for (const live of items) {
      const lname = String(live.name || "").toLowerCase();
      if (!live.private && !knownNames.has(lname) && !ignoredMeta.has(lname) && Number(live.stargazers_count || 0) >= 0) {
        if (live.pushed_at && live.pushed_at > "2026-11-27T00:00:00Z") {
          merged.push({
            name: live.name,
            track: "business",
            lenses: ["all", "python-rust", "appsec-finops"],
            version: "New Release",
            license: live.license?.spdx_id || "Open Source",
            stars: Number(live.stargazers_count || 0),
            forks: Number(live.forks_count || 0),
            updatedAt: live.pushed_at,
            featuredRank: 99,
            stack: [live.language || "Python", ...(live.topics || []).slice(0, 2)],
            summary: live.description || "Newly published repository on GitHub.",
            summaryUk: live.description || "Нещодавно опублікований репозиторій на GitHub.",
            installCmd: `pip install "git+https://github.com/skupriienko/${live.name}.git"`,
            url: live.html_url,
          });
        }
      }
    }

    const result = {
      repos: merged,
      totalStars,
      publicCount: items.filter((r) => !r.private).length,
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
      publicCount: 29,
    };
  } finally {
    window.clearTimeout(timer);
  }
}
