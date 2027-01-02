/**
 * Same-origin pulse snapshot loader (/assets/data/pulse.json).
 * Zero api.github.com calls, zero HTTP 403 downgrades, zero post-paint DOM churn
 * when telemetry already matches the static HTML defaults.
 */

import { safeJsonParse } from "./security.js";

const PULSE_URL = "/assets/data/pulse.json";
const TARGET_STARS = 10000;
const TARGET_DATE = new Date("2027-07-01T00:00:00Z");

function daysUntilTarget(snapshotDays) {
  if (typeof snapshotDays === "number" && Number.isFinite(snapshotDays) && snapshotDays >= 0) {
    return Math.round(snapshotDays);
  }
  const diffMs = TARGET_DATE.getTime() - Date.now();
  return Math.max(0, Math.ceil(diffMs / (1000 * 60 * 60 * 24)));
}

function setTextIfChanged(node, nextText) {
  if (node && node.textContent !== nextText) {
    node.textContent = nextText;
  }
}

export function applyStarTelemetry(totalStars, publicRepoCount, lang = "en", daysOverride = null) {
  const navPill = document.getElementById("nav-star-count");
  const heroPill = document.getElementById("hero-star-pill");
  const metricStars = document.getElementById("metric-stars");
  const metricRepos = document.getElementById("metric-repos");
  const metricCountdown = document.getElementById("metric-countdown");
  const goalText = document.getElementById("goal-status-text");
  const progressBar = document.getElementById("star-progress-bar");

  const stars = Math.max(0, Number(totalStars) || 0);
  const reposCount = Math.max(0, Number(publicRepoCount) || 0);
  const days = daysUntilTarget(daysOverride);
  const pct = Math.min(100, (stars / TARGET_STARS) * 100);

  setTextIfChanged(navPill, `★ ${stars}`);
  setTextIfChanged(heroPill, `★ ${stars}`);
  setTextIfChanged(metricStars, `${stars.toLocaleString()} / 10,000 ★ (${pct.toFixed(2)}%)`);
  setTextIfChanged(metricRepos, `${reposCount}`);

  setTextIfChanged(
    metricCountdown,
    lang === "uk" ? `${days} дн. до 1 липня 2027` : `${days} days to July 1, 2027`,
  );

  if (progressBar) {
    const clamped = Math.min(TARGET_STARS, Math.max(0, stars));
    if (progressBar.value !== clamped) {
      progressBar.value = clamped;
    }
  }

  setTextIfChanged(
    goalText,
    lang === "uk"
      ? `Зібрано ${stars.toLocaleString()} / 10,000 ★ (${pct.toFixed(2)}%) на ${reposCount} публічних репозиторіях. Залишилось ${days} днів до 1 липня 2027.`
      : `Currently at ${stars.toLocaleString()} / 10,000 ★ (${pct.toFixed(2)}%) across ${reposCount} public repositories with ${days} days remaining until July 1, 2027.`,
  );
}

export async function fetchGitHubPulse(curatedRepos) {
  const baselineStars = curatedRepos.reduce((acc, r) => acc + (Number(r.stars) || 0), 0);
  const fallback = {
    repos: curatedRepos,
    totalStars: Math.max(baselineStars, 151),
    publicCount: Math.max(curatedRepos.length + 2, 161),
    daysRemaining: 180,
    changed: false,
  };

  try {
    const resp = await fetch(PULSE_URL, {
      headers: { Accept: "application/json" },
      credentials: "same-origin",
      cache: "default",
    });
    if (!resp.ok) {
      return fallback;
    }
    const raw = await resp.text();
    const data = safeJsonParse(raw);
    if (!data || typeof data !== "object" || !data.repos || typeof data.repos !== "object") {
      return fallback;
    }

    let changed = false;
    const merged = curatedRepos.map((entry) => {
      const snap = data.repos[entry.name];
      if (!snap || typeof snap !== "object") {
        return entry;
      }
      const nextStars = Number(snap.stars ?? entry.stars);
      const nextForks = Number(snap.forks ?? entry.forks);
      const nextPushed = typeof snap.pushedAt === "string" ? snap.pushedAt : entry.updatedAt;
      if (nextStars !== entry.stars || nextForks !== entry.forks || nextPushed !== entry.updatedAt) {
        changed = true;
        return {
          ...entry,
          stars: nextStars,
          forks: nextForks,
          updatedAt: nextPushed,
        };
      }
      return entry;
    });

    const totalStars = Number.isFinite(Number(data.totalStars))
      ? Number(data.totalStars)
      : fallback.totalStars;
    const publicCount = Number.isFinite(Number(data.publicCount))
      ? Number(data.publicCount)
      : fallback.publicCount;
    const daysRemaining = Number.isFinite(Number(data.daysRemaining))
      ? Number(data.daysRemaining)
      : 180;

    return {
      repos: merged,
      totalStars,
      publicCount,
      daysRemaining,
      changed: changed || totalStars !== 151 || publicCount !== 161,
    };
  } catch {
    return fallback;
  }
}
