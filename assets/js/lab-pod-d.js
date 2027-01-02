/*
 * Pod D interactive workbenches (Wave 2D):
 * - /lab/ (24-app directory hub with cluster filters & search)
 * - /lab/causal-formal/ (#19 5-engine causal & formal workbench)
 * - /lab/git-cortex/ (#20 git-cortex v1.1.0 BM25/PPR, retention, Cowan 4±1 router)
 * - /lab/pulse-spine/ (#21 pulse-spine v1.0.1 WAL LSN, traceparent, PII-redacted DLQ)
 * - /lab/formal-verify/ (#22 5-engine formal verification suite)
 * - /lab/probatio/ (#23 11-prover deterministic workbench)
 *
 * Strict CSP compatible: zero inline handlers, zero unsafe DOM sinks, zero network calls.
 * Uses window.LabShared.el() / textContent / replaceChildren exclusively.
 */
(function (global) {
  "use strict";

  var LS = global.LabShared;
  if (!LS) return;
  var el = LS.el;

  function parseKV(text, key, fallback) {
    var re = new RegExp(key + "\\s*[:=]\\s*(-?[0-9.]+)", "i");
    var m = re.exec(text || "");
    if (!m) return fallback;
    var n = Number(m[1]);
    return Number.isFinite(n) ? n : fallback;
  }

  function parseStr(text, key, fallback) {
    var re = new RegExp(key + "\\s*[:=]\\s*([^\\r\\n|]+)", "i");
    var m = re.exec(text || "");
    return m ? m[1].trim() : fallback;
  }

  function parseBool(text, key, fallback) {
    var re = new RegExp(key + "\\s*[:=]\\s*(true|false|yes|no|1|0)", "i");
    var m = re.exec(text || "");
    if (!m) return fallback;
    var v = m[1].toLowerCase();
    return v === "true" || v === "yes" || v === "1";
  }

  function setKpi(id, val) {
    var node = document.getElementById(id);
    if (node) node.textContent = String(val);
  }

  function setActiveButtons(buttons, activeAttr, activeVal) {
    for (var i = 0; i < buttons.length; i++) {
      var b = buttons[i];
      var match = b.getAttribute(activeAttr) === activeVal;
      b.classList.toggle("is-active", match);
      b.setAttribute("aria-pressed", match ? "true" : "false");
    }
  }

  function renderKvLines(container, rows) {
    if (!container) return;
    var items = [];
    for (var i = 0; i < rows.length; i++) {
      var r = rows[i];
      items.push(
        el("div", { className: r.alert ? "stage-item is-blocked" : "stage-item" }, [
          el("span", { textContent: r.label }),
          el("strong", { textContent: r.value })
        ])
      );
    }
    container.replaceChildren.apply(container, items);
  }

  function renderMcpSnippet(targetId, repoName, mcpArgs) {
    var node = document.getElementById(targetId);
    if (!node) return;
    node.textContent = LS.buildMcpConfigJson(repoName, mcpArgs);
  }

  /* ======================================================================
   * 0. /lab/ Directory Hub (24 standalone apps)
   * ====================================================================== */
  var LAB_APPS = [
    { num: 1, slug: "pause-effect", title: "pause-effect", cluster: "Core Protocols", href: "/lab/pause-effect/", license: "Apache-2.0", rust: true, desc: "Prosodic pause-boundary sparse topic extractor and <=8k context skeletonizer." },
    { num: 2, slug: "qloom", title: "qloom", cluster: "Core Protocols", href: "/lab/qloom/", license: "Apache-2.0", rust: true, desc: "6-plane algebraic agent state dialect and Bernstein R/W race-free wave DAG." },
    { num: 3, slug: "mcp-spendguard", title: "mcp-spendguard", cluster: "Formal & Security", href: "/lab/mcp-spendguard/", license: "Apache-2.0 (<200 Free)", rust: true, desc: "L7 MCP proxy with OWASP MCP03 scans, SHA-256 lock pinning, and 3-strike breaker." },
    { num: 4, slug: "quipu", title: "quipu", cluster: "Core Protocols", href: "/lab/quipu/", license: "Apache-2.0", rust: true, desc: "Zero-dependency typed @table ledger with 100% JSON bijection and double-entry math." },
    { num: 5, slug: "orchestration-memory", title: "orchestration-memory", cluster: "Core Protocols", href: "/lab/orchestration-memory/", license: "Apache-2.0", rust: false, desc: "Bounded search, tool/MCP DAG chaining, expel memory, and concurrency gate suite." },
    { num: 6, slug: "safety-spec-harness", title: "safety-spec-harness", cluster: "Formal & Security", href: "/lab/safety-spec-harness/", license: "Apache-2.0", rust: true, desc: "Deterministic safety specification checks, AST drift guard, and gateway harnesses." },
    { num: 7, slug: "ukrainian-nlp", title: "ukrainian-nlp", cluster: "Cognitive & NLP", href: "/lab/ukrainian-nlp/", license: "MIT", rust: false, desc: "Ukrainian stopwords dictionary and sentiment polarity scoring workbench." },
    { num: 8, slug: "eloquence-engine", title: "eloquence-engine", cluster: "Cognitive & NLP", href: "/lab/eloquence-engine/", license: "Apache-2.0", rust: true, desc: "Classical rhetoric, cadence, euphony, ASD-STE100 Issue 9, and anti-slop engine." },
    { num: 9, slug: "rationale-engine", title: "rationale-engine", cluster: "Logic & Debate", href: "/lab/rationale-engine/", license: "Apache-2.0", rust: true, desc: "First-principles 5-layer proposal rationale, 42 epistemic rules, and MCDA." },
    { num: 10, slug: "roster-engine", title: "roster-engine", cluster: "Core Protocols", href: "/lab/roster-engine/", license: "Apache-2.0", rust: true, desc: "10-echelon multi-agent governance runtime with BM25 routing and Bernstein waves." },
    { num: 11, slug: "siglum", title: "siglum", cluster: "Core Protocols", href: "/lab/siglum/", license: "Apache-2.0", rust: true, desc: "Open Knowledge Format (OKF) v0.3 engine with Pure Safe Rust core and MCP." },
    { num: 12, slug: "rostra", title: "rostra", cluster: "Logic & Debate", href: "/lab/rostra/", license: "Apache-2.0", rust: true, desc: "164-rule adversarial debate, Dung argumentation, and multi-discipline review tribunal." },
    { num: 13, slug: "taxis", title: "taxis", cluster: "Diamonds & Systems", href: "/lab/taxis/", license: "Apache-2.0", rust: true, desc: "28-role subagent atlas, Rezaei BWM diversity scorer, and phase non-overlap gate." },
    { num: 14, slug: "diamonds-workbench", title: "diamonds-workbench", cluster: "Diamonds & Systems", href: "/lab/diamonds-workbench/", license: "Apache-2.0", rust: true, desc: "100+ focused open-source gate demos with deep-link #diamond= selector." },
    { num: 15, slug: "toc-flake-semver", title: "toc-flake-semver", cluster: "Diamonds & Systems", href: "/lab/toc-flake-semver/", license: "Apache-2.0", rust: true, desc: "Goldratt TOC flow muda, SplitMix64 flake chaos, and SemVer AST diffing." },
    { num: 16, slug: "logos-kredo", title: "logos-kredo", cluster: "Logic & Debate", href: "/lab/logos-kredo/", license: "Apache-2.0", rust: true, desc: "Argument borrow-checker, constitutional veto rules, and Popperian falsifiers." },
    { num: 17, slug: "cogtop-crucible", title: "cogtop-crucible", cluster: "Cognitive & NLP", href: "/lab/cogtop-crucible/", license: "Apache-2.0", rust: true, desc: "Cognitive load WIP gate, HabitOps IaC diff, and 39x39 contradiction matrix." },
    { num: 18, slug: "systems-physics", title: "systems-physics", cluster: "Diamonds & Systems", href: "/lab/systems-physics/", license: "Apache-2.0", rust: true, desc: "Agent-ready audit, percolation SRE, Gunther USL, and keystone-org analysis." },
    { num: 19, slug: "causal-formal", title: "causal-formal", cluster: "Formal & Security", href: "/lab/causal-formal/", license: "Apache-2.0", rust: true, desc: "Pearlian do() backdoor finder, interval solver, concept steerer, Merkle redactor, ZPD." },
    { num: 20, slug: "git-cortex", title: "git-cortex", cluster: "Cognitive & NLP", href: "/lab/git-cortex/", license: "MIT", rust: true, desc: "Reftable + ?mode=ro FTS5/2-hop PPR recall, retention curve, and Cowan 4±1 router." },
    { num: 21, slug: "pulse-spine", title: "pulse-spine", cluster: "Core Protocols", href: "/lab/pulse-spine/", license: "Apache-2.0", rust: false, desc: "SQLite WAL LSN sequencer, W3C traceparent validator, and PII-redacted DLQ replay." },
    { num: 22, slug: "formal-verify", title: "formal-verify", cluster: "Formal & Security", href: "/lab/formal-verify/", license: "Apache-2.0", rust: true, desc: "5-engine suite: trifecta-guard, idemp-wcet, exact-lens, witness-parity, hermetic-atom." },
    { num: 23, slug: "probatio", title: "probatio", cluster: "Formal & Security", href: "/lab/probatio/", license: "Apache-2.0", rust: true, desc: "11-prover workbench spanning pkg/code-probatio, custody-taint, savi-evalue, grayck." },
    { num: 24, slug: "pravopys", title: "pravopys", cluster: "Cognitive & NLP", href: "/pravopys/", license: "Apache-2.0", rust: true, desc: "Offline Ukrainian Orthography-2026 (§§ 1–168) linter and idempotent formatter." }
  ];

  function initLabHub() {
    var grid = document.getElementById("lab-directory-grid");
    var search = document.getElementById("lab-hub-search");
    var countEl = document.getElementById("lab-hub-count");
    var filterBtns = document.querySelectorAll("[data-lab-cluster]");
    var receiptEl = document.getElementById("lab-hub-receipt");
    if (!grid) return;

    var activeCluster = "All";

    function render() {
      var q = search ? String(search.value || "").trim().toLowerCase() : "";
      var matched = [];
      for (var i = 0; i < LAB_APPS.length; i++) {
        var app = LAB_APPS[i];
        var okCluster = activeCluster === "All" || app.cluster === activeCluster;
        var hay = (app.title + " " + app.cluster + " " + app.desc + " " + app.license).toLowerCase();
        var okQuery = !q || hay.indexOf(q) !== -1;
        if (okCluster && okQuery) matched.push(app);
      }

      if (countEl) {
        countEl.textContent = matched.length + " / " + LAB_APPS.length;
      }
      setKpi("hub-kpi-shown", matched.length);
      setKpi("hub-kpi-total", LAB_APPS.length);
      setKpi("hub-kpi-cluster", activeCluster);

      if (!matched.length) {
        grid.replaceChildren(
          el("div", { className: "bento-card" }, [
            el("h3", { textContent: "No matching workbenches" }),
            el("p", { textContent: "Try clearing the search query or selecting All." })
          ])
        );
      } else {
        var cards = matched.map(function (app) {
          var badges = [
            el("span", { className: "pill pill-amber", textContent: "#" + String(app.num).padStart(2, "0") + " · " + app.cluster }),
            el("span", { className: "pill pill-emerald", textContent: app.license })
          ];
          if (app.rust) {
            badges.push(el("span", { className: "pill pill-cyan", textContent: "Safe Rust" }));
          }
          return el("article", { className: "bento-card" }, [
            el("div", { className: "card-meta-row" }, badges),
            el("h3", { textContent: app.title }),
            el("p", { textContent: app.desc }),
            el("div", { className: "card-actions" }, [
              el("a", { className: "btn-mini btn-accent-outline", href: app.href, textContent: "Open Workbench →" })
            ])
          ]);
        });
        grid.replaceChildren.apply(grid, cards);
      }

      LS.renderReceipt(receiptEl, {
        engine: "lab-directory",
        version: "2.0.0",
        mode: activeCluster,
        input: q,
        output: matched.map(function (a) { return a.slug; }).join(",")
      });
    }

    for (var i = 0; i < filterBtns.length; i++) {
      (function (btn) {
        btn.addEventListener("click", function () {
          activeCluster = btn.getAttribute("data-lab-cluster") || "All";
          setActiveButtons(filterBtns, "data-lab-cluster", activeCluster);
          render();
        });
      })(filterBtns[i]);
    }
    if (search) search.addEventListener("input", render);
    var resetBtn = document.getElementById("lab-hub-reset");
    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        activeCluster = "All";
        if (search) search.value = "";
        setActiveButtons(filterBtns, "data-lab-cluster", "All");
        render();
      });
    }

    LS.registerWebMcp({
      name: "run_lab_directory",
      description: "Filter the 24 standalone offline browser workbenches by cluster or keyword.",
      inputSchema: {
        type: "object",
        properties: {
          cluster: { type: "string" },
          query: { type: "string" }
        }
      },
      execute: function (params) {
        if (params && params.cluster) {
          activeCluster = params.cluster;
          setActiveButtons(filterBtns, "data-lab-cluster", activeCluster);
        }
        if (params && typeof params.query === "string" && search) {
          search.value = params.query.slice(0, 120);
        }
        render();
        return { shown: countEl ? countEl.textContent : "0" };
      }
    });

    render();
  }

  /* ======================================================================
   * 19. causal-formal (5-Engine Causal & Formal Workbench)
   * ====================================================================== */
  var CF_PRESETS = {
    causal_do: "# causal-do: Pearlian do() Backdoor-Set Finder & Shapley Attribution\ntreatment: cache_eviction\noutcome: p99_latency_ms\nedges: load->cache_eviction, load->p99_latency_ms, cache_eviction->miss_rate, miss_rate->p99_latency_ms, deploy->load, deploy->cache_eviction\nbackdoor_blocked: load\nate_estimate: 0.42\nshapley_top_share: 0.61",
    smt_cad: "# smt-cad: Parametric Interval Constraint Solver & Kalman Residual\nmin_width_mm: 12.0\nmax_width_mm: 12.8\nnominal_width_mm: 12.4\nflexure_safety_factor: 2.35\nkalman_residual_mm: 0.014\ntolerance_mm: 0.050\ngcode_envelope_violations: 0",
    monosteer: "# monosteer: Sparse Concept Steerer & Sycophancy Suppressor\nfeatures_active: 8\nsycophancy_polarity_flip: true\nmdl_bits_saved: 41.6\ngram_schmidt_orthogonality: 0.994\ndrift_sigma: 0.72",
    operad_capsule: "# operad-capsule: Salted-Leaf Merkle Redactor & PQ Attestation\nmerkle_leaves: 16\nredacted_leaves: 3\nsalt_hex: a9f30c2e81b4\nwots_signature_valid: true\ncapability_monotone: true",
    zpd_forge: "# zpd-forge: ZPD Curriculum Planner, MAP-Elites & Gittins Allocator\nzpd_success_rate: 0.68\nelites_coverage_pct: 84.0\nkripke_invariants_ok: true\ngittins_top_arm_index: 0.873\ncompute_budget_units: 120"
  };

  function findBackdoorSets(edgeText, treatment, outcome) {
    var parents = {};
    var children = {};
    var nodes = {};
    var re = /([a-zA-Z0-9_]+)\s*->\s*([a-zA-Z0-9_]+)/g;
    var m;
    while ((m = re.exec(edgeText)) !== null) {
      var u = m[1], v = m[2];
      nodes[u] = true; nodes[v] = true;
      if (!children[u]) children[u] = [];
      children[u].push(v);
      if (!parents[v]) parents[v] = [];
      parents[v].push(u);
    }
    var txParents = parents[treatment] || [];
    var outParents = parents[outcome] || [];
    var desc = {};
    var queue = [treatment];
    while (queue.length) {
      var cur = queue.shift();
      var ch = children[cur] || [];
      for (var i = 0; i < ch.length; i++) {
        if (!desc[ch[i]]) {
          desc[ch[i]] = true;
          queue.push(ch[i]);
        }
      }
    }
    var adjustment = txParents.filter(function (n) { return n !== outcome && !desc[n]; });
    var directConfounders = adjustment.filter(function (n) { return outParents.indexOf(n) !== -1; });
    return {
      nodeCount: Object.keys(nodes).length,
      adjustmentSet: adjustment,
      directConfounders: directConfounders,
      descendantsOfTx: Object.keys(desc)
    };
  }

  function initCausalFormal() {
    var inputEl = document.getElementById("cf-input");
    var reportEl = document.getElementById("cf-report");
    var stagesEl = document.getElementById("cf-stages");
    var receiptEl = document.getElementById("cf-receipt");
    var presetBtns = document.querySelectorAll("[data-cf-preset]");
    var runBtn = document.getElementById("cf-run-btn");
    if (!inputEl || !reportEl) return;

    var activeMode = "causal_do";

    function evaluate() {
      var txt = String(inputEl.value || "").slice(0, 25000);
      var payload = {};
      var stages = [];
      var pVal = "—", sVal = "—", gVal = "PASS";

      if (activeMode === "causal_do") {
        var tx = parseStr(txt, "treatment", "cache_eviction");
        var out = parseStr(txt, "outcome", "p99_latency_ms");
        var bd = findBackdoorSets(txt, tx, out);
        var ate = parseKV(txt, "ate_estimate", 0.42);
        var shap = parseKV(txt, "shapley_top_share", 0.61);
        var identified = bd.nodeCount >= 2;
        pVal = ate.toFixed(2);
        sVal = Math.round(shap * 100) + "%";
        gVal = identified ? "DO_IDENTIFIED" : "NEED_DAG";
        stages = [
          { label: "Graph nodes / TX", value: bd.nodeCount + " / " + tx, alert: !identified },
          { label: "Backdoor adjustment set", value: "{" + (bd.adjustmentSet.join(", ") || "empty") + "}", alert: false },
          { label: "Direct confounders blocked", value: "{" + (bd.directConfounders.join(", ") || "none") + "}", alert: false },
          { label: "Descendants excluded", value: "{" + (bd.descendantsOfTx.join(", ") || "none") + "}", alert: false }
        ];
        payload = { engine: "causal-do", treatment: tx, outcome: out, adjustment_set: bd.adjustmentSet, direct_confounders: bd.directConfounders, ate_estimate: ate, shapley_top_share: shap, verdict: gVal };
      } else if (activeMode === "smt_cad") {
        var lo = parseKV(txt, "min_width_mm", 12.0);
        var hi = parseKV(txt, "max_width_mm", 12.8);
        var nom = parseKV(txt, "nominal_width_mm", 12.4);
        var sf = parseKV(txt, "flexure_safety_factor", 2.35);
        var res = parseKV(txt, "kalman_residual_mm", 0.014);
        var tol = parseKV(txt, "tolerance_mm", 0.05);
        var viol = parseKV(txt, "gcode_envelope_violations", 0);
        var intervalOk = lo <= nom && nom <= hi && hi > lo;
        var ok = intervalOk && viol === 0 && res <= tol && sf >= 1.5;
        pVal = sf.toFixed(2) + "x";
        sVal = res.toFixed(3) + " mm";
        gVal = ok ? "SAT_ENVELOPE_OK" : "TWIN_DRIFT";
        stages = [
          { label: "Parametric interval", value: "[" + lo.toFixed(2) + ", " + hi.toFixed(2) + "] mm (nom " + nom.toFixed(2) + ")", alert: !intervalOk },
          { label: "Flexure safety factor", value: sf.toFixed(2) + "x (min 1.50x)", alert: sf < 1.5 },
          { label: "Kalman residual vs tol", value: res.toFixed(3) + " / " + tol.toFixed(3) + " mm", alert: res > tol },
          { label: "Envelope violations", value: String(viol), alert: viol > 0 }
        ];
        payload = { engine: "smt-cad", interval_sat: intervalOk, nominal_mm: nom, safety_factor: sf, kalman_residual_mm: res, tolerance_mm: tol, envelope_violations: viol, verdict: gVal };
      } else if (activeMode === "monosteer") {
        var feats = parseKV(txt, "features_active", 8);
        var flip = parseBool(txt, "sycophancy_polarity_flip", true);
        var mdl = parseKV(txt, "mdl_bits_saved", 41.6);
        var ortho = parseKV(txt, "gram_schmidt_orthogonality", 0.994);
        var sigma = parseKV(txt, "drift_sigma", 0.72);
        var ok2 = flip && ortho >= 0.95 && sigma <= 2.0;
        pVal = mdl.toFixed(1) + " b";
        sVal = ortho.toFixed(3);
        gVal = ok2 ? "ORTHO_STEERED" : "SYCOPHANCY_RISK";
        stages = [
          { label: "Active sparse features", value: String(feats), alert: feats <= 0 },
          { label: "Gram-Schmidt orthogonality", value: ortho.toFixed(3) + " (min 0.950)", alert: ortho < 0.95 },
          { label: "Sycophancy polarity flip", value: flip ? "SUPPRESSED" : "EXPOSED", alert: !flip },
          { label: "Steering drift sigma", value: sigma.toFixed(2) + "σ", alert: sigma > 2.0 }
        ];
        payload = { engine: "monosteer", features_active: feats, mdl_bits_saved: mdl, orthogonality: ortho, sycophancy_polarity_flip: flip, drift_sigma: sigma, verdict: gVal };
      } else if (activeMode === "operad_capsule") {
        var leaves = Math.max(1, Math.round(parseKV(txt, "merkle_leaves", 16)));
        var redacted = Math.min(leaves, Math.max(0, Math.round(parseKV(txt, "redacted_leaves", 3))));
        var salt = parseStr(txt, "salt_hex", "a9f30c2e81b4");
        var wots = parseBool(txt, "wots_signature_valid", true);
        var mono = parseBool(txt, "capability_monotone", true);
        var leafCommit = LS.sha256HexSync("salt:" + salt + ":leaves:" + leaves + ":redacted:" + redacted).slice(0, 16);
        var ok3 = wots && mono;
        pVal = (leaves - redacted) + "/" + leaves;
        sVal = wots ? "WOTS+ OK" : "INVALID";
        gVal = ok3 ? "CAPSULE_SEALED" : "ATTENUATION_FAIL";
        stages = [
          { label: "Disclosed / Total leaves", value: (leaves - redacted) + " / " + leaves + " (" + redacted + " redacted)", alert: false },
          { label: "Salted Merkle root", value: "0x" + leafCommit, alert: false },
          { label: "Winternitz PQ signature", value: wots ? "VALID" : "INVALID", alert: !wots },
          { label: "Capability monotonicity", value: mono ? "NON-ESCALATING" : "VIOLATION", alert: !mono }
        ];
        payload = { engine: "operad-capsule", merkle_leaves: leaves, redacted_leaves: redacted, salted_root_prefix: leafCommit, wots_valid: wots, capability_monotone: mono, verdict: gVal };
      } else {
        var zpd = parseKV(txt, "zpd_success_rate", 0.68);
        var cov = parseKV(txt, "elites_coverage_pct", 84.0);
        var kripke = parseBool(txt, "kripke_invariants_ok", true);
        var gittins = parseKV(txt, "gittins_top_arm_index", 0.873);
        var budget = parseKV(txt, "compute_budget_units", 120);
        var zpdOk = zpd >= 0.3 && zpd <= 0.85;
        var ok4 = kripke && zpdOk;
        var tier = zpd < 0.3 ? "TOO_HARD (scaffold)" : zpd > 0.85 ? "TOO_EASY (advance)" : "OPTIMAL_ZPD";
        pVal = cov.toFixed(0) + "%";
        sVal = gittins.toFixed(3);
        gVal = ok4 ? "ZPD_OPTIMAL" : "RECALIBRATE";
        stages = [
          { label: "ZPD success rate", value: Math.round(zpd * 100) + "% · " + tier, alert: !zpdOk },
          { label: "MAP-Elites coverage", value: cov.toFixed(1) + "%", alert: cov < 50 },
          { label: "Kripke invariants", value: kripke ? "SATISFIED" : "VIOLATED", alert: !kripke },
          { label: "Gittins index / budget", value: gittins.toFixed(3) + " / " + budget + "u", alert: false }
        ];
        payload = { engine: "zpd-forge", zpd_success_rate: zpd, zpd_tier: tier, elites_coverage_pct: cov, kripke_ok: kripke, gittins_top_arm_index: gittins, compute_budget_units: budget, verdict: gVal };
      }

      setKpi("cf-kpi-primary", pVal);
      setKpi("cf-kpi-secondary", sVal);
      setKpi("cf-kpi-gate", gVal);
      renderKvLines(stagesEl, stages);
      var outStr = JSON.stringify(payload, null, 2);
      reportEl.textContent = outStr;
      LS.renderReceipt(receiptEl, {
        engine: "causal-formal",
        version: "1.0.0",
        mode: activeMode,
        input: txt,
        output: outStr
      });
    }

    function selectMode(key) {
      activeMode = CF_PRESETS[key] ? key : "causal_do";
      inputEl.value = CF_PRESETS[activeMode];
      setActiveButtons(presetBtns, "data-cf-preset", activeMode);
      evaluate();
    }

    LS.initPresetHashSync(presetBtns, function (id) { selectMode(id); });
    if (runBtn) runBtn.addEventListener("click", evaluate);
    inputEl.addEventListener("input", evaluate);
    renderMcpSnippet("cf-mcp-config", "causal-do", ["causal-do-mcp"]);

    LS.registerWebMcp({
      name: "run_causal_formal",
      description: "Run the 5-engine causal-formal workbench (Pearlian do(), interval solver, concept steerer, Merkle redactor, ZPD planner).",
      inputSchema: { type: "object", properties: { mode: { type: "string" }, input: { type: "string" } } },
      execute: function (params) {
        if (params && params.mode && CF_PRESETS[params.mode]) activeMode = params.mode;
        if (params && typeof params.input === "string") inputEl.value = params.input.slice(0, 25000);
        setActiveButtons(presetBtns, "data-cf-preset", activeMode);
        evaluate();
        return { mode: activeMode, verdict: document.getElementById("cf-kpi-gate").textContent };
      }
    });

    selectMode("causal_do");
  }

  /* ======================================================================
   * 20. git-cortex v1.1.0 (BM25/PPR, Retention Curve, Cowan 4±1 Router)
   * ====================================================================== */
  var GC_PRESETS = {
    recall: "query: reftable sqlite fts5 ppr\ndoc d1 [links:d2,d3]: Git reftable tracks cognitive memory commits without loose refs.\ndoc d2 [links:d3]: Read-only SQLite FTS5 (?mode=ro) serves fast BM25 lexical recall.\ndoc d3 [links:d1]: Two-hop Personalized PageRank (PPR) boosts linked graph neighborhoods.\ndoc d4 [links:d5]: Unrelated build cache cleanup notes for CI runners.\ndoc d5 [links:]: Static font preload hints for offline web apps.",
    retention: "# ZPD Spaced-Repetition Retention Curve (R = e^(-t/S))\nstability_days: 7.5\nelapsed_days: 3.0\ntarget_retention: 0.70\nreview_gain_factor: 1.85",
    cowan: "# Cowan 4±1 Operad Tunnel Focus Router\nfocus_cap: 4\ntask: [P1|active] Finalize git-cortex reftable migration\ntask: [P1|active] Audit ?mode=ro SQLite FTS5 query plan\ntask: [P2|active] Run LoCoMo recall benchmark\ntask: [P2|active] Verify Rust microkernel forbid(unsafe_code)\ntask: [P3|queued] Update CLI help examples\ntask: [P3|queued] Archive stale draft notes"
  };

  function scoreBm25Ppr(txt) {
    var qMatch = /query\s*:\s*([^\r\n]+)/i.exec(txt);
    var queryTerms = (qMatch ? qMatch[1] : "").toLowerCase().match(/[a-z0-9_]+/g) || [];
    var docs = [];
    var lines = txt.split(/\r?\n/);
    for (var i = 0; i < lines.length; i++) {
      var m = /^doc\s+([a-zA-Z0-9_-]+)(?:\s*\[links:([^\]]*)\])?\s*:\s*(.+)$/i.exec(lines[i].trim());
      if (m) {
        var links = m[2] ? m[2].split(",").map(function (s) { return s.trim(); }).filter(Boolean) : [];
        var body = m[3];
        var toks = body.toLowerCase().match(/[a-z0-9_]+/g) || [];
        docs.push({ id: m[1], links: links, body: body, toks: toks, bm25: 0, ppr: 0, combined: 0 });
      }
    }
    if (!docs.length) return { queryTerms: queryTerms, ranked: [], avgLen: 0 };

    var totalLen = 0;
    var df = {};
    for (var d = 0; d < docs.length; d++) {
      totalLen += docs[d].toks.length;
      var seen = {};
      for (var t = 0; t < docs[d].toks.length; t++) {
        var tok = docs[d].toks[t];
        if (!seen[tok]) { seen[tok] = true; df[tok] = (df[tok] || 0) + 1; }
      }
    }
    var avgLen = totalLen / docs.length;
    var k1 = 1.2, b = 0.75;
    var maxBm25 = 0.0001;
    var docById = {};
    for (var i2 = 0; i2 < docs.length; i2++) {
      var doc = docs[i2];
      docById[doc.id] = doc;
      var tf = {};
      for (var j = 0; j < doc.toks.length; j++) tf[doc.toks[j]] = (tf[doc.toks[j]] || 0) + 1;
      var score = 0;
      for (var q = 0; q < queryTerms.length; q++) {
        var qt = queryTerms[q];
        var f = tf[qt] || 0;
        if (!f) continue;
        var n = df[qt] || 0;
        var idf = Math.log(1 + (docs.length - n + 0.5) / (n + 0.5));
        score += idf * ((f * (k1 + 1)) / (f + k1 * (1 - b + b * (doc.toks.length / Math.max(1, avgLen)))));
      }
      doc.bm25 = score;
      if (score > maxBm25) maxBm25 = score;
    }

    // 2-hop Personalized PageRank seeded from normalized BM25
    var alpha = 0.35;
    var rank = {};
    var sumSeed = 0;
    for (var s = 0; s < docs.length; s++) sumSeed += docs[s].bm25;
    for (var s2 = 0; s2 < docs.length; s2++) {
      var seed = sumSeed > 0 ? docs[s2].bm25 / sumSeed : 1 / docs.length;
      rank[docs[s2].id] = seed;
    }
    for (var hop = 0; hop < 2; hop++) {
      var next = {};
      for (var x = 0; x < docs.length; x++) {
        var seedX = sumSeed > 0 ? docs[x].bm25 / sumSeed : 1 / docs.length;
        next[docs[x].id] = alpha * seedX;
      }
      for (var y = 0; y < docs.length; y++) {
        var dy = docs[y];
        var validLinks = dy.links.filter(function (lid) { return Boolean(docById[lid]); });
        if (validLinks.length > 0) {
          var share = ((1 - alpha) * rank[dy.id]) / validLinks.length;
          for (var l = 0; l < validLinks.length; l++) next[validLinks[l]] += share;
        } else {
          next[dy.id] += (1 - alpha) * rank[dy.id];
        }
      }
      rank = next;
    }
    for (var z = 0; z < docs.length; z++) {
      docs[z].ppr = rank[docs[z].id] || 0;
      docs[z].combined = 0.65 * (docs[z].bm25 / maxBm25) + 0.35 * docs[z].ppr;
    }
    docs.sort(function (a, b2) { return b2.combined - a.combined; });
    return { queryTerms: queryTerms, ranked: docs, avgLen: avgLen };
  }

  function initGitCortex() {
    var inputEl = document.getElementById("gc-input");
    var reportEl = document.getElementById("gc-report");
    var stagesEl = document.getElementById("gc-stages");
    var receiptEl = document.getElementById("gc-receipt");
    var presetBtns = document.querySelectorAll("[data-gc-preset]");
    var runBtn = document.getElementById("gc-run-btn");
    if (!inputEl || !reportEl) return;

    var activeMode = "recall";

    function evaluate() {
      var txt = String(inputEl.value || "").slice(0, 25000);
      var payload = {};
      var stages = [];
      var pVal = "—", sVal = "—", gVal = "OK";

      if (activeMode === "recall") {
        var res = scoreBm25Ppr(txt);
        var top = res.ranked[0];
        pVal = top ? top.id : "none";
        sVal = top ? top.combined.toFixed(3) : "0.000";
        gVal = res.ranked.length + " docs";
        stages = res.ranked.slice(0, 6).map(function (d) {
          return {
            label: d.id + " (BM25=" + d.bm25.toFixed(2) + " · PPR=" + d.ppr.toFixed(2) + ")",
            value: "score " + d.combined.toFixed(3),
            alert: false
          };
        });
        payload = {
          engine: "git-cortex",
          mode: "fts5_bm25_2hop_ppr",
          db_mode: "?mode=ro",
          query_terms: res.queryTerms,
          results: res.ranked.map(function (d) {
            return {
              id: d.id,
              bm25: Number(d.bm25.toFixed(4)),
              ppr_2hop: Number(d.ppr.toFixed(4)),
              combined: Number(d.combined.toFixed(4)),
              links: d.links
            };
          })
        };
      } else if (activeMode === "retention") {
        var S = Math.max(0.1, parseKV(txt, "stability_days", 7.5));
        var t = Math.max(0, parseKV(txt, "elapsed_days", 3.0));
        var target = Math.min(0.99, Math.max(0.1, parseKV(txt, "target_retention", 0.7)));
        var gain = Math.max(1.05, parseKV(txt, "review_gain_factor", 1.85));
        var R = Math.exp(-t / S);
        var nextReviewDay = -S * Math.log(target);
        var postReviewS = S * gain;
        var curve = [0, 1, 3, 7, 14, 30].map(function (day) {
          return { day: day, retention: Number(Math.exp(-day / S).toFixed(4)) };
        });
        pVal = (R * 100).toFixed(1) + "%";
        sVal = nextReviewDay.toFixed(1) + " d";
        gVal = R >= target ? "IN_ZPD_KEEP" : "REVIEW_DUE";
        stages = curve.map(function (pt) {
          return { label: "Day +" + pt.day + " retention", value: (pt.retention * 100).toFixed(1) + "%", alert: pt.retention < target };
        });
        payload = {
          engine: "git-cortex",
          mode: "zpd_retention_curve",
          formula: "R = e^(-t/S)",
          stability_days: S,
          elapsed_days: t,
          current_retention: Number(R.toFixed(4)),
          review_due_day: Number(nextReviewDay.toFixed(2)),
          post_review_stability_days: Number(postReviewS.toFixed(2)),
          curve: curve,
          verdict: gVal
        };
      } else {
        var cap = Math.min(5, Math.max(3, Math.round(parseKV(txt, "focus_cap", 4))));
        var tasks = [];
        var lines = txt.split(/\r?\n/);
        for (var i = 0; i < lines.length; i++) {
          var m = /^task\s*:\s*\[([^\]]+)\]\s*(.+)$/i.exec(lines[i].trim());
          if (m) tasks.push({ meta: m[1].trim(), title: m[2].trim() });
        }
        var tunnel = tasks.slice(0, cap);
        var warm = tasks.slice(cap, cap + 3);
        var archive = tasks.slice(cap + 3);
        pVal = tunnel.length + "/" + cap;
        sVal = warm.length + " warm";
        gVal = tasks.length > cap ? "TUNNEL_BOUNDED" : "ALL_IN_FOCUS";
        stages = [
          { label: "Active Operad Tunnel (≤" + cap + ")", value: tunnel.length + " task(s)", alert: false },
          { label: "Warm Shelf", value: warm.length + " task(s)", alert: false },
          { label: "Cold Archive (deferred)", value: archive.length + " task(s)", alert: archive.length > 0 }
        ];
        payload = {
          engine: "git-cortex",
          mode: "cowan_operad_tunnel",
          focus_cap: cap,
          tunnel: tunnel,
          warm_shelf: warm,
          cold_archive: archive,
          verdict: gVal
        };
      }

      setKpi("gc-kpi-primary", pVal);
      setKpi("gc-kpi-secondary", sVal);
      setKpi("gc-kpi-gate", gVal);
      renderKvLines(stagesEl, stages);
      var outStr = JSON.stringify(payload, null, 2);
      reportEl.textContent = outStr;
      LS.renderReceipt(receiptEl, {
        engine: "git-cortex",
        version: "1.1.0",
        mode: activeMode,
        input: txt,
        output: outStr
      });
    }

    function selectMode(key) {
      activeMode = GC_PRESETS[key] ? key : "recall";
      inputEl.value = GC_PRESETS[activeMode];
      setActiveButtons(presetBtns, "data-gc-preset", activeMode);
      evaluate();
    }

    LS.initPresetHashSync(presetBtns, function (id) { selectMode(id); });
    if (runBtn) runBtn.addEventListener("click", evaluate);
    inputEl.addEventListener("input", evaluate);
    renderMcpSnippet("gc-mcp-config", "git-cortex", ["git-cortex", "mcp"]);

    LS.registerWebMcp({
      name: "run_git_cortex",
      description: "Run git-cortex v1.1.0 simulators: FTS5 BM25 + 2-hop PPR recall, retention curve, or Cowan 4±1 focus router.",
      inputSchema: { type: "object", properties: { mode: { type: "string" }, input: { type: "string" } } },
      execute: function (params) {
        if (params && params.mode && GC_PRESETS[params.mode]) activeMode = params.mode;
        if (params && typeof params.input === "string") inputEl.value = params.input.slice(0, 25000);
        setActiveButtons(presetBtns, "data-gc-preset", activeMode);
        evaluate();
        return { mode: activeMode, gate: document.getElementById("gc-kpi-gate").textContent };
      }
    });

    selectMode("recall");
  }

  /* ======================================================================
   * 21. pulse-spine v1.0.1 (WAL LSN, W3C traceparent, PII-Redacted DLQ)
   * ====================================================================== */
  var PS_PRESETS = {
    wal: "# SQLite WAL Frame Sequencer\ninitial_lsn: 100\nevent: topic=orders.created payload=order_8821\nevent: topic=ledger.debit payload=amt_4200\nevent: topic=notify.email payload=receipt_8821\nevent: topic=audit.seal payload=batch_19\ncheckpoint_threshold: 4",
    traceparent: "# W3C traceparent Validator & Span Correlator\ntraceparent: 00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01\nspan: gateway start_ms=0 dur_ms=14 status=OK\nspan: auth_verify start_ms=2 dur_ms=5 status=OK\nspan: wal_append start_ms=8 dur_ms=4 status=OK\nspan: sse_fanout start_ms=12 dur_ms=2 status=OK",
    dlq: "{\"id\":\"dlq-1\",\"ts\":\"2027-01-02T06:00:00Z\",\"error\":\"timeout\",\"email\":\"alice@example.org\",\"token\":\"Bearer eyJhbGciOiJIUzI1NiJ9.payload.sig\",\"api_key\":\"sk-live-1234567890abcdef1234567890\"}\n{\"id\":\"dlq-2\",\"ts\":\"2027-01-02T06:01:12Z\",\"error\":\"schema_422\",\"contact\":\"ops.team@corp.test\",\"ssn\":\"123-45-6789\",\"client_ip\":\"203.0.113.42\"}"
  };

  function redactPiiText(str) {
    var count = 0;
    var out = String(str || "")
      .replace(/Bearer\s+[A-Za-z0-9\-._~+/]+=*/gi, function () { count++; return "Bearer [REDACTED_TOKEN]"; })
      .replace(/\b(?:sk|pk|ghp|xoxb)-[A-Za-z0-9_-]{12,}\b/g, function () { count++; return "[REDACTED_API_KEY]"; })
      .replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, function () { count++; return "[REDACTED_EMAIL]"; })
      .replace(/\b\d{3}-\d{2}-\d{4}\b/g, function () { count++; return "[REDACTED_SSN]"; })
      .replace(/\b(?:\d{1,3}\.){3}\d{1,3}\b/g, function () { count++; return "[REDACTED_IP]"; });
    return { text: out, count: count };
  }

  function initPulseSpine() {
    var inputEl = document.getElementById("ps-input");
    var reportEl = document.getElementById("ps-report");
    var stagesEl = document.getElementById("ps-stages");
    var receiptEl = document.getElementById("ps-receipt");
    var presetBtns = document.querySelectorAll("[data-ps-preset]");
    var runBtn = document.getElementById("ps-run-btn");
    if (!inputEl || !reportEl) return;

    var activeMode = "wal";
    var checkpointCount = 0;

    function evaluate() {
      var txt = String(inputEl.value || "").slice(0, 25000);
      var payload = {};
      var stages = [];
      var pVal = "—", sVal = "—", gVal = "OK";

      if (activeMode === "wal") {
        var baseLsn = Math.round(parseKV(txt, "initial_lsn", 100));
        var thresh = Math.max(1, Math.round(parseKV(txt, "checkpoint_threshold", 4)));
        var lines = txt.split(/\r?\n/);
        var frames = [];
        var prevHash = "000000000000";
        var lsn = baseLsn;
        for (var i = 0; i < lines.length; i++) {
          var m = /^event\s*:\s*(.+)$/i.exec(lines[i].trim());
          if (m) {
            lsn += 1;
            var h = LS.sha256HexSync(prevHash + "|" + lsn + "|" + m[1]).slice(0, 12);
            frames.push({ lsn: lsn, body: m[1].trim(), prev_sha: prevHash, frame_sha: h });
            prevHash = h;
          }
        }
        var shouldCheckpoint = frames.length >= thresh;
        if (shouldCheckpoint) checkpointCount = Math.floor(frames.length / thresh);
        pVal = "LSN " + lsn;
        sVal = frames.length + " frames";
        gVal = shouldCheckpoint ? "CHECKPOINT_READY" : "WAL_APPENDED";
        stages = frames.slice(0, 6).map(function (f) {
          return { label: "LSN " + f.lsn + " · " + f.body, value: "sha:" + f.frame_sha, alert: false };
        });
        payload = {
          engine: "pulse-spine",
          license: "Apache-2.0",
          mode: "sqlite_wal_sequencer",
          base_lsn: baseLsn,
          head_lsn: lsn,
          monotonic: true,
          checkpoint_threshold: thresh,
          checkpoint_ready: shouldCheckpoint,
          frames: frames
        };
      } else if (activeMode === "traceparent") {
        var tp = parseStr(txt, "traceparent", "");
        var tpMatch = /^([0-9a-f]{2})-([0-9a-f]{32})-([0-9a-f]{16})-([0-9a-f]{2})$/.exec(tp);
        var valid = false;
        var version = "", traceId = "", parentId = "", flags = "", sampled = false;
        if (tpMatch) {
          version = tpMatch[1];
          traceId = tpMatch[2];
          parentId = tpMatch[3];
          flags = tpMatch[4];
          var allZeroTrace = /^0+$/.test(traceId);
          var allZeroParent = /^0+$/.test(parentId);
          valid = version === "00" && !allZeroTrace && !allZeroParent;
          sampled = (parseInt(flags, 16) & 1) === 1;
        }
        var spans = [];
        var maxEnd = 0;
        var lines2 = txt.split(/\r?\n/);
        for (var j = 0; j < lines2.length; j++) {
          var sm = /^span\s*:\s*([a-zA-Z0-9_-]+)\s+start_ms=([0-9.]+)\s+dur_ms=([0-9.]+)\s+status=([A-Z0-9_]+)$/i.exec(lines2[j].trim());
          if (sm) {
            var st = Number(sm[2]), dur = Number(sm[3]);
            if (st + dur > maxEnd) maxEnd = st + dur;
            spans.push({ name: sm[1], start_ms: st, dur_ms: dur, status: sm[4].toUpperCase(), trace_id: traceId || "invalid" });
          }
        }
        pVal = valid ? "VALID W3C" : "INVALID";
        sVal = maxEnd + " ms";
        gVal = valid ? (sampled ? "SAMPLED" : "NOT_SAMPLED") : "REJECT_HEADER";
        stages = [
          { label: "traceparent format", value: valid ? "v" + version + " · sampled=" + sampled : "MALFORMED", alert: !valid },
          { label: "Trace ID", value: traceId ? traceId.slice(0, 12) + "…" : "—", alert: !valid },
          { label: "Correlated spans", value: spans.length + " span(s) · " + maxEnd + " ms total", alert: false }
        ];
        payload = {
          engine: "pulse-spine",
          mode: "w3c_traceparent_correlator",
          traceparent: tp,
          valid: valid,
          version: version,
          trace_id: traceId,
          parent_id: parentId,
          flags: flags,
          sampled: sampled,
          total_duration_ms: maxEnd,
          spans: spans
        };
      } else {
        var rawLines = txt.split(/\r?\n/).filter(function (l) { return l.trim().length > 0; });
        var redactedRows = [];
        var totalRedactions = 0;
        var parseErrors = 0;
        for (var k = 0; k < rawLines.length; k++) {
          var red = redactPiiText(rawLines[k]);
          totalRedactions += red.count;
          try {
            redactedRows.push(JSON.parse(red.text));
          } catch (_err) {
            parseErrors += 1;
            redactedRows.push({ raw_redacted: red.text, parse_error: true });
          }
        }
        pVal = totalRedactions + " PII";
        sVal = redactedRows.length + " rows";
        gVal = parseErrors === 0 ? "DLQ_REDACTED_OK" : "PARTIAL_PARSE";
        stages = [
          { label: "JSONL records inspected", value: String(redactedRows.length), alert: false },
          { label: "PII secrets redacted", value: String(totalRedactions) + " hit(s)", alert: totalRedactions > 0 },
          { label: "JSON parse errors", value: String(parseErrors), alert: parseErrors > 0 }
        ];
        payload = {
          engine: "pulse-spine",
          mode: "pii_redacted_dlq_replay",
          records_inspected: redactedRows.length,
          redactions_applied: totalRedactions,
          parse_errors: parseErrors,
          replay_records: redactedRows
        };
      }

      setKpi("ps-kpi-primary", pVal);
      setKpi("ps-kpi-secondary", sVal);
      setKpi("ps-kpi-gate", gVal);
      renderKvLines(stagesEl, stages);
      var outStr = JSON.stringify(payload, null, 2);
      reportEl.textContent = outStr;
      LS.renderReceipt(receiptEl, {
        engine: "pulse-spine",
        version: "1.0.1",
        mode: activeMode,
        input: txt,
        output: outStr
      });
    }

    function selectMode(key) {
      activeMode = PS_PRESETS[key] ? key : "wal";
      inputEl.value = PS_PRESETS[activeMode];
      setActiveButtons(presetBtns, "data-ps-preset", activeMode);
      evaluate();
    }

    LS.initPresetHashSync(presetBtns, function (id) { selectMode(id); });
    if (runBtn) runBtn.addEventListener("click", evaluate);
    inputEl.addEventListener("input", evaluate);
    renderMcpSnippet("ps-mcp-config", "pulse-spine", ["pulse-spine-mcp"]);

    LS.registerWebMcp({
      name: "run_pulse_spine",
      description: "Run pulse-spine v1.0.1 WAL LSN sequencer, W3C traceparent validator, or PII-redacted DLQ inspector.",
      inputSchema: { type: "object", properties: { mode: { type: "string" }, input: { type: "string" } } },
      execute: function (params) {
        if (params && params.mode && PS_PRESETS[params.mode]) activeMode = params.mode;
        if (params && typeof params.input === "string") inputEl.value = params.input.slice(0, 25000);
        setActiveButtons(presetBtns, "data-ps-preset", activeMode);
        evaluate();
        return { mode: activeMode, gate: document.getElementById("ps-kpi-gate").textContent };
      }
    });

    selectMode("wal");
  }

  /* ======================================================================
   * 22. formal-verify (5-Engine Formal Verification Suite)
   * ====================================================================== */
  var FV_PRESETS = {
    trifecta_guard: "# trifecta-guard: Denning Lattice (U & S & E == 0) + Dinic Min-Cut\nuntrusted_input: true\nsecret_read: true\nexternal_egress: false\ndeclass_hmac_valid: true\nmincut_edges: 2\nshadowed_rules: 0",
    idemp_wcet: "# idemp-wcet: Band-Semigroup f(f(s)) = f(s) & Thompson-NFA WCET\nregex_pattern: ^(a+)+$\ninput_len: 32\nthompson_steps: 224\nfuel_limit_c: 8\nfuel_limit_b: 64\nidempotent_band: true",
    exact_lens: "# exact-lens: Z^8 SI Dimension Vector & Galois Lens Migration\nsi_lhs_mass_kg: 1\nsi_rhs_mass_kg: 1\nsi_lhs_time_s: -2\nsi_rhs_time_s: -2\nroundtrip_ulp_drift: 0\nresidual_sealed: true",
    witness_parity: "# witness-parity: Python vs Pure Safe Rust Bisimulation\npy_canon_sha256: 9f8a21c4\nrust_canon_sha256: 9f8a21c4\ntraps_checked: 16\nddmin_witness_tokens: 0\ntautological_assertions: 0",
    hermetic_atom: "# hermetic-atom: Merkle Bisect & POSIX AtomicTxn\nmerkle_events: 1024\nfirst_diff_byte: -1\nsame_st_dev: true\nfsync_dir_ok: true\nsha256_before_replace: true"
  };

  function initFormalVerify() {
    var inputEl = document.getElementById("fv-input");
    var reportEl = document.getElementById("fv-report");
    var stagesEl = document.getElementById("fv-stages");
    var receiptEl = document.getElementById("fv-receipt");
    var presetBtns = document.querySelectorAll("[data-fv-preset]");
    var runBtn = document.getElementById("fv-run-btn");
    if (!inputEl || !reportEl) return;

    var activeMode = "trifecta_guard";

    function evaluate() {
      var txt = String(inputEl.value || "").slice(0, 25000);
      var payload = {};
      var stages = [];
      var pVal = "—", sVal = "—", gVal = "WHITE";

      if (activeMode === "trifecta_guard") {
        var u = parseBool(txt, "untrusted_input", true);
        var s = parseBool(txt, "secret_read", true);
        var e = parseBool(txt, "external_egress", false);
        var hmac = parseBool(txt, "declass_hmac_valid", true);
        var cuts = parseKV(txt, "mincut_edges", 2);
        var shadows = parseKV(txt, "shadowed_rules", 0);
        var trifecta = u && s && e && !hmac;
        pVal = trifecta ? "TOP (LEAK)" : "EMPTY";
        sVal = cuts + " cuts / " + shadows + " sh";
        gVal = !trifecta && shadows === 0 ? "ZERO_TOP_WHITE" : "TRIFECTA_BLACK";
        stages = [
          { label: "Denning U ∩ S ∩ E", value: trifecta ? "VIOLATION (LEAK)" : "DISJOINT (∅)", alert: trifecta },
          { label: "HMAC declassification", value: hmac ? "VALID" : "UNVERIFIED", alert: !hmac },
          { label: "Dinic min-cut / shadows", value: cuts + " edges / " + shadows + " shadowed", alert: shadows > 0 }
        ];
        payload = { engine: "trifecta-guard", trifecta_top: trifecta, hmac_declass: hmac, dinic_mincut_edges: cuts, deontic_shadows: shadows, gate: gVal };
      } else if (activeMode === "idemp_wcet") {
        var nLen = parseKV(txt, "input_len", 32);
        var steps = parseKV(txt, "thompson_steps", 224);
        var c = parseKV(txt, "fuel_limit_c", 8);
        var b = parseKV(txt, "fuel_limit_b", 64);
        var idem = parseBool(txt, "idempotent_band", true);
        var budget = c * nLen + b;
        pVal = steps + " <= " + budget;
        sVal = idem ? "f(f(s))=f(s)" : "DRIFT";
        gVal = steps <= budget && idem ? "WCET_LINEAR_WHITE" : "SCHMITT_TRIP_BLACK";
        stages = [
          { label: "Thompson NFA steps", value: steps + " / budget " + budget, alert: steps > budget },
          { label: "Band semigroup idempotence", value: idem ? "VERIFIED" : "BROKEN", alert: !idem }
        ];
        payload = { engine: "idemp-wcet", thompson_steps: steps, linear_fuel_cap: budget, idempotent_band: idem, gate: gVal };
      } else if (activeMode === "exact_lens") {
        var mL = parseKV(txt, "si_lhs_mass_kg", 1);
        var mR = parseKV(txt, "si_rhs_mass_kg", 1);
        var tL = parseKV(txt, "si_lhs_time_s", -2);
        var tR = parseKV(txt, "si_rhs_time_s", -2);
        var ulp = parseKV(txt, "roundtrip_ulp_drift", 0);
        var sealed = parseBool(txt, "residual_sealed", true);
        var dimMatch = mL === mR && tL === tR;
        pVal = dimMatch ? "Z^8 EXACT" : "DIM_ERR";
        sVal = "ULP=" + ulp;
        gVal = dimMatch && ulp === 0 && sealed ? "BIJECTION_WHITE" : "LENS_DRIFT_BLACK";
        stages = [
          { label: "SI Z^8 exponent balance", value: dimMatch ? "EXACT MATCH" : "MISMATCH", alert: !dimMatch },
          { label: "Galois roundtrip ULP drift", value: String(ulp), alert: ulp !== 0 },
          { label: "Residual seal", value: sealed ? "SEALED" : "OPEN", alert: !sealed }
        ];
        payload = { engine: "exact-lens", si_balanced: dimMatch, roundtrip_ulp_drift: ulp, residual_sealed: sealed, gate: gVal };
      } else if (activeMode === "witness_parity") {
        var pySha = parseStr(txt, "py_canon_sha256", "9f8a21c4");
        var rsSha = parseStr(txt, "rust_canon_sha256", "9f8a21c4");
        var traps = parseKV(txt, "traps_checked", 16);
        var taut = parseKV(txt, "tautological_assertions", 0);
        var match = pySha === rsSha;
        pVal = match ? "1:1 BISIM" : "DIVERGED";
        sVal = traps + "t / " + taut + " dead";
        gVal = match && taut === 0 ? "BISIM_WHITE" : "PARITY_FAIL_BLACK";
        stages = [
          { label: "Py ↔ Rust canonical SHA", value: match ? pySha + " == " + rsSha : pySha + " != " + rsSha, alert: !match },
          { label: "Boundary traps checked", value: String(traps), alert: traps < 1 },
          { label: "Tautological assertions", value: String(taut), alert: taut > 0 }
        ];
        payload = { engine: "witness-parity", py_canon_sha256: pySha, rust_canon_sha256: rsSha, traps_checked: traps, tautological_assertions: taut, gate: gVal };
      } else {
        var events = Math.max(1, parseKV(txt, "merkle_events", 1024));
        var diffByte = parseKV(txt, "first_diff_byte", -1);
        var sameDev = parseBool(txt, "same_st_dev", true);
        var fsyncOk = parseBool(txt, "fsync_dir_ok", true);
        var shaOk = parseBool(txt, "sha256_before_replace", true);
        var hops = Math.ceil(Math.log2(events));
        var atomOk = sameDev && fsyncOk && shaOk;
        pVal = diffByte < 0 ? "0 diff (" + hops + "h)" : "byte@" + diffByte;
        sVal = atomOk ? "{S0, S1} OK" : "FS_HAZARD";
        gVal = diffByte < 0 && atomOk ? "HERMETIC_WHITE" : "DRIFT_BLACK";
        stages = [
          { label: "O(log N) Merkle bisection", value: hops + " hops (" + events + " events)", alert: diffByte >= 0 },
          { label: "First divergent byte", value: diffByte < 0 ? "NONE" : "offset " + diffByte, alert: diffByte >= 0 },
          { label: "Crash-only POSIX barrier", value: atomOk ? "SAFE" : "HAZARD", alert: !atomOk }
        ];
        payload = { engine: "hermetic-atom", merkle_events: events, bisect_hops: hops, first_diff_byte: diffByte, crash_only_safe: atomOk, gate: gVal };
      }

      setKpi("fv-kpi-primary", pVal);
      setKpi("fv-kpi-secondary", sVal);
      setKpi("fv-kpi-gate", gVal);
      renderKvLines(stagesEl, stages);
      var outStr = JSON.stringify(payload, null, 2);
      reportEl.textContent = outStr;
      LS.renderReceipt(receiptEl, {
        engine: "formal-verify",
        version: "1.0.0",
        mode: activeMode,
        input: txt,
        output: outStr
      });
    }

    function selectMode(key) {
      activeMode = FV_PRESETS[key] ? key : "trifecta_guard";
      inputEl.value = FV_PRESETS[activeMode];
      setActiveButtons(presetBtns, "data-fv-preset", activeMode);
      evaluate();
    }

    LS.initPresetHashSync(presetBtns, function (id) { selectMode(id); });
    if (runBtn) runBtn.addEventListener("click", evaluate);
    inputEl.addEventListener("input", evaluate);
    renderMcpSnippet("fv-mcp-config", "trifecta-guard", ["trifecta-guard-mcp"]);

    LS.registerWebMcp({
      name: "run_formal_verify",
      description: "Run the 5-engine formal-verify suite (trifecta-guard, idemp-wcet, exact-lens, witness-parity, hermetic-atom).",
      inputSchema: { type: "object", properties: { mode: { type: "string" }, input: { type: "string" } } },
      execute: function (params) {
        if (params && params.mode && FV_PRESETS[params.mode]) activeMode = params.mode;
        if (params && typeof params.input === "string") inputEl.value = params.input.slice(0, 25000);
        setActiveButtons(presetBtns, "data-fv-preset", activeMode);
        evaluate();
        return { mode: activeMode, gate: document.getElementById("fv-kpi-gate").textContent };
      }
    });

    selectMode("trifecta_guard");
  }

  /* ======================================================================
   * 23. probatio (11-Prover Deterministic Workbench)
   * ====================================================================== */
  var PROVERS = [
    { id: "pkg-probatio", version: "v0.3.0", license: "Apache-2.0", mcpArgs: ["pkg-probatio-mcp"], sample: "stratum_build: cmake>=3.28, rustc>=1.82\nstratum_host: libffi>=3.4\nstratum_run: python>=3.11\nmissing_symbols: 0\nanti_xz_ok: true" },
    { id: "code-probatio", version: "v0.1.0", license: "Apache-2.0", mcpArgs: ["code-probatio-mcp"], sample: "assertions: 42\ntautological: 0\nmutation_kill_pct: 91.5\nfalsifier_present: true" },
    { id: "custody-taint", version: "v0.1.0", license: "Apache-2.0", mcpArgs: ["custody-taint-mcp"], sample: "chain_hops: 4\ntainted_inputs: 1\nsanitized_at_boundary: true\nhash_chain_intact: true" },
    { id: "fault-trairupya", version: "v0.1.0", license: "Apache-2.0", mcpArgs: ["fault-trairupya-mcp"], sample: "run1: FAIL\nrun2: PASS\nnecessary_sign_isolated: true\ndouble_run_stable: false" },
    { id: "savi-evalue", version: "v0.1.0", license: "Apache-2.0", mcpArgs: ["savi-evalue-mcp"], sample: "e_value: 24.5\nalpha: 0.05\ntost_margin: 0.02\nobs_diff: 0.008" },
    { id: "stemma-evid", version: "v0.1.0", license: "Apache-2.0", mcpArgs: ["stemma-evid-mcp"], sample: "citation_hops: 2\nprimary_source_linked: true\nhearsay_laundering_risk: false\nmerkle_root_ok: true" },
    { id: "qualitas", version: "v0.3.0", license: "MIT", mcpArgs: ["qualitas-mcp"], sample: "usl: 10.5\nlsl: 9.5\nmean: 10.02\nstddev: 0.11\nwip: 6\nthroughput_per_day: 3.0" },
    { id: "skill-chaining", version: "v0.1.0", license: "MIT", mcpArgs: ["skill-chain-mcp"], sample: "edge: parse->lint\nedge: lint->verify\nedge: verify->seal\ngenerator_neq_critic: true" },
    { id: "verbwire", version: "v0.1.0", license: "Apache-2.0", mcpArgs: ["verbwire-mcp"], sample: "PASS pytest 42 passed in 0.84s\nWARN deprecation notice on legacy helper\nERR timeout contacting mock endpoint" },
    { id: "symlease", version: "v0.1.0", license: "Apache-2.0", mcpArgs: ["symlease-mcp"], sample: "agent_a: sig=sha_a1 body=sha_b1\nagent_b: sig=sha_a1 body=sha_b2\nssi_cycle_detected: false" },
    { id: "grayck", version: "v0.1.0", license: "Apache-2.0", mcpArgs: ["grayck-mcp"], sample: "rule: allow read if auth && !revoked\nrule: deny write if readonly\ngray_tokens: 0\nrobdd_partition_complete: true" }
  ];

  function evalProver(p, txt) {
    var stages = [];
    var payload = { prover: p.id, version: p.version, license: p.license, mcp_args: p.mcpArgs };
    var pVal = "PASS", sVal = "—", gVal = "WHITE";

    if (p.id === "pkg-probatio") {
      var miss = parseKV(txt, "missing_symbols", 0);
      var axz = parseBool(txt, "anti_xz_ok", true);
      pVal = miss + " missing";
      sVal = axz ? "ANTI-XZ OK" : "ALERT";
      gVal = miss === 0 && axz ? "CLOSURE_OK" : "SYMBOL_GAP";
      stages = [
        { label: "Symbol closure gaps", value: String(miss), alert: miss > 0 },
        { label: "Anti-XZ notary check", value: axz ? "CLEAN" : "FLAGGED", alert: !axz }
      ];
      payload.missing_symbols = miss; payload.anti_xz_ok = axz;
    } else if (p.id === "code-probatio") {
      var taut = parseKV(txt, "tautological", 0);
      var mut = parseKV(txt, "mutation_kill_pct", 91.5);
      var fals = parseBool(txt, "falsifier_present", true);
      pVal = mut.toFixed(1) + "% kill";
      sVal = taut + " taut";
      gVal = taut === 0 && fals && mut >= 80 ? "ORACLE_SOUND" : "WEAK_ORACLE";
      stages = [
        { label: "Mutation kill rate", value: mut.toFixed(1) + "%", alert: mut < 80 },
        { label: "Tautological assertions", value: String(taut), alert: taut > 0 },
        { label: "Falsifier present", value: fals ? "YES" : "NO", alert: !fals }
      ];
      payload.mutation_kill_pct = mut; payload.tautological = taut; payload.falsifier_present = fals;
    } else if (p.id === "custody-taint") {
      var san = parseBool(txt, "sanitized_at_boundary", true);
      var intact = parseBool(txt, "hash_chain_intact", true);
      var hops = parseKV(txt, "chain_hops", 4);
      pVal = hops + " hops";
      sVal = intact ? "INTACT" : "BROKEN";
      gVal = san && intact ? "CUSTODY_OK" : "TAINT_LEAK";
      stages = [
        { label: "Sanitized at boundary", value: san ? "YES" : "NO", alert: !san },
        { label: "Hash chain intact", value: intact ? "YES" : "NO", alert: !intact }
      ];
      payload.chain_hops = hops; payload.sanitized = san; payload.hash_chain_intact = intact;
    } else if (p.id === "fault-trairupya") {
      var r1 = parseStr(txt, "run1", "FAIL").toUpperCase();
      var r2 = parseStr(txt, "run2", "PASS").toUpperCase();
      var belnap = r1 === "PASS" && r2 === "PASS" ? "TRUE" : r1 === "FAIL" && r2 === "FAIL" ? "FALSE" : "BOTH (FLAKY)";
      pVal = belnap;
      sVal = r1 + " / " + r2;
      gVal = r1 === r2 ? "DETERMINISTIC" : "FLAKY_BILATTICE";
      stages = [
        { label: "Belnap-Dunn 4V state", value: belnap, alert: r1 !== r2 },
        { label: "Double-run consistency", value: r1 === r2 ? "MATCH" : "DIVERGED", alert: r1 !== r2 }
      ];
      payload.belnap_state = belnap; payload.run1 = r1; payload.run2 = r2;
    } else if (p.id === "savi-evalue") {
      var ev = parseKV(txt, "e_value", 24.5);
      var alpha = Math.max(0.0001, parseKV(txt, "alpha", 0.05));
      var thresh = 1 / alpha;
      var margin = parseKV(txt, "tost_margin", 0.02);
      var diff = Math.abs(parseKV(txt, "obs_diff", 0.008));
      pVal = "E=" + ev.toFixed(1);
      sVal = "1/α=" + thresh.toFixed(0);
      gVal = ev >= thresh && diff <= margin ? "ANYTIME_VALID" : "CONTINUE_SAMPLING";
      stages = [
        { label: "Ville supermartingale E >= 1/α", value: ev.toFixed(2) + " vs " + thresh.toFixed(2), alert: ev < thresh },
        { label: "TOST equivalence |Δ| <= margin", value: diff.toFixed(3) + " vs " + margin.toFixed(3), alert: diff > margin }
      ];
      payload.e_value = ev; payload.threshold = thresh; payload.tost_ok = diff <= margin;
    } else if (p.id === "stemma-evid") {
      var ch = parseKV(txt, "citation_hops", 2);
      var prim = parseBool(txt, "primary_source_linked", true);
      var hl = parseBool(txt, "hearsay_laundering_risk", false);
      var mOk = parseBool(txt, "merkle_root_ok", true);
      pVal = ch + " hops";
      sVal = prim ? "PRIMARY" : "SECONDARY";
      gVal = prim && !hl && mOk ? "PROVENANCE_OK" : "HEARSAY_WARN";
      stages = [
        { label: "Primary source linked", value: prim ? "YES" : "NO", alert: !prim },
        { label: "Hearsay laundering risk", value: hl ? "HIGH" : "NONE", alert: hl },
        { label: "Sparse Merkle citation", value: mOk ? "VALID" : "INVALID", alert: !mOk }
      ];
      payload.citation_hops = ch; payload.primary_linked = prim; payload.hearsay_risk = hl;
    } else if (p.id === "qualitas") {
      var usl = parseKV(txt, "usl", 10.5);
      var lsl = parseKV(txt, "lsl", 9.5);
      var mean = parseKV(txt, "mean", 10.02);
      var sd = Math.max(0.0001, parseKV(txt, "stddev", 0.11));
      var wip = parseKV(txt, "wip", 6);
      var thr = Math.max(0.0001, parseKV(txt, "throughput_per_day", 3.0));
      var cp = (usl - lsl) / (6 * sd);
      var cpk = Math.min((usl - mean) / (3 * sd), (mean - lsl) / (3 * sd));
      var leadDays = wip / thr;
      pVal = "Cpk " + cpk.toFixed(2);
      sVal = leadDays.toFixed(1) + "d lead";
      gVal = cpk >= 1.33 ? "CAPABLE" : "NEEDS_SPC_FIX";
      stages = [
        { label: "SPC Cp / Cpk", value: cp.toFixed(2) + " / " + cpk.toFixed(2), alert: cpk < 1.33 },
        { label: "Little's Law Lead Time (WIP/TH)", value: leadDays.toFixed(2) + " days", alert: false }
      ];
      payload.cp = Number(cp.toFixed(3)); payload.cpk = Number(cpk.toFixed(3)); payload.littles_lead_days = Number(leadDays.toFixed(2));
    } else if (p.id === "skill-chaining") {
      var edges = (txt.match(/edge\s*:/gi) || []).length;
      var genNeq = parseBool(txt, "generator_neq_critic", true);
      pVal = edges + " edges";
      sVal = genNeq ? "G!=C OK" : "SELF_CRITIC";
      gVal = edges > 0 && genNeq ? "DAG_VERIFIED" : "VERIFY_FAIL";
      stages = [
        { label: "Skill DAG edges", value: String(edges), alert: edges === 0 },
        { label: "Generator != Critic", value: genNeq ? "ENFORCED" : "VIOLATED", alert: !genNeq }
      ];
      payload.dag_edges = edges; payload.generator_neq_critic = genNeq;
    } else if (p.id === "verbwire") {
      var lines = txt.split(/\r?\n/).filter(function (l) { return l.trim().length > 0; });
      var frames = lines.map(function (line) {
        var u = line.trim().toUpperCase();
        if (u.indexOf("ERR") === 0) return "@@ERR " + LS.sha256HexSync(line).slice(0, 8);
        if (u.indexOf("WARN") === 0) return "@@WARN " + LS.sha256HexSync(line).slice(0, 8);
        return "@@OK " + LS.sha256HexSync(line).slice(0, 8);
      });
      var rawLen = Math.max(1, txt.length);
      var compLen = frames.join("\n").length;
      var saved = Math.max(0, Math.round(((rawLen - compLen) / rawLen) * 100));
      pVal = saved + "% saved";
      sVal = frames.length + " frames";
      gVal = "CPDLC_CAS";
      stages = frames.slice(0, 5).map(function (f, idx) {
        return { label: "Line " + (idx + 1), value: f, alert: f.indexOf("@@ERR") === 0 };
      });
      payload.frames = frames; payload.compression_pct = saved;
    } else if (p.id === "symlease") {
      var sigs = txt.match(/sig=[a-zA-Z0-9_]+/g) || [];
      var uniqueSigs = {};
      for (var s = 0; s < sigs.length; s++) uniqueSigs[sigs[s]] = true;
      var sameSig = Object.keys(uniqueSigs).length <= 1;
      var cycle = parseBool(txt, "ssi_cycle_detected", false);
      pVal = sameSig && !cycle ? "BODY_ONLY" : "CONFLICT";
      sVal = cycle ? "SSI CYCLE" : "NO CYCLE";
      gVal = sameSig && !cycle ? "PARALLEL_SAFE" : "SERIALIZE";
      stages = [
        { label: "Signature hash match", value: sameSig ? "BODY_ONLY_PARALLEL" : "SIG_CHANGED", alert: !sameSig },
        { label: "Cahill SSI rw-cycle", value: cycle ? "DETECTED" : "CLEAR", alert: cycle }
      ];
      payload.mode = pVal; payload.ssi_cycle = cycle;
    } else {
      var gray = parseKV(txt, "gray_tokens", 0);
      var complete = parseBool(txt, "robdd_partition_complete", true);
      pVal = gray + " gray";
      sVal = complete ? "PARTITION OK" : "GAP";
      gVal = gray === 0 && complete ? "ZERO_GRAY_WHITE" : "AMBIGUOUS";
      stages = [
        { label: "Gray/ambiguous tokens", value: String(gray), alert: gray > 0 },
        { label: "ROBDD 64-var partition", value: complete ? "COMPLETE" : "INCOMPLETE", alert: !complete }
      ];
      payload.gray_tokens = gray; payload.robdd_complete = complete;
    }

    payload.verdict = gVal;
    return { pVal: pVal, sVal: sVal, gVal: gVal, stages: stages, payload: payload };
  }

  function initProbatio() {
    var selectEl = document.getElementById("pb-select");
    var inputEl = document.getElementById("pb-input");
    var reportEl = document.getElementById("pb-report");
    var stagesEl = document.getElementById("pb-stages");
    var receiptEl = document.getElementById("pb-receipt");
    var pipEl = document.getElementById("pb-pip-cmd");
    var runBtn = document.getElementById("pb-run-btn");
    var gridBtns = document.querySelectorAll("[data-pb-prover]");
    if (!selectEl || !inputEl || !reportEl) return;

    function getProver(id) {
      for (var i = 0; i < PROVERS.length; i++) {
        if (PROVERS[i].id === id) return PROVERS[i];
      }
      return PROVERS[0];
    }

    function evaluate() {
      var p = getProver(selectEl.value);
      var txt = String(inputEl.value || "").slice(0, 25000);
      var res = evalProver(p, txt);
      setKpi("pb-kpi-primary", res.pVal);
      setKpi("pb-kpi-secondary", res.sVal);
      setKpi("pb-kpi-gate", res.gVal);
      renderKvLines(stagesEl, res.stages);
      var outStr = JSON.stringify(res.payload, null, 2);
      reportEl.textContent = outStr;
      if (pipEl) {
        pipEl.textContent = 'pip install "git+https://github.com/skupriienko/' + p.id + '.git"';
      }
      renderMcpSnippet("pb-mcp-config", p.id, p.mcpArgs);
      LS.renderReceipt(receiptEl, {
        engine: p.id,
        version: p.version,
        mode: "probatio-workbench",
        input: txt,
        output: outStr
      });
    }

    function selectProver(id) {
      var p = getProver(id);
      selectEl.value = p.id;
      inputEl.value = p.sample;
      setActiveButtons(gridBtns, "data-pb-prover", p.id);
      evaluate();
    }

    selectEl.addEventListener("change", function () { selectProver(selectEl.value); });
    for (var i = 0; i < gridBtns.length; i++) {
      (function (btn) {
        btn.addEventListener("click", function () {
          selectProver(btn.getAttribute("data-pb-prover") || "pkg-probatio");
        });
      })(gridBtns[i]);
    }
    if (runBtn) runBtn.addEventListener("click", evaluate);
    inputEl.addEventListener("input", evaluate);

    LS.registerWebMcp({
      name: "run_probatio",
      description: "Run any of the 11 deterministic provers in the probatio workbench (pkg-probatio through grayck).",
      inputSchema: { type: "object", properties: { prover: { type: "string" }, input: { type: "string" } } },
      execute: function (params) {
        if (params && params.prover) {
          var p = getProver(params.prover);
          selectEl.value = p.id;
          setActiveButtons(gridBtns, "data-pb-prover", p.id);
        }
        if (params && typeof params.input === "string") inputEl.value = params.input.slice(0, 25000);
        evaluate();
        return { prover: selectEl.value, gate: document.getElementById("pb-kpi-gate").textContent };
      }
    });

    selectProver("pkg-probatio");
  }

  function boot() {
    var page = document.body ? document.body.getAttribute("data-lab-page") : "";
    if (page === "lab-hub") initLabHub();
    else if (page === "causal-formal") initCausalFormal();
    else if (page === "git-cortex") initGitCortex();
    else if (page === "pulse-spine") initPulseSpine();
    else if (page === "formal-verify") initFormalVerify();
    else if (page === "probatio") initProbatio();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})(typeof window !== "undefined" ? window : globalThis);
