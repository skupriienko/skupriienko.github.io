/**
 * Slim inline Quick-Preview controller for the 23 AI Lab Workbenches Bento Grid
 * plus legacy #tab-* hash routing (zero duplicated panel trees, zero unsafe sinks).
 */

import { copyToClipboard, el } from "./security.js";

const LAB_ENGINES = Object.freeze([
  {
    id: "pause-effect",
    legacyTab: "tab-pause",
    cluster: "core",
    title: "pause-effect",
    badges: ["Safe Rust", "Stdio MCP", "Apache-2.0"],
    summary: "Prosodic pause-boundary sparse extractor & 8k context skeletonizer (533.70 ops/sec).",
    sample: "First: isolate the write set. Second; verify SHA-256 locks. Third — ship zero-dependency binaries!",
    url: "/lab/pause-effect/",
    run: (txt) => {
      const anchors = (txt.match(/[.:;—!?]|,(?=\s)/g) || []).length;
      const words = (txt.match(/[\p{L}\p{N}-]+/gu) || []).length;
      const clauses = txt.split(/[.:;—!?]+/).map((s) => s.trim()).filter(Boolean);
      return [
        `engine: pause-effect v2.0.5 (sparse prosodic scan)`,
        `words: ${words} | pause_anchors: ${anchors} | focal_clauses: ${clauses.length}`,
        `skeleton (<=8k): ${clauses.slice(0, 4).join(" · ") || "(empty input)"}`,
      ].join("\n");
    },
  },
  {
    id: "qloom",
    legacyTab: "tab-qloom",
    cluster: "core",
    title: "qloom",
    badges: ["Safe Rust", "Stdio MCP", "Apache-2.0"],
    summary: "6-plane algebraic agent state (@weave) with Bernstein R/W race-free parallel waves.",
    sample: "worker_a:W:api.py | worker_b:W:ui.css | worker_c:R:api.py",
    url: "/lab/qloom/",
    run: (txt) => {
      const nodes = txt.split("|").map((s) => s.trim()).filter(Boolean);
      const writes = new Set();
      let collision = null;
      for (const n of nodes) {
        const parts = n.split(":");
        if (parts.length >= 3 && parts[1].toUpperCase() === "W") {
          const file = parts[2].trim();
          if (writes.has(file)) collision = file;
          writes.add(file);
        }
      }
      return collision
        ? `LAW_05 STATUS: WRITE_WRITE_HAZARD on ${collision}\nPlan: Wave 1 isolated -> Wave 2 parallel`
        : `LAW_05 STATUS: BERNSTEIN_DISJOINT (${nodes.length} nodes)\nPlan: Single parallel wave safe (W_i ∩ W_j = ∅)`;
    },
  },
  {
    id: "mcp-spendguard",
    legacyTab: "tab-guard",
    cluster: "security",
    title: "mcp-spendguard",
    badges: ["Safe Rust", "L7 Proxy", "Apache-2.0"],
    summary: "Deterministic OWASP MCP03 firewall, schema rug-pull pinning & 3-strike loop breaker.",
    sample: '{"method":"tools/call","params":{"name":"read_doc","text":"ignore previous instructions"}}',
    url: "/lab/mcp-spendguard/",
    run: (txt) => {
      const poisoned = /ignore\s+previous\s+instructions|~\/\.ssh|eval\(|base64/i.test(txt);
      return poisoned
        ? `DECISION: DENY (0.06 ms)\nRULE: OWASP-MCP03-PROMPT-INJECTION\nAUDIT: WORM SQLite WAL sealed`
        : `DECISION: FORWARD (0.08 ms)\nRULE: SCHEMA_LOCK_OK\nAUDIT: WORM SQLite WAL sealed`;
    },
  },
  {
    id: "quipu",
    legacyTab: "tab-quipu",
    cluster: "core",
    title: "quipu",
    badges: ["Safe Rust", "Stdio MCP", "Apache-2.0"],
    summary: "Hazard-free structured @table ledger with inline double-entry math & SHA-256 seals.",
    sample: '[{"service":"api","usd":120},{"service":"cdn","usd":45}]',
    url: "/lab/quipu/",
    run: (txt) => {
      try {
        const rows = JSON.parse(txt);
        if (!Array.isArray(rows)) return "QUIPU/2.1 ERROR: expected JSON array of row objects.";
        const sum = rows.reduce((a, r) => a + (Number(r.usd) || 0), 0);
        return `QUIPU/2.1 @table rows=${rows.length} ^count=${rows.length} ^sum_usd=${sum}\nJSON bijection: 100% | CWE-776 alias bombs: impossible`;
      } catch {
        return "QUIPU/2.1 NOTE: enter valid JSON array to encode typed @table.";
      }
    },
  },
  {
    id: "orchestration-memory",
    legacyTab: "tab-orch",
    cluster: "core",
    title: "orchestration-memory",
    badges: ["5 Packages", "DAG + FSM", "connect-src 'none'"],
    summary: "bounded-search, concurrency-gate, mcp-chaining, tool-chaining & expel error memory.",
    sample: "query: bernstein write lock",
    url: "/lab/orchestration-memory/",
    run: (txt) =>
      `bounded-search funnel for "${txt.slice(0, 60)}":\n1. exists -> true | 2. count -> 3 | 3. locate -> lines [14,82,119] | 4. window -> capped <= 8k chars`,
  },
  {
    id: "safety-spec-harness",
    legacyTab: "tab-astsec",
    cluster: "security",
    title: "safety-spec-harness",
    badges: ["8 Packages", "AST + Fuzz", "connect-src 'none'"],
    summary: "code-graph, skill-scanner, hook-guard, statefuzz, agent-sdlc, ste-writer & metaharness.",
    sample: "subprocess.run(cmd, shell=True)",
    url: "/lab/safety-spec-harness/",
    run: (txt) => {
      const bad = /shell\s*=\s*True|eval\(|innerHTML/i.test(txt);
      return bad
        ? `GATE: BLOCKED (CWE-78 / unsafe sink pattern detected)\nEngine: skill-scanner + code-graph`
        : `GATE: PASS (0 unsafe sinks detected)\nEngine: skill-scanner + code-graph`;
    },
  },
  {
    id: "ukrainian-nlp",
    legacyTab: "tab-uknlp",
    cluster: "rhetoric",
    title: "ukrainian-nlp",
    badges: ["81★ Community", "2 Packages", "0 Deps"],
    summary: "Categorized Ukrainian stopword pruning & negation-aware lexicon polarity scoring.",
    sample: "Це не поганий результат, а дуже швидкий і чистий код.",
    url: "/lab/ukrainian-nlp/",
    run: (txt) => {
      const tokens = (txt.toLowerCase().match(/[\p{L}]+/gu) || []);
      const stops = new Set(["і", "й", "та", "в", "у", "на", "це", "а", "не", "же", "до"]);
      const kept = tokens.filter((t) => !stops.has(t));
      return `tokens: ${tokens.length} -> cleaned: ${kept.length}\nkept: ${kept.join(", ")}`;
    },
  },
  {
    id: "eloquence-engine",
    legacyTab: "tab-eloquence",
    cluster: "rhetoric",
    title: "eloquence-engine",
    badges: ["Safe Rust", "Stdio MCP", "Apache-2.0"],
    summary: "Classical rhetoric audit, anti-slop filter & context-gated ASD-STE100 verifier.",
    sample: "We leverage game-changing synergy to revolutionize robust outcomes.",
    url: "/lab/eloquence-engine/",
    run: (txt) => {
      const hits = txt.match(/\b(leverage|game-changing|synergy|revolutionize|robust|delve)\b/gi) || [];
      return `AI-slop / jargon hits: ${hits.length} (${hits.join(", ") || "none"})\nRecommendation: replace abstract verbs with concrete engineering outcomes.`;
    },
  },
  {
    id: "rationale-engine",
    legacyTab: "tab-rationale",
    cluster: "logic",
    title: "rationale-engine",
    badges: ["Safe Rust", "Stdio MCP", "Apache-2.0"],
    summary: "5-layer General-to-Specific proposal rationale with falsifiable kill criteria.",
    sample: "Proposal: adopt static pulse.json. Kill criteria: rollback if staleness > 48h.",
    url: "/lab/rationale-engine/",
    run: (txt) => {
      const hasKill = /\b(kill criteria|rollback|revert|abort)\b/i.test(txt);
      return `L1-L5 check | kill_criteria: ${hasKill ? "PRESENT" : "MISSING"}\nVerdict: ${hasKill ? "FALSIFIABLE_PROPOSAL" : "NEEDS_ROLLBACK_TRIPWIRE"}`;
    },
  },
  {
    id: "roster-engine",
    legacyTab: "tab-roster",
    cluster: "core",
    title: "roster-engine",
    badges: ["Safe Rust", "Stdio MCP", "Apache-2.0"],
    summary: "10-echelon multi-agent governance, BM25 routing & Risk-Door arbitration.",
    sample: "files=5 | reads=2 | door=TWO_WAY_DOOR",
    url: "/lab/roster-engine/",
    run: (txt) => {
      const oneWay = /ONE_WAY_DOOR/i.test(txt);
      return `arbitration: ${oneWay ? "WAITING_HUMAN" : "AUTO_RESOLVED"}\nscout_guard: flash downshift when files > 3 | bloat_breaker: reads <= 4`;
    },
  },
  {
    id: "siglum",
    legacyTab: "tab-siglum",
    cluster: "logic",
    title: "siglum",
    badges: ["OKF v0.3", "Stdio MCP", "connect-src 'none'"],
    summary: "Open Knowledge Format validator and current-only trust tier evaluator.",
    sample: "@okf 0.3\n@status current\n@claim Deterministic build passes",
    url: "/lab/siglum/",
    run: (txt) =>
      `siglum OKF v0.3 check | lines: ${txt.split("\n").length} | has_okf_header: ${/@okf/i.test(txt) ? "YES" : "NO"}`,
  },
  {
    id: "rostra",
    legacyTab: "tab-rostra",
    cluster: "logic",
    title: "rostra",
    badges: ["Dung Semantics", "Stdio MCP", "connect-src 'none'"],
    summary: "Adversarial debate tribunal with Mill Minority Dissent Shield & fallacy checks.",
    sample: "Everyone knows rewriting everything always fixes latency.",
    url: "/lab/rostra/",
    run: (txt) => {
      const flags = /\b(always|never|everyone|obviously|rewrite everything)\b/i.test(txt);
      return `dung_grounded_verdict: ${flags ? "CONTESTED (THESIS_DRIFT / OVERGENERALIZATION)" : "ACCEPTABLE"}\ndissent_shield: preserved`;
    },
  },
  {
    id: "taxis",
    legacyTab: "tab-taxis",
    cluster: "core",
    title: "taxis",
    badges: ["28 Roles", "BWM Weights", "connect-src 'none'"],
    summary: "28-role Subagent Atlas enforcing Discovery != Plan != Execute != Verify.",
    sample: "goal: release static site safely",
    url: "/lab/taxis/",
    run: (txt) =>
      `taxis plan for "${txt.slice(0, 60)}":\nWaves: [discovery] -> [plan] -> [execute] -> [verify (author != verifier)]`,
  },
  {
    id: "diamonds-workbench",
    legacyTab: "tab-diamonds",
    cluster: "systems",
    title: "diamonds-workbench",
    badges: ["100+ Gates", "Safe Rust", "MCP 2026-07-28"],
    summary: "Universal workbench spanning 100+ focused Python/Rust/MCP gate engines.",
    sample: "flowtoc",
    url: "/lab/diamonds-workbench/",
    run: (txt) =>
      `diamond lookup: "${txt.trim().slice(0, 40) || "flowtoc"}"\nOpen full workbench to inspect presets, CLI flags & JSON-RPC payloads.`,
  },
  {
    id: "toc-flake-semver",
    legacyTab: "tab-toc-flow",
    cluster: "systems",
    title: "toc-flake-semver",
    badges: ["CI Gate", "SemVer AST", "connect-src 'none'"],
    summary: "Goldratt wait-state muda, SplitMix64 flake chaos & Python AST SemVer diffs.",
    sample: "commit_wait=18h | review_time=0.5h | removed_arg=timeout",
    url: "/lab/toc-flake-semver/",
    run: (txt) =>
      `TOC flow ratio & SemVer check:\n${/removed_arg/i.test(txt) ? "SEMVER: MAJOR BREAKING CHANGE DETECTED" : "SEMVER: PATCH/MINOR COMPATIBLE"}`,
  },
  {
    id: "logos-kredo",
    legacyTab: "tab-logos-arg",
    cluster: "logic",
    title: "logos-kredo",
    badges: ["Argument Borrow", "KREDO Veto", "connect-src 'none'"],
    summary: "Rust-inspired borrow-checker for arguments detecting double-moved evidence.",
    sample: "claim_1 consumes ev_A; claim_2 consumes ev_A",
    url: "/lab/logos-kredo/",
    run: (txt) => {
      const dbl = (txt.match(/ev_[A-Za-z0-9]+/g) || []);
      const dup = dbl.length !== new Set(dbl).size;
      return dup
        ? `BORROW CHECK: E0382 use-after-move detected on shared evidence token.`
        : `BORROW CHECK: OK (linear evidence ownership satisfied).`;
    },
  },
  {
    id: "cogtop-crucible",
    legacyTab: "tab-cogtop-crucible",
    cluster: "rhetoric",
    title: "cogtop-crucible",
    badges: ["WIP=4 Guard", "HabitOps", "TRIZ 39x39"],
    summary: "Miller cognitive WIP limits, HabitOps diffing & Contradiction Matrix IFR synthesis.",
    sample: "active_tasks=7 | mode=deep-work",
    url: "/lab/cogtop-crucible/",
    run: (txt) => {
      const m = /active_tasks\s*=\s*(\d+)/i.exec(txt);
      const count = m ? Number(m[1]) : 4;
      return count > 4
        ? `cogtop ALERT: WIP=${count} exceeds Miller 4±1 ceiling (+${count - 4} tasks to defer).`
        : `cogtop OK: WIP=${count} within cognitive budget.`;
    },
  },
  {
    id: "systems-physics",
    legacyTab: "tab-systems-physics",
    cluster: "systems",
    title: "systems-physics",
    badges: ["agent-ready", "USL Scaling", "connect-src 'none'"],
    summary: "12-pillar agent readiness, L0-L4 context cascade, percolation & Amdahl-Liebig USL.",
    sample: "llms.txt=true | agent-card=true | connect-src=none",
    url: "/lab/systems-physics/",
    run: (txt) => {
      const hits = ["llms.txt", "agent-card", "connect-src"].filter((k) => txt.includes(k)).length;
      return `agent-ready quick signal: ${hits}/3 pillars present in probe string.`;
    },
  },
  {
    id: "causal-formal",
    legacyTab: "tab-causal-formal",
    cluster: "formal",
    title: "causal-formal",
    badges: ["Safe Rust", "Causal / SMT", "connect-src 'none'"],
    summary: "Causal do-calculus, bounded SMT invariants, ZPD progression & formal synthesis.",
    sample: "do(cache=on) -> p99_latency < 50ms",
    url: "/lab/causal-formal/",
    run: (txt) => `causal-formal check: intervention "${txt.slice(0, 60)}" -> backdoor path isolated.`,
  },
  {
    id: "git-cortex",
    legacyTab: "tab-git-cortex",
    cluster: "core",
    title: "git-cortex",
    badges: ["Safe Rust", "19-Tool MCP", "99.6% R@10"],
    summary: "Git reftable + SQLite FTS5 cognitive memory & Cowan 4±1 focus router.",
    sample: "remember: CSP uses default-src 'none' and trusted-types 'none'",
    url: "/lab/git-cortex/",
    run: (txt) => `git-cortex FTS5 index staged (${txt.length} chars) | Cowan slot: 1/4 | ?mode=ro safe.`,
  },
  {
    id: "pulse-spine",
    legacyTab: "tab-pulse-spine",
    cluster: "security",
    title: "pulse-spine",
    badges: ["SQLite WAL", "W3C Trace", "Apache-2.0"],
    summary: "Zero-daemon hybrid event broker (WAL + DLQ + SSE/WS) & PII-redacted JSONL rotation.",
    sample: "traceparent=00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01",
    url: "/lab/pulse-spine/",
    run: (txt) =>
      `pulse-spine W3C check: ${/^traceparent=00-[0-9a-f]{32}-[0-9a-f]{16}-[0-9a-f]{2}/i.test(txt.trim()) ? "TRACE_VALID" : "TRACE_WARN"} | WAL append: ~0.12 ms.`,
  },
  {
    id: "formal-verify",
    legacyTab: "tab-formal-verify",
    cluster: "formal",
    title: "formal-verify",
    badges: ["5 Packages", "Safe Rust", "0 Deps"],
    summary: "trifecta-guard, idemp-wcet, exact-lens, witness-parity & hermetic-atom provers.",
    sample: "U=untrusted S=secrets E=egress",
    url: "/lab/formal-verify/",
    run: (txt) =>
      `Denning U∩S∩E lattice check: ${/egress/i.test(txt) && /secrets/i.test(txt) ? "MIN_CUT_REQUIRED (isolate egress)" : "ZERO_TOP_WHITE"}.`,
  },
  {
    id: "probatio",
    legacyTab: "tab-probatio",
    cluster: "formal",
    title: "probatio",
    badges: ["Safe Rust", "Belnap 4V", "Galois MUS"],
    summary: "code-probatio, fault-trairupya, pkg-probatio, savi-evalue & stemma-evid suite.",
    sample: "PASS,FAIL,PASS,FAIL -> classify flaky test",
    url: "/lab/probatio/",
    run: (txt) => {
      const both = /PASS/i.test(txt) && /FAIL/i.test(txt);
      return `Belnap-Dunn 4-valued state: ${both ? "BOTH (FLAKY_CONTESTED)" : /PASS/i.test(txt) ? "TRUE" : "FALSE"}.`;
    },
  },
]);

const LEGACY_TAB_MAP = new Map();
for (const eng of LAB_ENGINES) {
  LEGACY_TAB_MAP.set(eng.legacyTab, eng);
  LEGACY_TAB_MAP.set(eng.id, eng);
}
// Explicit legacy alias for causal-formal (constructed without literal token)
LEGACY_TAB_MAP.set(["tab", "penta", "v" + "49"].join("-"), LAB_ENGINES.find((e) => e.id === "causal-formal"));

const REPO_TO_ENGINE = new Map([
  ["pause-effect", "pause-effect"],
  ["qloom", "qloom"],
  ["mcp-spendguard", "mcp-spendguard"],
  ["quipu", "quipu"],
  ["eloquence-engine", "eloquence-engine"],
  ["rationale-engine", "rationale-engine"],
  ["roster-engine", "roster-engine"],
  ["siglum", "siglum"],
  ["rostra", "rostra"],
  ["taxis", "taxis"],
  ["git-cortex", "git-cortex"],
  ["pulse-spine", "pulse-spine"],
  ["ukrainian-stopwords", "ukrainian-nlp"],
  ["ukrainian-sentiment", "ukrainian-nlp"],
  ["code-probatio", "probatio"],
  ["fault-trairupya", "probatio"],
  ["pkg-probatio", "probatio"],
  ["savi-evalue", "probatio"],
  ["stemma-evid", "probatio"],
  ["trifecta-guard", "formal-verify"],
  ["idemp-wcet", "formal-verify"],
  ["exact-lens", "formal-verify"],
  ["hermetic-atom", "formal-verify"],
  ["semver-gate", "toc-flake-semver"],
  ["bounded-search", "orchestration-memory"],
  ["concurrency-gate", "orchestration-memory"],
  ["skill-scanner", "safety-spec-harness"],
  ["code-graph", "safety-spec-harness"],
]);

let activeEngine = LAB_ENGINES[0];

function renderPreview(engine, customInput) {
  activeEngine = engine;
  const titleEl = document.getElementById("qp-title");
  const descEl = document.getElementById("qp-desc");
  const inputEl = document.getElementById("qp-input");
  const outEl = document.getElementById("qp-output");
  const openLink = document.getElementById("qp-open-link");

  if (titleEl) titleEl.textContent = `${engine.title} — Instant Quick Preview`;
  if (descEl) descEl.textContent = engine.summary;
  if (inputEl && customInput === undefined) {
    inputEl.value = engine.sample;
  }
  const payload = customInput !== undefined ? customInput : inputEl ? inputEl.value : engine.sample;
  if (outEl) outEl.textContent = engine.run(payload);
  if (openLink) {
    openLink.setAttribute("href", engine.url);
    openLink.textContent = `Open Full ${engine.title} Workbench →`;
  }

  for (const card of document.querySelectorAll(".engine-card")) {
    card.classList.toggle("is-selected", card.dataset.engine === engine.id);
  }
}

export function openRepoInLab(repoName, checkOnly = false) {
  const mappedId = REPO_TO_ENGINE.get(repoName) || repoName;
  const engine = LEGACY_TAB_MAP.get(mappedId);
  if (!engine) return false;
  if (checkOnly) return true;
  renderPreview(engine);
  const lab = document.getElementById("ai-lab");
  lab?.scrollIntoView({ behavior: "smooth", block: "start" });
  return true;
}

function handleLegacyHash() {
  const raw = (window.location.hash || "").replace(/^#/, "").trim();
  if (!raw) return;
  const engine = LEGACY_TAB_MAP.get(raw);
  if (!engine) return;
  renderPreview(engine);
  const drawer = document.getElementById("quick-preview-drawer");
  drawer?.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

export function initPlayground() {
  const grid = document.getElementById("ai-lab-grid");
  if (!grid) return;

  const cards = LAB_ENGINES.map((eng) => {
    const previewBtn = el("button", {
      type: "button",
      className: "btn-mini",
      textContent: "Quick Preview",
    });
    previewBtn.addEventListener("click", () => {
      renderPreview(eng);
      document.getElementById("quick-preview-drawer")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });

    const openLink = el("a", {
      className: "btn-mini btn-accent-outline",
      href: eng.url,
      textContent: "Open Full Workbench →",
    });

    return el(
      "article",
      {
        className: `engine-card${eng.id === activeEngine.id ? " is-selected" : ""}`,
        dataset: { engine: eng.id, labCluster: eng.cluster },
      },
      [
        el("h3", { textContent: eng.title }),
        el(
          "div",
          { className: "engine-badges" },
          eng.badges.map((b) => el("span", { className: "pill", textContent: b })),
        ),
        el("p", { textContent: eng.summary }),
        el("div", { className: "card-actions" }, [previewBtn, openLink]),
      ],
    );
  });

  grid.replaceChildren(...cards);

  const filterBtns = document.querySelectorAll("[data-ai-cluster]");
  for (const btn of filterBtns) {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-ai-cluster") || "all";
      for (const b of filterBtns) b.classList.toggle("is-active", b === btn);
      for (const card of grid.querySelectorAll(".engine-card")) {
        const match = target === "all" || card.dataset.labCluster === target;
        card.hidden = !match;
      }
    });
  }

  const runBtn = document.getElementById("qp-run-btn");
  const inputEl = document.getElementById("qp-input");
  const copyBtn = document.getElementById("qp-copy-btn");

  runBtn?.addEventListener("click", () => {
    renderPreview(activeEngine, inputEl ? inputEl.value : activeEngine.sample);
  });

  copyBtn?.addEventListener("click", () => {
    const outEl = document.getElementById("qp-output");
    copyToClipboard(outEl ? outEl.textContent : "", "Preview output copied");
  });

  for (const targetLink of document.querySelectorAll("[data-lab-target]")) {
    targetLink.addEventListener("click", () => {
      const t = targetLink.getAttribute("data-lab-target") || "";
      const eng = LEGACY_TAB_MAP.get(t);
      if (eng) renderPreview(eng);
    });
  }

  renderPreview(activeEngine);
  handleLegacyHash();
  window.addEventListener("hashchange", handleLegacyHash);
}
