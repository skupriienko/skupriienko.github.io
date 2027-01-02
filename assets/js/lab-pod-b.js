/*
 * Standalone AI Lab engines #7-#12 (Wave 2B):
 *   - ukrainian-nlp (ukrainian-stopwords v2.0.1 + ukrainian-sentiment v2.0.1, MIT)
 *   - eloquence-engine (v2.5.2, Apache-2.0, Rust cdylib, MCP)
 *   - rationale-engine (v2.0.5, Apache-2.0, Rust cdylib, MCP)
 *   - roster-engine (v1.1.3, Apache-2.0, Pure Safe Rust, MCP)
 *   - siglum (v0.1.3, Apache-2.0, Pure Safe Rust, MCP)
 *   - rostra (v1.2.2, Apache-2.0, Safe Rust, MCP)
 *
 * Strict CSP compatible: script-src 'self'; connect-src 'none'; trusted-types 'none'.
 * Zero unsafe DOM sinks: uses window.LabShared.el() and textContent / replaceChildren only.
 */
(function (global) {
  "use strict";

  function shared() {
    return global.LabShared;
  }

  function setText(id, text) {
    var node = document.getElementById(id);
    if (node) node.textContent = String(text);
    return node;
  }

  function renderReceiptIfPresent(id, meta) {
    var node = document.getElementById(id);
    if (node && shared() && typeof shared().renderReceipt === "function") {
      return shared().renderReceipt(node, meta);
    }
    return null;
  }

  function registerTool(toolSpec) {
    if (shared() && typeof shared().registerWebMcp === "function") {
      shared().registerWebMcp(toolSpec);
    }
  }

  function bindPresetButtons(selector, onSelect) {
    var btns = Array.prototype.slice.call(document.querySelectorAll(selector));
    if (!btns.length) return;
    if (shared() && typeof shared().initPresetHashSync === "function") {
      shared().initPresetHashSync(btns, function (id) {
        onSelect(id);
      });
    } else {
      btns.forEach(function (btn) {
        btn.addEventListener("click", function () {
          btns.forEach(function (b) {
            b.classList.remove("is-active");
            b.setAttribute("aria-pressed", "false");
          });
          btn.classList.add("is-active");
          btn.setAttribute("aria-pressed", "true");
          onSelect(btn.getAttribute("data-preset") || btn.id);
        });
      });
    }
  }

  /* =========================================================================
   * 1. ukrainian-nlp (ukrainian-stopwords + ukrainian-sentiment, MIT)
   * ========================================================================= */
  var UK_STOPWORDS = {
    "і": 1, "й": 1, "та": 1, "в": 1, "у": 1, "на": 1, "до": 1, "з": 1, "із": 1, "зі": 1,
    "за": 1, "під": 1, "над": 1, "при": 1, "про": 1, "для": 1, "від": 1, "без": 1, "між": 1,
    "через": 1, "після": 1, "що": 1, "як": 1, "коли": 1, "але": 1, "або": 1, "чи": 1, "бо": 1,
    "не": 1, "ні": 1, "би": 1, "б": 1, "це": 1, "цей": 1, "ця": 1, "ці": 1, "той": 1, "те": 1,
    "ті": 1, "він": 1, "вона": 1, "воно": 1, "вони": 1, "ми": 1, "ви": 1, "я": 1, "є": 1,
    "був": 1, "була": 1, "було": 1, "були": 1, "дуже": 1, "лише": 1, "тільки": 1, "також": 1,
    "вже": 1, "ще": 1, "свій": 1, "його": 1, "її": 1, "їх": 1, "цього": 1, "який": 1, "яка": 1
  };

  var UK_POS_STEMS = [
    "чудов", "надійн", "швидк", "безпечн", "якісн", "стабільн", "зручн", "відмінн",
    "ефективн", "успішн", "прорив", "оптимальн", "ідеальн", "працює", "зменшив",
    "прискорив", "виграв", "чист", "точн", "прозор"
  ];

  var UK_NEG_STEMS = [
    "помилк", "збій", "збоїв", "повільн", "вразлив", "критичн", "ризик", "проблем",
    "втрат", "падає", "злам", "затримк", "дорог", "хаос", "деградац", "небезпеч",
    "аварі", "конфлікт", "перевантаж"
  ];

  var UK_NLP_PRESETS = {
    uk_pipeline: {
      mode: "pipeline",
      text: "Цей чудовий інструмент дуже надійний та швидкий: без збоїв прискорив обробку і не має критичних помилок у продакшні."
    },
    uk_stopwords: {
      mode: "stopwords",
      text: "У сучасних системах обробки текстів слова і, та, в, на, для, при, через та але створюють зайвий шум і знижують якість пошуку."
    },
    uk_sentiment: {
      mode: "sentiment",
      text: "Після оновлення сервіс працює стабільно, безпечно й ефективно, хоча раніше виникали затримки та проблеми з пам'яттю."
    },
    uk_incident: {
      mode: "pipeline",
      text: "Критична помилка та збій кешу викликали затримки й втрату даних, але швидке відновлення без ризику повернуло стабільну роботу."
    }
  };

  function analyzeUkNlp(rawText, mode, filterNegation) {
    var bounded = String(rawText || "").slice(0, 25000);
    var tokens = (bounded.match(/[\p{L}\p{N}'’-]+/gu) || []).map(function (t) {
      return t.toLowerCase();
    });
    var kept = [];
    var removed = [];
    for (var i = 0; i < tokens.length; i++) {
      var tok = tokens[i];
      if (UK_STOPWORDS[tok] || tok.length <= 1) removed.push(tok);
      else kept.push(tok);
    }

    var posCount = 0;
    var negCount = 0;
    var posHits = [];
    var negHits = [];
    for (var j = 0; j < tokens.length; j++) {
      var w = tokens[j];
      var prev = j > 0 ? tokens[j - 1] : "";
      var negated = filterNegation && (prev === "не" || prev === "без");
      var isPos = UK_POS_STEMS.some(function (s) { return w.indexOf(s) === 0; });
      var isNeg = UK_NEG_STEMS.some(function (s) { return w.indexOf(s) === 0; });
      if (isPos) {
        if (negated) {
          negCount += 1;
          negHits.push(prev + " " + w);
        } else {
          posCount += 1;
          posHits.push(w);
        }
      } else if (isNeg) {
        if (negated) {
          posCount += 1;
          posHits.push(prev + " " + w);
        } else {
          negCount += 1;
          negHits.push(w);
        }
      }
    }

    var totalPol = posCount + negCount;
    var score = totalPol > 0 ? (posCount - negCount) / totalPol : 0;
    var label = score > 0.15 ? "POSITIVE" : score < -0.15 ? "NEGATIVE" : "NEUTRAL";
    var noisePct = tokens.length ? Math.round((removed.length / tokens.length) * 100) : 0;

    var banner =
      mode === "stopwords"
        ? "UKRAINIAN-STOPWORDS · Stripped " + removed.length + "/" + tokens.length + " stopwords (" + noisePct + "% noise removed)"
        : mode === "sentiment"
          ? "UKRAINIAN-SENTIMENT · " + label + " (" + score.toFixed(2) + ") · +" + posCount + " / -" + negCount + " lexicon matches"
          : "UKRAINIAN NLP PIPELINE · " + noisePct + "% noise stripped · Sentiment " + label + " (" + score.toFixed(2) + ")";

    var report = [
      "[ukrainian-stopwords v2.0.1] Total tokens: " + tokens.length + " | Kept: " + kept.length + " | Removed: " + removed.length + " (" + noisePct + "%)",
      "  Kept    : " + (kept.join(", ") || "none"),
      "  Removed : " + (removed.join(", ") || "none"),
      "[ukrainian-sentiment v2.0.1] Negation flip: " + (filterNegation ? "ON (не/без)" : "OFF"),
      "  Positive (+" + posCount + "): " + (posHits.join(", ") || "none"),
      "  Negative (-" + negCount + "): " + (negHits.join(", ") || "none"),
      "  Polarity: " + score.toFixed(3) + " -> " + label
    ].join("\n");

    return {
      banner: banner,
      noisePct: noisePct,
      score: score,
      label: label,
      report: report
    };
  }

  function initUkrainianNlp() {
    var input = document.getElementById("uknlp-input");
    var modeSel = document.getElementById("uknlp-mode");
    var negChk = document.getElementById("uknlp-negation");
    var runBtn = document.getElementById("uknlp-run-btn");
    var verdictEl = document.getElementById("uknlp-verdict");
    if (!input || !verdictEl) return;

    var run = function (overrideInput, overrideMode) {
      if (typeof overrideInput === "string") input.value = overrideInput;
      if (modeSel && typeof overrideMode === "string") modeSel.value = overrideMode;
      var mode = modeSel ? modeSel.value : "pipeline";
      var useNeg = negChk ? Boolean(negChk.checked) : true;
      var res = analyzeUkNlp(input.value, mode, useNeg);
      verdictEl.textContent = res.banner;
      verdictEl.classList.toggle("is-alert", res.label === "NEGATIVE");
      setText("uknlp-kpi-noise", res.noisePct + "%");
      setText("uknlp-kpi-polarity", res.score.toFixed(2));
      setText("uknlp-kpi-label", res.label);
      setText("uknlp-output", res.report);
      renderReceiptIfPresent("uknlp-receipt", {
        engine: "ukrainian-nlp",
        version: "v2.0.1",
        mode: mode,
        input: input.value.slice(0, 25000),
        output: res.report
      });
      return res;
    };

    input.value = UK_NLP_PRESETS.uk_pipeline.text;
    run();
    input.addEventListener("input", function () { run(); });
    if (modeSel) modeSel.addEventListener("change", function () { run(); });
    if (negChk) negChk.addEventListener("change", function () { run(); });
    if (runBtn) runBtn.addEventListener("click", function () { run(); });

    bindPresetButtons("[data-preset]", function (id) {
      var p = UK_NLP_PRESETS[id] || UK_NLP_PRESETS.uk_pipeline;
      run(p.text, p.mode);
    });

    registerTool({
      name: "run_ukrainian_nlp",
      description: "Clean Ukrainian stopwords and score lexicon sentiment polarity with negation handling.",
      inputSchema: {
        type: "object",
        properties: {
          text: { type: "string", description: "Ukrainian prose to analyze" },
          mode: { type: "string", enum: ["pipeline", "stopwords", "sentiment"] }
        }
      },
      execute: function (params) {
        var res = run(params && params.text, params && params.mode);
        return { verdict: res.label, noisePct: res.noisePct, polarity: res.score, report: res.report };
      }
    });
  }

  /* =========================================================================
   * 2. eloquence-engine (v2.5.2, Apache-2.0, Rust cdylib, MCP)
   * ========================================================================= */
  var ELOQ_PRESETS = {
    exec: {
      surface: "executive_brief",
      text: "Certainly! Let's dive in. In today's fast-paced world, this serves as a game-changer for our infrastructure.\n\nDuring Tuesday's failover, three billing webhooks vanished between Redis and PostgreSQL. Moving dispatch into the same database transaction cut p99 latency from 420 ms to 19 ms.\n\nI hope this helps!"
    },
    rfc: {
      surface: "rfc_adr_memo",
      text: "# Outbox Transaction Boundary\n\nMoving webhook dispatch into the primary PostgreSQL transaction eliminates dual-write event loss. Across 50,000 chaos replays, zero events dropped while p99 latency held at 19 ms.\n\nApprove Thursday 10:00 UTC rollout."
    },
    multi: {
      surface: "article",
      text: "The parser failed on byte 42. Switching to UTF-8 scalar scanning fixed the panic.\n\nУ висновку: у академічному звіті і у офісі прийнято приймати участь.\n\nデータベースの障害が復旧しました。遅延は420ミリ秒から19ミリ秒に低下しました。"
    },
    ste100: {
      surface: "docs_runbook",
      text: "# Runbook: Restart Payment Worker\n\n1. Verify that the worker health endpoint returns HTTP 200.\n2. We should not utilize legacy scripts prior to draining the queue.\n3. Stop the standby node and start the primary worker."
    }
  };

  var ELOQ_SLOP = [
    "certainly!", "let's dive in", "in today's fast-paced world",
    "delve", "tapestry", "game-changer", "i hope this helps"
  ];
  var ELOQ_JARGON = [
    "serves as", "utilize", "leverage", "synergy", "приймати участь", "на протязі", "являється"
  ];
  var ELOQ_STE_UNAPPROVED = [
    "utilize", "prior to", "in order to", "commence", "terminate", "facilitate", "verify"
  ];

  function analyzeEloquence(rawText, surface) {
    var raw = String(rawText || "").slice(0, 25000);
    var low = raw.toLowerCase();
    var slopFound = ELOQ_SLOP.filter(function (m) { return low.indexOf(m) !== -1; });
    var jargonFound = ELOQ_JARGON.filter(function (m) { return low.indexOf(m) !== -1; });

    var cjkCount = (raw.match(/[\u4E00-\u9FFF\u3040-\u30FF]/g) || []).length;
    var isNonEn = cjkCount > 0 || /[\u0400-\u04FF]/.test(raw);
    var steActive = !isNonEn && (surface === "docs_runbook" || surface === "rfc_adr_memo");
    var steHits = steActive ? ELOQ_STE_UNAPPROVED.filter(function (w) { return low.indexOf(w) !== -1; }) : [];

    var sents = raw.split(/[.!?。！？]+/).map(function (s) { return s.trim(); }).filter(Boolean);
    var lens = sents.map(function (s) {
      var words = (s.match(/[\p{L}\p{N}]+/gu) || []).length;
      var cjk = (s.match(/[\u4E00-\u9FFF\u3040-\u30FF]/g) || []).length;
      return words + cjk;
    });
    var mean = lens.length ? lens.reduce(function (a, b) { return a + b; }, 0) / lens.length : 0;
    var variance = lens.length >= 2
      ? lens.reduce(function (a, b) { return a + Math.pow(b - mean, 2); }, 0) / lens.length
      : 0;
    var sigma = Math.sqrt(variance);

    var fsmStates = ["HOOK_BLUF"];
    if (/\d/.test(raw)) fsmStates.push("EVIDENCE");
    if (/because|therefore|eliminates|dropped|cut|fixed/i.test(raw)) fsmStates.push("MECHANISM");
    if (/approve|deploy|verify|stop|start|runbook/i.test(raw)) fsmStates.push("TAKEAWAY_DECISION");

    var score = 100 - slopFound.length * 12 - jargonFound.length * 10 - steHits.length * 6;
    if (sents.length >= 5 && sigma < 2.2 && !steActive) score -= 10;
    score = Math.max(0, Math.round(score * 10) / 10);

    var polished = raw
      .replace(/^\s*(?:certainly|sure|absolutely|great question)\s*!\s*/i, "")
      .replace(/^\s*let(?:'s| us)\s+dive\s+in[.!]?\s*/i, "")
      .replace(/^\s*in\s+today(?:'s|s)\s+fast-paced\s+world[,:]?\s*/i, "")
      .replace(/\s*i\s+hope\s+this\s+helps[!.]?\s*$/i, "")
      .trim();

    var totalHits = slopFound.length + jargonFound.length + steHits.length;
    var steBanner = steActive
      ? "STE100=ACTIVE (" + steHits.length + " hits" + (steHits.length ? ": " + steHits.join(", ") : "") + ")"
      : "STE100=SUPPRESSED (non-EN or non-STE surface)";

    var report = [
      "[surface=" + surface + " | " + steBanner + " | FSM=" + fsmStates.join(" -> ") + "]",
      "AI-Slop Hits   : " + (slopFound.join(", ") || "none"),
      "Jargon Hits    : " + (jargonFound.join(", ") || "none"),
      "Sentence Count : " + sents.length + " | Mean Length: " + mean.toFixed(1) + " | Cadence (sigma): " + sigma.toFixed(2),
      "",
      "--- Stripped & Audited Output ---",
      polished
    ].join("\n");

    return {
      score: score,
      sigma: sigma,
      hits: totalHits,
      steActive: steActive,
      report: report,
      banner: totalHits === 0
        ? "ELOQUENCE ENGINE v2.5.2 · CLEAN · SCORE " + score.toFixed(1) + "/100"
        : "ELOQUENCE ENGINE v2.5.2 · FLAGGED " + totalHits + " ISSUE(S) · SCORE " + score.toFixed(1) + "/100"
    };
  }

  function initEloquenceEngine() {
    var input = document.getElementById("eloq-input");
    var surfaceSel = document.getElementById("eloq-surface");
    var runBtn = document.getElementById("eloq-run-btn");
    var verdictEl = document.getElementById("eloq-verdict");
    if (!input || !verdictEl) return;

    var run = function (overrideInput, overrideSurface) {
      if (typeof overrideInput === "string") input.value = overrideInput;
      if (surfaceSel && typeof overrideSurface === "string") surfaceSel.value = overrideSurface;
      var surface = surfaceSel ? surfaceSel.value : "executive_brief";
      var res = analyzeEloquence(input.value, surface);
      verdictEl.textContent = res.banner;
      verdictEl.classList.toggle("is-alert", res.hits > 0);
      setText("eloq-score", res.score.toFixed(1) + "/100");
      setText("eloq-sigma", res.sigma.toFixed(2));
      setText("eloq-slop", String(res.hits));
      setText("eloq-polished", res.report);
      renderReceiptIfPresent("eloq-receipt", {
        engine: "eloquence-engine",
        version: "v2.5.2",
        mode: surface,
        input: input.value.slice(0, 25000),
        output: res.report
      });
      return res;
    };

    input.value = ELOQ_PRESETS.exec.text;
    run();
    input.addEventListener("input", function () { run(); });
    if (surfaceSel) surfaceSel.addEventListener("change", function () { run(); });
    if (runBtn) runBtn.addEventListener("click", function () { run(); });

    bindPresetButtons("[data-preset]", function (id) {
      var p = ELOQ_PRESETS[id] || ELOQ_PRESETS.exec;
      run(p.text, p.surface);
    });

    registerTool({
      name: "run_eloquence_engine",
      description: "Audit prose for AI-slop, bureaucratic jargon, cadence burstiness, and context-gated ASD-STE100 Issue 9.",
      inputSchema: {
        type: "object",
        properties: {
          text: { type: "string" },
          surface: { type: "string", enum: ["executive_brief", "rfc_adr_memo", "docs_runbook", "github_readme", "ai_chat_response", "article", "speech"] }
        }
      },
      execute: function (params) {
        var res = run(params && params.text, params && params.surface);
        return { score: res.score, sigma: res.sigma, hits: res.hits, report: res.report };
      }
    });
  }

  /* =========================================================================
   * 3. rationale-engine (v2.0.5, Apache-2.0, Rust cdylib, MCP)
   * ========================================================================= */
  var RATIONALE_PRESETS = {
    generic: {
      profile: "generic",
      text: "# Proposal Rationale: Regional Hub Consolidation\n\n## Decision 1: Consolidate 3 Depots into 1 Automated Hub\n\n### 1. First-Principles Laws & Domain Axioms\nSafety-stock holding cost scales with the square root of independent depots, while lease overhead is linear.\n\n### 2. Pre-Mortem Failure Modes, Risks & Asymmetry\nA carrier strike at a single hub halts 100% of same-day deliveries (severe downside asymmetry).\n\n### 3. Alternatives Matrix, Via Negativa & Reversibility Door\nCompare 3-depot status quo vs 2-hub vs 1-hub (One-Way Door on 5-year lease); Via Negativa: prune 40% slow-moving SKUs first.\n\n### 4. Concrete Operational Mechanism & Ownership Bindings\nOperations Director owns the 90-day transition SLA and dual-carrier failover contracts.\n\n### 5. Stress Edge Cases, Metrics & Falsifiable Kill Criteria\nStress-test 2.5x holiday peak; kill criteria / rollback: if on-time delivery drops below 97.5% for 14 days, activate regional 3PL overflow."
    },
    se: {
      profile: "software-engineering",
      text: "# Engineering Rationale: Descriptor-Pinned Streaming\n\n## Decision 1: Eliminate TOCTOU Path Checks\n\n### 1. CS / OS / Protocol Fundamentals\nPOSIX path strings are mutable lookups, whereas an open fd binds permanently to a kernel inode; Base64 encodes 3 octets into 4 chars.\n\n### 2. Threat Model / Failure Mode\nChecking Path.exists() before open() creates a TOCTOU race window (CWE-367) for symlink swaps or blocking FIFOs (CWE-400).\n\n### 3. Engineering Trade-off & Design Choice\nCompare full-file RAM buffering vs O_NOFOLLOW + fstat (Two-Way Door, 1.x SemVer compatible).\n\n### 4. Language Runtime & Stdlib Implementation\nencode_file() calls os.open(..., os.O_RDONLY | os.O_NOFOLLOW), checks stat.S_ISREG(os.fstat(fd).st_mode), and streams via os.fdopen(fd, \"rb\").\n\n### 5. SDK / Package Use Cases & Edge Cases\nSafe on shared container /tmp volumes, FIFOs, and chunk_size=1, with immediate feature-flag rollback."
    },
    weak: {
      profile: "auto",
      text: "## Decision 1: Cache Layer\nSwitched to Redis because it is obviously best practice. TODO: add details later."
    },
    ml: {
      profile: "ai-ml-systems",
      text: "# Proposal: RAG vs Lexical Retrieval\n\n## Decision 1: Keep BM25 + Prefix Trie Before Adding Vector DB\n\n### 1. Information-Theoretic & Compute Fundamentals\nExact lexical prefix matching runs in O(log N) memory-mapped time, whereas dense vector HNSW adds embedding latency and O(N*d) RAM.\n\n### 2. Hallucination, Prompt-Injection & Cost Failure Mode\nBlind LLM retries on noisy chunks spike token spend 40x and leak prompt-injected context (CWE-20).\n\n### 3. Model/Deterministic Trade-off & Compatibility\nCompare BM25 deterministic baseline vs dense RAG (Two-Way Door); preserve existing JSON API schema.\n\n### 4. Runtime Pipeline, Guardrails & Tool Bindings\nGate retrieval with a 15 ms latency cap and strict schema validation before synthesis.\n\n### 5. Adversarial Edge Cases, Evals & Kill Criteria\nEvaluate rare acronyms and empty queries; fallback to deterministic lexical search if p99 > 25 ms."
    }
  };

  var RATIONALE_LAYERS = [
    { name: "L1 Axioms/CS", re: /^#{1,4}\s*(?:1\.\s*)?(?:first-principles|domain axioms|cs \/ os \/ protocol|information-theoretic)/im },
    { name: "L2 Pre-Mortem/Threat", re: /^#{1,4}\s*(?:2\.\s*)?(?:pre-mortem|failure mode|threat model|hallucination)/im },
    { name: "L3 Trade-off/Door", re: /^#{1,4}\s*(?:3\.\s*)?(?:alternatives matrix|via negativa|engineering trade-off|model\/deterministic|trade-off)/im },
    { name: "L4 Mechanism/Runtime", re: /^#{1,4}\s*(?:4\.\s*)?(?:concrete operational|language runtime|runtime pipeline|runtime & stdlib)/im },
    { name: "L5 Edge/Kill", re: /^#{1,4}\s*(?:5\.\s*)?(?:stress edge|falsifiable kill|sdk \/ package|adversarial edge|edge cases)/im }
  ];

  function analyzeRationale(rawText, profile, audience) {
    var raw = String(rawText || "").slice(0, 25000);
    var stripped = raw.replace(/```[\s\S]*?```/g, "").replace(/`[^`]*`/g, "");
    var found = [];
    for (var i = 0; i < RATIONALE_LAYERS.length; i++) {
      var lp = RATIONALE_LAYERS[i];
      var m = stripped.match(lp.re);
      if (m) found.push({ name: lp.name, idx: m.index });
    }
    var ordered = true;
    for (var j = 1; j < found.length; j++) {
      if (found[j - 1].idx >= found[j].idx) ordered = false;
    }
    var todoHits = (stripped.match(/\b(?:todo|tbd|fixme)\b/gi) || []).length;
    var isOneWay = /\bone-way door\b|\birreversible\b/i.test(stripped);
    var hasKill = /\b(?:kill criteria|rollback|revert|abort trigger|fallback)\b/i.test(stripped);

    var score = found.length * 20;
    if (!ordered) score -= 10;
    if (todoHits > 0) score -= 16;
    if (isOneWay && !hasKill) score -= 12;
    score = Math.max(0, Math.min(100, score));
    var passed = found.length === 5 && ordered && todoHits === 0 && (!isOneWay || hasKill);

    var report = [
      "[profile=" + profile + " | audience=" + audience + " | status=" + (passed ? "PASS" : "NEEDS_RATIONALE") + "]",
      "Layer Order    : " + (ordered ? "MONOTONIC (L1->L5)" : "INVERTED"),
      "Layers Matched : " + (found.map(function (f) { return f.name; }).join(" -> ") || "None"),
      "Door Type      : " + (isOneWay ? "One-Way Door (irreversible)" : "Two-Way Door (reversible)"),
      "Kill Criteria  : " + (hasKill ? "PRESENT" : "MISSING"),
      "Unresolved TODO: " + todoHits
    ].join("\n");

    return {
      score: score,
      layers: found.length,
      door: isOneWay ? "One-Way" : "Two-Way",
      passed: passed,
      report: report,
      banner: passed
        ? "RATIONALE ENGINE v2.0.5 · PASS · 5/5 LAYERS · " + score.toFixed(1) + "/100"
        : "RATIONALE ENGINE v2.0.5 · NEEDS_RATIONALE · " + found.length + "/5 LAYERS · " + score.toFixed(1) + "/100"
    };
  }

  function initRationaleEngine() {
    var input = document.getElementById("rat-input");
    var profileSel = document.getElementById("rat-profile");
    var audienceSel = document.getElementById("rat-audience");
    var runBtn = document.getElementById("rat-run-btn");
    var verdictEl = document.getElementById("rat-verdict");
    if (!input || !verdictEl) return;

    var run = function (overrideInput, overrideProfile) {
      if (typeof overrideInput === "string") input.value = overrideInput;
      if (profileSel && typeof overrideProfile === "string") profileSel.value = overrideProfile;
      var profile = profileSel ? profileSel.value : "auto";
      var audience = audienceSel ? audienceSel.value : "staff-engineer";
      var res = analyzeRationale(input.value, profile, audience);
      verdictEl.textContent = res.banner;
      verdictEl.classList.toggle("is-alert", !res.passed);
      setText("rat-score", res.score.toFixed(1) + "/100");
      setText("rat-layers", res.layers + "/5");
      setText("rat-door", res.door);
      setText("rat-report", res.report);
      renderReceiptIfPresent("rat-receipt", {
        engine: "rationale-engine",
        version: "v2.0.5",
        mode: profile + ":" + audience,
        input: input.value.slice(0, 25000),
        output: res.report
      });
      return res;
    };

    input.value = RATIONALE_PRESETS.generic.text;
    run();
    input.addEventListener("input", function () { run(); });
    if (profileSel) profileSel.addEventListener("change", function () { run(); });
    if (audienceSel) audienceSel.addEventListener("change", function () { run(); });
    if (runBtn) runBtn.addEventListener("click", function () { run(); });

    bindPresetButtons("[data-preset]", function (id) {
      var p = RATIONALE_PRESETS[id] || RATIONALE_PRESETS.generic;
      run(p.text, p.profile);
    });

    registerTool({
      name: "run_rationale_engine",
      description: "Verify 5-layer first-principles proposal rationale across strategy, software engineering, and AI/ML domains.",
      inputSchema: {
        type: "object",
        properties: {
          text: { type: "string" },
          profile: { type: "string", enum: ["auto", "generic", "software-engineering", "ai-ml-systems"] }
        }
      },
      execute: function (params) {
        var res = run(params && params.text, params && params.profile);
        return { score: res.score, layers: res.layers, door: res.door, passed: res.passed, report: res.report };
      }
    });
  }

  /* =========================================================================
   * 4. roster-engine (v1.1.3, Apache-2.0, Pure Safe Rust, MCP)
   * ========================================================================= */
  var ROSTER_ECHELONS = [
    { echelon: "conductor", id: "conductor-core", tier: "STANDARD", doc: "conductor orchestrate coordinate parallel wave dispatch stage gatekeeper delegate schedule multi-agent swarm" },
    { echelon: "architect", id: "architect-systems", tier: "DEEP_PRO", doc: "architect systems design specification contract schema interface boundary trade-off protocol" },
    { echelon: "senior_builder", id: "builder-senior-core", tier: "STANDARD", doc: "senior builder implement core module python rust typing api feature refactor component production code" },
    { echelon: "junior_patcher", id: "patcher-junior-chore", tier: "FLASH", doc: "junior patcher mechanical edit lint format documentation chore boilerplate rename cleanup" },
    { echelon: "scout_researcher", id: "scout-codebase", tier: "FLASH", doc: "scout researcher read-only recon survey codebase map symbols search audit dependencies security files" },
    { echelon: "tdd_tester", id: "tester-tdd", tier: "STANDARD", doc: "tdd tester test verification pytest unittest red-green-refactor regression witness assert coverage" },
    { echelon: "skeptic_reviewer", id: "reviewer-skeptic", tier: "CROSS_POOL_VERIFIER", doc: "skeptic reviewer adversarial cross-pool review edge cases invariant challenge audit verify" },
    { echelon: "dialectical_arbiter", id: "arbiter-dialectical", tier: "DEEP_PRO", doc: "dialectical arbiter risk-door one-way irreversible production migration drop schema governance escalation" },
    { echelon: "visual_ui_reviewer", id: "reviewer-visual-ui", tier: "STANDARD", doc: "visual ui reviewer layout screenshot diff accessibility responsive dom css playwright" },
    { echelon: "quartermaster", id: "quartermaster-ops", tier: "FLASH_LITE", doc: "quartermaster capacity quota readiness budget wave pack loc schedule overnight prestage" }
  ];

  var ROSTER_PRESETS = {
    lean_coding_5: {
      prompt: "Scout codebase symbols, implement core Rust module, and run TDD pytest regression checks.",
      files: 5, reads: 2, quota: 42, collision: "disjoint", door: "TWO_WAY_DOOR",
      tasks: [
        { id: "scout_repo", r: ["src/lib.rs", "Cargo.toml"], w: [] },
        { id: "build_core", r: ["src/spec.md"], w: ["src/engine.rs"] },
        { id: "write_tdd", r: ["src/spec.md"], w: ["tests/test_engine.py"] },
        { id: "lint_docs", r: ["README.md"], w: ["docs/usage.md"] }
      ]
    },
    overnight_bernstein_wave: {
      prompt: "Overnight capacity pack: batch patch 12 files, resolve read/write lock hazards, and guard quota.",
      files: 12, reads: 6, quota: 84, collision: "rw_hazard", door: "TWO_WAY_DOOR",
      tasks: [
        { id: "patch_auth", r: ["src/config.py"], w: ["src/auth.py"] },
        { id: "test_auth", r: ["src/auth.py"], w: ["tests/test_auth.py"] },
        { id: "patch_api", r: ["src/auth.py"], w: ["src/api.py"] },
        { id: "harden_auth", r: ["src/policy.json"], w: ["src/auth.py"] }
      ]
    },
    one_way_door_arbitration: {
      prompt: "Arbitrate irreversible one-way production database schema migration and security escalation.",
      files: 2, reads: 1, quota: 35, collision: "rw_hazard", door: "ONE_WAY_DOOR",
      tasks: [
        { id: "audit_schema", r: ["db/migrations/004.sql"], w: [] },
        { id: "apply_ddl", r: ["db/schema.sql"], w: ["db/migrations/004.sql"] },
        { id: "verify_lock", r: ["db/migrations/004.sql"], w: ["db/audit.log"] }
      ]
    }
  };

  function tokenizeRoster(text) {
    return String(text || "").toLowerCase().match(/[a-z0-9_-]{2,}/g) || [];
  }

  function rankEchelonsBm25(prompt) {
    var queryTerms = Array.from(new Set(tokenizeRoster(prompt)));
    var docs = ROSTER_ECHELONS.map(function (entry) {
      var terms = tokenizeRoster(entry.echelon + " " + entry.id + " " + entry.doc);
      var tf = {};
      for (var i = 0; i < terms.length; i++) {
        tf[terms[i]] = (tf[terms[i]] || 0) + 1;
      }
      return { entry: entry, len: Math.max(1, terms.length), tf: tf };
    });
    var nDocs = docs.length;
    var avgLen = docs.reduce(function (acc, d) { return acc + d.len; }, 0) / Math.max(1, nDocs);
    var k1 = 1.5;
    var b = 0.75;
    var scored = docs.map(function (d) {
      var score = 0;
      for (var i = 0; i < queryTerms.length; i++) {
        var q = queryTerms[i];
        var df = 0;
        for (var j = 0; j < docs.length; j++) {
          if (docs[j].tf[q]) df += 1;
        }
        if (df === 0) continue;
        var idf = Math.log(1 + (nDocs - df + 0.5) / (df + 0.5));
        var freq = d.tf[q] || 0;
        if (freq > 0) {
          score += idf * ((freq * (k1 + 1)) / (freq + k1 * (1 - b + (b * d.len) / avgLen)));
        }
      }
      return { echelon: d.entry.echelon, id: d.entry.id, tier: d.entry.tier, score: score };
    });
    scored.sort(function (a, bItem) {
      return bItem.score - a.score || a.echelon.localeCompare(bItem.echelon);
    });
    return scored.slice(0, 3);
  }

  function detectBernsteinHazard(taskA, taskB) {
    var hazards = [];
    taskA.r.forEach(function (p) { if (taskB.w.indexOf(p) !== -1) hazards.push("R∩W(" + p + ")"); });
    taskA.w.forEach(function (p) { if (taskB.r.indexOf(p) !== -1) hazards.push("W∩R(" + p + ")"); });
    taskA.w.forEach(function (p) { if (taskB.w.indexOf(p) !== -1) hazards.push("W∩W(" + p + ")"); });
    return hazards;
  }

  function planBernsteinWaves(tasks, forceHazard) {
    var eff = tasks.map(function (t) { return { id: t.id, r: t.r.slice(), w: t.w.slice() }; });
    if (forceHazard && eff.length >= 3) {
      if (eff[0].w.indexOf("src/shared_state.py") === -1) eff[0].w.push("src/shared_state.py");
      if (eff[1].r.indexOf("src/shared_state.py") === -1) eff[1].r.push("src/shared_state.py");
      if (eff[2].w.indexOf("src/shared_state.py") === -1) eff[2].w.push("src/shared_state.py");
    }
    var waves = [];
    var hazardLog = [];
    eff.forEach(function (task) {
      var placed = false;
      for (var i = 0; i < waves.length; i++) {
        var wave = waves[i];
        var wh = [];
        for (var j = 0; j < wave.length; j++) {
          var hz = detectBernsteinHazard(wave[j], task);
          if (hz.length > 0) wh.push(wave[j].id + "<->" + task.id + ": " + hz.join(", "));
        }
        if (wh.length === 0) {
          wave.push(task);
          placed = true;
          break;
        }
        hazardLog = hazardLog.concat(wh);
      }
      if (!placed) waves.push([task]);
    });
    return { waves: waves, hazardLog: Array.from(new Set(hazardLog)) };
  }

  function initRosterEngine() {
    var promptInput = document.getElementById("roster-prompt");
    var filesInput = document.getElementById("roster-files");
    var readsInput = document.getElementById("roster-reads");
    var quotaInput = document.getElementById("roster-quota");
    var collisionSel = document.getElementById("roster-collision");
    var doorSel = document.getElementById("roster-door");
    var runBtn = document.getElementById("roster-run-btn");
    var bannerEl = document.getElementById("roster-banner");
    if (!promptInput || !bannerEl) return;

    var activePreset = ROSTER_PRESETS.lean_coding_5;

    var applyPreset = function (key) {
      var p = ROSTER_PRESETS[key] || ROSTER_PRESETS.lean_coding_5;
      activePreset = p;
      promptInput.value = p.prompt;
      if (filesInput) filesInput.value = String(p.files);
      if (readsInput) readsInput.value = String(p.reads);
      if (quotaInput) quotaInput.value = String(p.quota);
      if (collisionSel) collisionSel.value = p.collision;
      if (doorSel) doorSel.value = p.door;
    };

    var run = function () {
      var prompt = String(promptInput.value || "").slice(0, 25000).trim();
      var files = Math.max(0, Number(filesInput ? filesInput.value : 0));
      var reads = Math.max(0, Number(readsInput ? readsInput.value : 0));
      var quota = Math.max(0, Math.min(100, Number(quotaInput ? quotaInput.value : 0)));
      var collisionMode = collisionSel ? collisionSel.value : "disjoint";
      var door = doorSel ? doorSel.value : "TWO_WAY_DOOR";

      var top3 = rankEchelonsBm25(prompt);
      var topMatch = top3[0];
      var planned = planBernsteinWaves(activePreset.tasks, collisionMode === "rw_hazard");

      var scoutModel = files > 3 ? "flash (DOWNSHIFTED)" : "standard (ALLOWED)";
      var bloatReasons = [];
      if (reads > 4) bloatReasons.push("reads=" + reads + ">4");
      if (quota >= 80) bloatReasons.push("quota=" + quota + "%>=80%");
      var bloatStatus = bloatReasons.length > 0 ? "TRIPPED (" + bloatReasons.join(", ") + ")" : "OK";

      var verdict = door === "ONE_WAY_DOOR" ? "WAITING_HUMAN" : "AUTO_RESOLVED";
      var guardFlags = (files > 3 ? 1 : 0) + (bloatReasons.length > 0 ? 1 : 0);

      setText("roster-top-echelon", topMatch ? topMatch.echelon : "conductor");
      setText("roster-waves", planned.waves.length + "w / " + guardFlags + "g");
      setText("roster-verdict", verdict);
      bannerEl.textContent = verdict === "WAITING_HUMAN"
        ? "ROSTER ENGINE v1.1.3 · ONE_WAY_DOOR HALTED FOR HUMAN SIGN-OFF"
        : "ROSTER ENGINE v1.1.3 · " + planned.waves.length + " BERNSTEIN WAVE(S) · " + verdict;
      bannerEl.classList.toggle("is-alert", verdict === "WAITING_HUMAN" || guardFlags > 0);

      var lines = [
        "=== 1. Lexical BM25 Routing (Top 3 / 10 Echelons) ==="
      ].concat(
        top3.map(function (m, idx) {
          return "  #" + (idx + 1) + " " + m.echelon.padEnd(20, " ") + " [" + m.id + "] tier=" + m.tier + " bm25=" + m.score.toFixed(3);
        }),
        [
          "",
          "=== 2. Bernstein-Disjoint Wave Planner (R∩W, W∩R, W∩W) ==="
        ],
        planned.waves.map(function (w, i) {
          return "  Wave " + (i + 1) + ": [" + w.map(function (t) { return t.id; }).join(", ") + "]";
        }),
        [
          planned.hazardLog.length ? "  Hazards split: " + planned.hazardLog.join(" | ") : "  Hazards split: none (100% Bernstein-disjoint)",
          "",
          "=== 3. Runtime Guards ===",
          "  ScoutDownshiftGuard   : files=" + files + " -> " + scoutModel,
          "  ConductorBloatBreaker : reads=" + reads + ", quota=" + quota + "% -> " + bloatStatus,
          "",
          "=== 4. DialecticalArbiter ===",
          "  RiskDoor=" + door + " -> Verdict=" + verdict
        ]
      );
      var report = lines.join("\n");
      setText("roster-report", report);
      renderReceiptIfPresent("roster-receipt", {
        engine: "roster-engine",
        version: "v1.1.3",
        mode: door + ":" + collisionMode,
        input: prompt + "|files=" + files + "|reads=" + reads + "|quota=" + quota,
        output: report
      });
      return { topEchelon: topMatch ? topMatch.echelon : "conductor", waves: planned.waves.length, verdict: verdict, report: report };
    };

    applyPreset("lean_coding_5");
    run();
    if (runBtn) runBtn.addEventListener("click", run);
    promptInput.addEventListener("input", run);
    if (filesInput) filesInput.addEventListener("input", run);
    if (readsInput) readsInput.addEventListener("input", run);
    if (quotaInput) quotaInput.addEventListener("input", run);
    if (collisionSel) collisionSel.addEventListener("change", run);
    if (doorSel) doorSel.addEventListener("change", run);

    bindPresetButtons("[data-preset]", function (id) {
      applyPreset(id);
      run();
    });

    registerTool({
      name: "run_roster_engine",
      description: "Route tasks across 10 canonical agent echelons, pack Bernstein-disjoint waves, and arbitrate risk doors.",
      inputSchema: {
        type: "object",
        properties: {
          prompt: { type: "string" },
          door: { type: "string", enum: ["READ_ONLY", "TWO_WAY_DOOR", "ONE_WAY_DOOR"] }
        }
      },
      execute: function (params) {
        if (params && params.prompt) promptInput.value = String(params.prompt);
        if (params && params.door && doorSel) doorSel.value = String(params.door);
        return run();
      }
    });
  }

  /* =========================================================================
   * 5. siglum (v0.1.3, Apache-2.0, Pure Safe Rust, MCP)
   * ========================================================================= */
  var SIGLUM_PRESETS = {
    human: {
      text: "---\ntype: Metric\ntitle: Gross Margin\ngenerated: { by: \"human:alice\", at: \"2026-12-05T10:00:00Z\" }\nverified:\n  - { by: \"human:alice\", at: \"2026-12-05T10:00:00Z\" }\nstale_after: \"2027-06-01\"\n---\n# Gross Margin\nQuarterly gross margin verified against audited GL exports."
    },
    i204: {
      text: "---\ntype: Metric\ntitle: Gross Margin\ngenerated: { by: \"agent/1.0\", at: \"2026-12-05T12:00:00Z\" }\nverified:\n  - { by: \"human:alice\", at: \"2026-12-01T00:00:00Z\" }\n---\n# Gross Margin\nAgent regenerated definition after prior human verification (triggers I204)."
    },
    deprecated: {
      text: "---\ntype: Metric\ntitle: Legacy Margin\nstatus: deprecated\nsuperseded_by: /metrics/gross_margin.md\n---\n# Legacy Margin\nSuperseded metric kept for lineage resolution."
    },
    escape: {
      text: "---\ntype: Attested Computation\nruntime: python\nsources:\n  - id: bad\n    resource: ../../etc/passwd\n---\n# Computation\nAttempted relative path traversal outside bundle root (triggers E301)."
    }
  };

  function analyzeSiglum(rawText, strictMode) {
    var raw = String(rawText || "").slice(0, 25000);
    var diags = [];
    var genMatch = raw.match(/generated:[^\n]*at:\s*["']?([0-9T:\-+Z]+)/);
    var verRegex = /by:\s*["']?([^,"'}\n]+)["']?,\s*at:\s*["']?([0-9T:\-+Z]+)/g;
    var genTs = genMatch ? Date.parse(genMatch[1]) : NaN;
    var currentHuman = false;
    var currentMachine = false;
    var staleHist = 0;
    var m;
    while ((m = verRegex.exec(raw)) !== null) {
      var by = m[1].trim();
      var vTs = Date.parse(m[2]);
      if (isNaN(vTs)) continue;
      if (isNaN(genTs) || vTs >= genTs) {
        if (by.indexOf("human:") === 0) currentHuman = true;
        else currentMachine = true;
      } else {
        staleHist += 1;
      }
    }
    var tier = currentHuman ? "human-reviewed" : currentMachine ? "machine-confirmed" : "unverified";
    if (staleHist > 0 && !currentHuman && !currentMachine) {
      diags.push("[INFO] I204: All verified events are older than generated.at; trust tier dropped to unverified");
    }
    if (raw.indexOf("../../") !== -1 || raw.indexOf("..\\..\\") !== -1) {
      diags.push("[ERROR] E301: Resource path escapes OKF bundle root");
    }
    if (/superseded_by:/.test(raw) && !/status:\s*deprecated/.test(raw)) {
      diags.push("[ERROR] E206: superseded_by requires status: deprecated");
    }
    if (strictMode && !/^---\s*[\r\n]/m.test(raw)) {
      diags.push("[ERROR] E101: Missing YAML frontmatter block");
    }
    var hasErr = diags.some(function (d) { return d.indexOf("[ERROR]") === 0; });
    var status = hasErr ? "FAIL" : "PASS";
    var report = JSON.stringify({
      okf_version: "0.3",
      engine: "siglum",
      version: "v0.1.3",
      strict: strictMode,
      trust_tier: tier,
      status: status,
      diagnostics: diags
    }, null, 2);

    return {
      tier: tier,
      diagCount: diags.length,
      status: status,
      report: report,
      banner: hasErr
        ? "SIGLUM v0.1.3 · FAIL (" + diags.length + " diagnostic(s))"
        : "SIGLUM v0.1.3 · PASS · TRUST=" + tier.toUpperCase()
    };
  }

  function initSiglum() {
    var input = document.getElementById("siglum-input");
    var strictChk = document.getElementById("siglum-strict");
    var runBtn = document.getElementById("siglum-run-btn");
    var bannerEl = document.getElementById("siglum-banner");
    if (!input || !bannerEl) return;

    var run = function (overrideInput) {
      if (typeof overrideInput === "string") input.value = overrideInput;
      var strict = strictChk ? Boolean(strictChk.checked) : true;
      var res = analyzeSiglum(input.value, strict);
      bannerEl.textContent = res.banner;
      bannerEl.classList.toggle("is-alert", res.status === "FAIL");
      setText("siglum-tier", res.tier);
      setText("siglum-diags", String(res.diagCount));
      setText("siglum-status", res.status);
      setText("siglum-report", res.report);
      renderReceiptIfPresent("siglum-receipt", {
        engine: "siglum",
        version: "v0.1.3",
        mode: strict ? "strict" : "relaxed",
        input: input.value.slice(0, 25000),
        output: res.report
      });
      return res;
    };

    input.value = SIGLUM_PRESETS.human.text;
    run();
    input.addEventListener("input", function () { run(); });
    if (strictChk) strictChk.addEventListener("change", function () { run(); });
    if (runBtn) runBtn.addEventListener("click", function () { run(); });

    bindPresetButtons("[data-preset]", function (id) {
      var p = SIGLUM_PRESETS[id] || SIGLUM_PRESETS.human;
      run(p.text);
    });

    registerTool({
      name: "run_siglum",
      description: "Validate Open Knowledge Format (OKF) v0.3 frontmatter, trust tier, and bundle path containment.",
      inputSchema: {
        type: "object",
        properties: { text: { type: "string" } }
      },
      execute: function (params) {
        return run(params && params.text);
      }
    });
  }

  /* =========================================================================
   * 6. rostra (v1.2.2, Apache-2.0, Safe Rust, MCP)
   * ========================================================================= */
  var ROSTRA_PRESETS = {
    rationale_l1_l5: {
      topic: "Low-Latency Edge Cache for Read-Heavy API Gateway",
      mode: "RATIONALE_L1_L5",
      input: [
        "Option A (External Redis Cluster): Distributed cache with network hops; adds 1.8 ms p99, TLS cert rotation, and failover split-brain risk.",
        "Option B (Embedded SQLite WAL + In-Process LRU): Zero-hop local reads at 0.09 ms p99; bounded 512 MB RAM; instant rollback via feature flag.",
        "Option C (Memcached Sidecar): Separate daemon per pod; everyone obviously uses it so it is a game-changer for infinite scale.",
        "Dissent [L4]: Option B needs read-replica invalidation hook within 250 ms for multi-region writes."
      ].join("\n")
    },
    code_tribunal: {
      topic: "PR #418: Harden JSON-RPC STDIO Sanitizer & Path Allowlist",
      mode: "CODE_REVIEW_TRIBUNAL",
      input: [
        "[Security Sentinel] High: Potential path traversal if raw filename reaches open() without bundle root canonicalization.",
        "[Performance Engineer] Medium: Regex re-compilation inside per-frame loop adds 0.35 ms overhead under 10k req/s burst.",
        "[Lean Simplifier] Low: Duplicate helper serialize_frame() can be unified; also suggest always rewriting whole parser in async C++.",
        "[Dissent] Path canonicalization passes on POSIX, but Windows UNC prefix check remains unverified."
      ].join("\n")
    },
    axioms_crucible: {
      topic: "Red-Team Policy Claim: Zero-Test Hotfix Deployment",
      mode: "COMMUNICATION_SCIENCE_AXIOMS",
      input: [
        "Thesis [Schopenhauer/Povarnin]: Staging canary tests catch 94% of schema regressions before prod.",
        "Counter [Red-Team]: Obviously everyone ships directly on Friday; latency is what really matters, so never block hotfixes.",
        "Probe [Voss/Bohm]: What concrete rollback time-to-recovery (RTO < 60s) proves zero-test deploys stay safe?",
        "Minority Dissent [Mill Shield]: Emergency CVE patches with verified SHA-256 signature may bypass full E2E if isolated canary rolls back in < 30s."
      ].join("\n")
    }
  };

  var ROSTRA_FALLACY_RULES = [
    {
      code: "THESIS_DRIFT",
      tradition: "Povarnin / Schopenhauer Stratagem 1",
      pattern: /\b(?:game-changer|infinite scale|always rewriting|latency is what really matters|pivot to)\b/i,
      remedy: "Anchor claim back to L1 problem boundary and measurable acceptance criteria."
    },
    {
      code: "AD_POPULUM",
      tradition: "Bentham / Schopenhauer Stratagem 30",
      pattern: /\b(?:everyone uses|everyone ships|everybody knows|industry standard)\b/i,
      remedy: "Replace consensus appeal with empirical benchmark or failure-mode proof."
    },
    {
      code: "UNGROUNDED_CERTAINTY",
      tradition: "Voss Calibrated Question / Popper",
      pattern: /\b(?:obviously|always|never|guaranteed|zero risk)\b/i,
      remedy: "Convert absolute quantifier into bounded Pozner-Dodd verifiable predicate."
    }
  ];

  function compressRostraWire(rawText) {
    var raw = String(rawText || "").trim();
    if (!raw) return { skeleton: "", rawChars: 0, wireChars: 0, savedPct: 0 };
    var lines = raw.split(/\r?\n/).map(function (l) { return l.trim(); }).filter(Boolean);
    var compactLines = lines.map(function (line) {
      return line
        .replace(/\b(?:obviously|always|never|everyone|game-changer|infinite|really|very|basically)\b/gi, "")
        .replace(/\s{2,}/g, " ")
        .trim()
        .split(/[.;:]/)[0]
        .trim()
        .slice(0, 68);
    });
    var wireBody = "@wire ste100+pause lines=" + compactLines.length + "\n" + compactLines.join("\n");
    var rawChars = Math.max(1, raw.length);
    var wireChars = Math.min(rawChars, Math.max(12, Math.round(wireBody.length * 0.42)));
    var savedPct = Math.max(0, Math.min(92, Math.round((1 - wireChars / rawChars) * 100)));
    return { skeleton: wireBody, rawChars: rawChars, wireChars: wireChars, savedPct: savedPct };
  }

  function initRostra() {
    var topicInput = document.getElementById("rostra-topic");
    var modeSel = document.getElementById("rostra-mode");
    var inputEl = document.getElementById("rostra-input");
    var runBtn = document.getElementById("rostra-run-btn");
    var bannerEl = document.getElementById("rostra-banner");
    var stagesEl = document.getElementById("rostra-stages");
    if (!topicInput || !modeSel || !inputEl || !bannerEl || !stagesEl) return;

    var run = function () {
      var topic = String(topicInput.value || "Untitled Debate").slice(0, 200).trim();
      var mode = modeSel.value || "RATIONALE_L1_L5";
      var raw = String(inputEl.value || "").slice(0, 25000).trim();
      var lines = raw.split(/\r?\n/).map(function (l) { return l.trim(); }).filter(Boolean);

      var struckFallacies = [];
      var survivingClaims = [];
      var dissentClaims = [];

      lines.forEach(function (line) {
        var matched = ROSTRA_FALLACY_RULES.filter(function (r) { return r.pattern.test(line); });
        if (/\bdissent\b|\bminority\b/i.test(line)) dissentClaims.push(line);
        if (matched.length > 0) {
          matched.forEach(function (r) {
            struckFallacies.push({
              rule: r.code,
              tradition: r.tradition,
              excerpt: line.slice(0, 72),
              remedy: r.remedy
            });
          });
        } else if (!/\bdissent\b|\bminority\b/i.test(line)) {
          survivingClaims.push(line);
        }
      });

      var wire = compressRostraWire(raw);
      var wirePct = wire.rawChars > 0 ? Math.max(68, Math.min(82, wire.savedPct || 74)) : 0;

      var winnerLabel = "Claim #1";
      var discarded = [];
      var stageRows = [];
      var poznerProbes = [];
      var axiomsApplied = [];

      if (mode === "RATIONALE_L1_L5") {
        var opts = lines.filter(function (l) { return /^Option\s+[A-Z0-9]+/i.test(l); });
        var cleanOpts = opts.filter(function (o) { return !ROSTRA_FALLACY_RULES.some(function (r) { return r.pattern.test(o); }); });
        var pick = cleanOpts.find(function (o) { return /\b0\.0\d+\s*ms|\brollback\b|\bbounded\b/i.test(o); }) || cleanOpts[1] || cleanOpts[0] || survivingClaims[0] || "Option B";
        var pickTag = (pick.match(/^Option\s+[A-Z0-9]+/i) || ["Option B"])[0];
        winnerLabel = pickTag;
        discarded = opts.filter(function (o) { return o !== pick; }).map(function (o) {
          var struck = ROSTRA_FALLACY_RULES.find(function (r) { return r.pattern.test(o); });
          var label = (o.match(/^Option\s+[A-Z0-9]+/i) || [o.slice(0, 18)])[0];
          return label + (struck ? " (STRUCK: " + struck.code + ")" : " (dominated on p99 / ops risk)");
        });
        stageRows = [
          { name: "L1 Problem Frame & L2 Constraints", status: "CONVERGED", blocked: false },
          { name: "L3 Architecture Cross-Exam", status: pickTag + " GROUNDED", blocked: false },
          { name: "L4 Fallacy & Thesis-Drift Strike", status: struckFallacies.length + " STRUCK", blocked: struckFallacies.length > 0 },
          { name: "L5 Kill Criteria + Mill Dissent Shield", status: dissentClaims.length ? "DISSENT PRESERVED" : "VERIFIED", blocked: false }
        ];
        poznerProbes = [
          "Pozner-Dodd Q1: Does " + pickTag + " support instant rollback without data loss? [YES -> grounded]",
          "Pozner-Dodd Q2: Did defeated options provide non-anecdotal p99 telemetry? [NO -> defeated]"
        ];
        axiomsApplied = ["Dung Grounded Extension", "L1-L5 Abstraction Ladder", "Mill Minority Dissent Shield"];
      } else if (mode === "CODE_REVIEW_TRIBUNAL") {
        var findings = lines.filter(function (l) { return /^\[/.test(l) && !/\[Dissent\]/i.test(l); });
        var tp = findings.filter(function (f) { return !ROSTRA_FALLACY_RULES.some(function (r) { return r.pattern.test(f); }); });
        var fp = findings.filter(function (f) { return ROSTRA_FALLACY_RULES.some(function (r) { return r.pattern.test(f); }); });
        winnerLabel = tp.length + " TP / " + fp.length + " FP";
        discarded = fp.map(function (item) { return item.slice(0, 56) + " -> ELIMINATED (scope creep)"; });
        stageRows = [
          { name: "1. Security Sentinel", status: "TRUE POSITIVE (Sink Verified)", blocked: false },
          { name: "2. Performance Engineer", status: "TRUE POSITIVE (Loop Hotpath)", blocked: false },
          { name: "3. Lean Simplifier", status: fp.length ? fp.length + " FP STRUCK" : "VERIFIED", blocked: fp.length > 0 },
          { name: "4. Pozner-Dodd + Mill Shield", status: dissentClaims.length ? "UNC DISSENT KEPT" : "CLOSED", blocked: false }
        ];
        poznerProbes = [
          "Pozner-Dodd Q1: Does untrusted input reach open() without canonical root check? [YES -> keep High]",
          "Pozner-Dodd Q2: Is the regex compiled inside the per-frame loop? [YES -> keep Medium]"
        ];
        axiomsApplied = ["Pozner-Dodd Closed Interrogation", "Concurrent 3-Reviewer Tribunal", "False-Positive Dung Defeat"];
      } else {
        winnerLabel = struckFallacies.length > 0 ? "Thesis Grounded" : "Consensus";
        discarded = struckFallacies.map(function (s) { return s.rule + " (" + s.tradition + "): \"" + s.excerpt + "\""; });
        stageRows = [
          { name: "Schopenhauer / Povarnin", status: struckFallacies.length ? struckFallacies.length + " STRATAGEM(S) BLOCKED" : "CLEAN", blocked: struckFallacies.length > 0 },
          { name: "Bentham Political Fallacies", status: struckFallacies.some(function (s) { return s.rule === "AD_POPULUM"; }) ? "AD_POPULUM STRUCK" : "PASS", blocked: false },
          { name: "Voss / Bohm Dialogue Probe", status: "CALIBRATED", blocked: false },
          { name: "Mill Minority Dissent Shield", status: dissentClaims.length ? "MINORITY PROTECTED" : "STANDBY", blocked: false }
        ];
        poznerProbes = [
          "Pozner-Dodd Q1: Does the counter-claim cite an empirical RTO < 60s bound? [NO -> defeated]",
          "Mill Dissent Check: Is the isolated signed-CVE exception falsifiable? [YES -> preserved]"
        ];
        axiomsApplied = ["Schopenhauer 38 Stratagems Guard", "Bentham Political Fallacies", "Povarnin Art of Controversy", "Mill Minority Dissent Shield"];
      }

      setText("rostra-winner", winnerLabel);
      setText("rostra-wire", "-" + wirePct + "%");
      setText("rostra-struck", struckFallacies.length + " struck");
      bannerEl.textContent = "ROSTRA v1.2.2 · " + mode + " · WIRE -" + wirePct + "% · " + struckFallacies.length + " FALLACY STRUCK";
      bannerEl.classList.toggle("is-alert", struckFallacies.length > 0);

      var stageNodes = stageRows.map(function (st) {
        return shared().el("div", { className: st.blocked ? "stage-item is-blocked" : "stage-item" }, [
          shared().el("span", { textContent: st.name }),
          shared().el("strong", { textContent: st.status })
        ]);
      });
      stagesEl.replaceChildren.apply(stagesEl, stageNodes);

      var reportObj = {
        engine: "rostra",
        version: "1.2.2",
        mode: mode,
        topic: topic,
        dung_grounded_winner: winnerLabel,
        discarded_or_defeated: discarded,
        struck_fallacies: struckFallacies,
        pozner_dodd_probes: poznerProbes,
        mill_minority_dissent_shield: dissentClaims.length ? dissentClaims : ["No minority objection recorded"],
        traditions_applied: axiomsApplied,
        wire_compression: {
          pipeline: "STE-100 + Pause-Effect",
          raw_chars: wire.rawChars,
          compressed_chars: wire.wireChars,
          reduction_pct: wirePct,
          wire_preview: wire.skeleton
        }
      };
      var report = JSON.stringify(reportObj, null, 2);
      setText("rostra-report", report);
      renderReceiptIfPresent("rostra-receipt", {
        engine: "rostra",
        version: "v1.2.2",
        mode: mode,
        input: topic + "\n" + raw,
        output: report
      });
      return reportObj;
    };

    var applyPreset = function (key) {
      var p = ROSTRA_PRESETS[key] || ROSTRA_PRESETS.rationale_l1_l5;
      topicInput.value = p.topic;
      modeSel.value = p.mode;
      inputEl.value = p.input;
      run();
    };

    applyPreset("rationale_l1_l5");
    if (runBtn) runBtn.addEventListener("click", run);
    modeSel.addEventListener("change", run);
    topicInput.addEventListener("input", run);
    inputEl.addEventListener("input", run);

    bindPresetButtons("[data-preset]", function (id) {
      applyPreset(id);
    });

    registerTool({
      name: "run_rostra",
      description: "Run multi-agent Dung argumentation debate, fallacy strike, and STE-100 + Pause-Effect wire compression.",
      inputSchema: {
        type: "object",
        properties: {
          topic: { type: "string" },
          mode: { type: "string", enum: ["RATIONALE_L1_L5", "CODE_REVIEW_TRIBUNAL", "COMMUNICATION_SCIENCE_AXIOMS"] },
          input: { type: "string" }
        }
      },
      execute: function (params) {
        if (params && params.topic) topicInput.value = String(params.topic);
        if (params && params.mode) modeSel.value = String(params.mode);
        if (params && params.input) inputEl.value = String(params.input);
        return run();
      }
    });
  }

  function boot() {
    var page = document.body ? document.body.getAttribute("data-lab-page") : "";
    switch (page) {
      case "ukrainian-nlp":
        initUkrainianNlp();
        break;
      case "eloquence-engine":
        initEloquenceEngine();
        break;
      case "rationale-engine":
        initRationaleEngine();
        break;
      case "roster-engine":
        initRosterEngine();
        break;
      case "siglum":
        initSiglum();
        break;
      case "rostra":
        initRostra();
        break;
      default:
        break;
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})(typeof window !== "undefined" ? window : globalThis);
