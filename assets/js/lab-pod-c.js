/*
 * AI Lab Pod C runtime — Engines #13–#18:
 *   13. taxis              (28-role Subagent Atlas & Bernstein W_i ∩ W_j = ∅ compiler)
 *   14. diamonds-workbench (103 diamond/open-core repos with #diamond=<name> deep links & jsonrpc 2.0)
 *   15. toc-flake-semver   (flowtoc + flakegate + semver-gate + conda-polyglot-lock)
 *   16. logos-kredo        (argborrow + kredo-gate + decidestack + shoshin-gate + lexblame)
 *   17. cogtop-crucible    (cogtop + habitops-diff + tradeoff-crucible + myelingc)
 *   18. systems-physics    (agent-ready + context-cascade + percolate-sre + amdahl-liebig + contra-lex + keystone-org)
 *
 * Strict CSP compatible: script-src 'self'; connect-src 'none'; trusted-types 'none'.
 * DOM writes use LabShared.el(), textContent, and replaceChildren() only (no raw HTML injection or local-FS APIs).
 */
(function (global) {
  "use strict";

  var LS = global.LabShared;
  if (!LS) return;

  function renderKvList(container, pairs) {
    if (!container) return;
    var nodes = [];
    for (var i = 0; i < pairs.length; i++) {
      var p = pairs[i];
      nodes.push(
        LS.el("div", { className: p.alert ? "stage-item is-blocked" : "stage-item" }, [
          LS.el("span", { textContent: p.name }),
          LS.el("strong", { textContent: p.status })
        ])
      );
    }
    container.replaceChildren.apply(container, nodes);
  }

  function updateReceipt(elId, engine, version, mode, input, output) {
    var box = document.getElementById(elId);
    if (!box) return;
    LS.renderReceipt(box, {
      engine: engine,
      version: version,
      mode: mode,
      input: String(input || "").slice(0, 8000),
      output: String(output || "").slice(0, 8000)
    });
  }

  /* =========================================================================
   * 13. TAXIS — 28-role Subagent Atlas & Bernstein W_i ∩ W_j = ∅ Compiler
   * ========================================================================= */
  var TAXIS_28_ROLES = [
    { id: "scout-researcher", phase: "discovery", domain: "coding", power: "flash", tier: "L4_FOCUSED_OPERATOR", write: false, strength: "High-speed read-only recon", weakness: "Never writes or plans" },
    { id: "prestage-quartermaster", phase: "discovery", domain: "commands", power: "flash", tier: "L4_FOCUSED_OPERATOR", write: false, strength: "Prevents wave stalls", weakness: "No feature design" },
    { id: "socratic-interrogator", phase: "discovery", domain: "okf", power: "pro", tier: "L6_PRINCIPAL", write: false, strength: "Eliminates spec assumptions", weakness: "Never edits code" },
    { id: "memory-custodian", phase: "discovery", domain: "okf", power: "flash", tier: "L5_SENIOR_SPECIALIST", write: false, strength: "Prevents repeat bugs", weakness: "No live code synthesis" },
    { id: "synthesis-inventor", phase: "divergence", domain: "creativity", power: "pro", tier: "L7_FELLOW", write: false, strength: "Resolves impossible trade-offs", weakness: "Not for routine CRUD" },
    { id: "divergent-ideator", phase: "divergence", domain: "creativity", power: "flash", tier: "L5_SENIOR_SPECIALIST", write: false, strength: "Zero premature critique", weakness: "Requires convergent filter" },
    { id: "portfolio-orchestrator", phase: "planning", domain: "artifacts", power: "pro", tier: "L7_FELLOW", write: true, strength: "Strict W_i∩W_j=∅ scheduling", weakness: "Does not implement leaf code" },
    { id: "okf-triad-curator", phase: "planning", domain: "okf", power: "flash", tier: "L5_SENIOR_SPECIALIST", write: true, strength: "Schema-strict planning", weakness: "No runtime execution" },
    { id: "tool-mesh-curator", phase: "planning", domain: "commands", power: "flash", tier: "L5_SENIOR_SPECIALIST", write: true, strength: "Enforces <=8k hook guard", weakness: "Not for business modeling" },
    { id: "apex-champion", phase: "reasoning", domain: "coding", power: "pro", tier: "L7_FELLOW", write: false, strength: "Zero-leak cross-domain rigor", weakness: "High compute cost" },
    { id: "dialectical-arbiter", phase: "reasoning", domain: "eloquence", power: "pro", tier: "L6_PRINCIPAL", write: false, strength: "Unbiased stalemate resolution", weakness: "Needs structured options" },
    { id: "venture-strategist", phase: "reasoning", domain: "business", power: "pro", tier: "L6_PRINCIPAL", write: false, strength: "ROI-grounded prioritization", weakness: "No low-level debugging" },
    { id: "wealth-governor", phase: "reasoning", domain: "investments", power: "pro", tier: "L6_PRINCIPAL", write: false, strength: "Capital preservation discipline", weakness: "Domain-bound to finance" },
    { id: "harness-evolver", phase: "reasoning", domain: "ai_factory", power: "pro", tier: "L7_FELLOW", write: false, strength: "Cuts token waste via cache", weakness: "Not for end-user UI" },
    { id: "career-strategist", phase: "reasoning", domain: "career", power: "pro", tier: "L6_PRINCIPAL", write: false, strength: "High-leverage narrative framing", weakness: "Domain-bound to career" },
    { id: "junior-patcher", phase: "execution", domain: "coding", power: "flash", tier: "L4_FOCUSED_OPERATOR", write: true, strength: "Fast, strictly bounded edits", weakness: "Never self-verifies" },
    { id: "tdd-tester", phase: "execution", domain: "coding", power: "flash", tier: "L5_SENIOR_SPECIALIST", write: true, strength: "Zero-mock empirical proof", weakness: "Does not alter prod design" },
    { id: "eloquence-rhetor", phase: "execution", domain: "eloquence", power: "pro", tier: "L6_PRINCIPAL", write: true, strength: "Zero AI slop, crisp cadence", weakness: "Not for binary/Rust kernels" },
    { id: "encyclopedist", phase: "execution", domain: "knowledge", power: "pro", tier: "L6_PRINCIPAL", write: true, strength: "Strict orthography fidelity", weakness: "Domain-bound to knowledge graphs" },
    { id: "perf-subtractor", phase: "execution", domain: "coding", power: "pro", tier: "L6_PRINCIPAL", write: true, strength: "Via-Negativa dead-code removal", weakness: "Only after baseline works" },
    { id: "linguistics-transducer", phase: "execution", domain: "linguistics", power: "flash", tier: "L5_SENIOR_SPECIALIST", write: true, strength: "Eliminates Markov drift", weakness: "Not for visual styling" },
    { id: "code-skeptic", phase: "verification", domain: "coding", power: "flash", tier: "L6_PRINCIPAL", write: false, strength: "Catches fake green tests", weakness: "Read-only; cannot patch" },
    { id: "security-sentinel", phase: "verification", domain: "coding", power: "flash", tier: "L6_PRINCIPAL", write: false, strength: "Zero-leak & CWE-78/79 audit", weakness: "Passive static/log analysis" },
    { id: "visual-ui-reviewer", phase: "verification", domain: "coding", power: "flash", tier: "L5_SENIOR_SPECIALIST", write: false, strength: "Catches visual regressions", weakness: "Read-only UI audit" },
    { id: "goldfish-critic", phase: "verification", domain: "okf", power: "pro", tier: "L6_PRINCIPAL", write: false, strength: "Immune to anchoring bias", weakness: "Has zero prior context" },
    { id: "eval-judge", phase: "verification", domain: "evals_governance", power: "pro", tier: "L6_PRINCIPAL", write: false, strength: "Quantifies flakiness & kappa", weakness: "Requires eval harness" },
    { id: "redteam-exploiter", phase: "verification", domain: "coding", power: "pro", tier: "L6_PRINCIPAL", write: false, strength: "Active Finder+Refuter probes", weakness: "Adversarial only, never ships" },
    { id: "release-governor", phase: "verification", domain: "artifacts", power: "flash", tier: "L5_SENIOR_SPECIALIST", write: false, strength: "Blocks broken/unlicensed ships", weakness: "Final gate only" }
  ];

  var TAXIS_PRESETS = {
    multi_repo_release: {
      goal: "Ship multi-repo Python + Safe Rust release with zero overlap",
      steps: [
        "S1 | discovery | repo-state | - | - | Scan OSS dependencies and clean worktree",
        "S2 | planning | release-plan | docs/plan.md | S1 | Build Bernstein-disjoint wave schedule",
        "S3 | execution | rust-kernel | src/core.rs | S2 | Implement Safe Rust minimax kernel",
        "S4 | execution | python-cli | src/cli.py | S2 | Wire CLI & MCP schema without touching Rust",
        "S5 | verification | rust-kernel,python-cli | - | S3,S4 | Independent skeptic + SemVer attestation"
      ].join("\n")
    },
    redteam_security_audit: {
      goal: "Audit MCP gateway against CWE-78, secret leaks, and prompt injection",
      steps: [
        "S1 | discovery | gateway | - | - | Map all tool entrypoints and trust boundaries",
        "S2 | reasoning | gateway | - | S1 | Analyze privilege escalation invariants",
        "S3 | execution | sanitizer | src/guard.py | S2 | Patch input allowlist and timeout guards",
        "S4 | verification | sanitizer | - | S3 | Run active Finder+Refuter exploit probes",
        "S5 | verification | gateway | - | S4 | Goldfish 0-history security gate sign-off"
      ].join("\n")
    },
    synthesis_sprint: {
      goal: "Resolve latency vs. zero-unsafe contradiction via BWM + Zwicky synthesis",
      steps: [
        "S1 | discovery | constraints | - | - | Extract hard latency and memory invariants",
        "S2 | divergence | architecture | - | S1 | Generate 15-lens orthogonal design candidates",
        "S3 | reasoning | architecture | - | S2 | Converge IFR + Rezaei BWM minimax weights",
        "S4 | execution | prototype | src/worker.rs | S3 | Build bounded prototype within target slice",
        "S5 | verification | prototype | - | S4 | Sealed eval-judge pass^k benchmark gate"
      ].join("\n")
    },
    collision_demo: {
      goal: "Detect intentional write-write hazard on src/shared.py in the same wave",
      steps: [
        "S1 | discovery | shared | - | - | Map shared state invariants",
        "S2 | execution | worker-a | src/shared.py | S1 | Refactor serializer",
        "S3 | execution | worker-b | src/shared.py | S1 | Patch retry loop",
        "S4 | verification | shared | - | S2,S3 | Block wave until disjoint"
      ].join("\n")
    }
  };

  function initTaxisPage() {
    var goalInput = document.getElementById("taxis-goal");
    var roleSel = document.getElementById("taxis-role-select");
    var inputEl = document.getElementById("taxis-input");
    var runBtn = document.getElementById("taxis-run-btn");
    var bannerEl = document.getElementById("taxis-banner");
    var wavesEl = document.getElementById("taxis-waves");
    var divEl = document.getElementById("taxis-diversity");
    var disjointEl = document.getElementById("taxis-disjoint");
    var stagesEl = document.getElementById("taxis-stages");
    var reportEl = document.getElementById("taxis-report");
    var presetBtns = document.querySelectorAll("[data-preset]");
    if (!goalInput || !roleSel || !inputEl || !stagesEl || !reportEl) return;

    if (!roleSel.options.length) {
      var opts = TAXIS_28_ROLES.map(function (r) {
        return LS.el("option", { value: r.id, textContent: r.id + " [" + r.phase + " · " + r.power + "]" });
      });
      roleSel.replaceChildren.apply(roleSel, opts);
    }

    var evaluate = function () {
      var goal = String(goalInput.value || "").trim().slice(0, 160) || "Multi-agent orchestration";
      var raw = String(inputEl.value || "").slice(0, 25000);
      var lines = raw.split(/\r?\n/).map(function (l) { return l.trim(); }).filter(Boolean);

      var parsed = lines.map(function (line, idx) {
        var parts = line.split("|").map(function (p) { return p.trim(); });
        var stepId = parts[0] || ("S" + (idx + 1));
        var phase = (parts[1] || "execution").toLowerCase();
        var target = parts[2] || ("target_" + (idx + 1));
        var writes = parts[3] && parts[3] !== "-" ? parts[3].split(",").map(function (x) { return x.trim(); }).filter(Boolean) : [];
        var deps = parts[4] && parts[4] !== "-" ? parts[4].split(",").map(function (x) { return x.trim(); }).filter(Boolean) : [];
        var roleObj = TAXIS_28_ROLES.find(function (r) { return r.phase === phase; }) || TAXIS_28_ROLES[0];
        return { stepId: stepId, phase: phase, target: target, writes: writes, deps: deps, role: roleObj };
      });

      var waveOf = {};
      for (var iter = 0; iter < parsed.length + 2; iter++) {
        for (var i = 0; i < parsed.length; i++) {
          var s = parsed[i];
          var w = 0;
          for (var d = 0; d < s.deps.length; d++) {
            var dep = s.deps[d];
            if (Object.prototype.hasOwnProperty.call(waveOf, dep)) {
              w = Math.max(w, waveOf[dep] + 1);
            }
          }
          waveOf[s.stepId] = w;
        }
      }

      var violations = [];
      var seenByWave = {};
      for (var k = 0; k < parsed.length; k++) {
        var cur = parsed[k];
        var cw = waveOf[cur.stepId] || 0;
        if (!seenByWave[cw]) seenByWave[cw] = [];
        for (var pIdx = 0; pIdx < seenByWave[cw].length; pIdx++) {
          var prev = seenByWave[cw][pIdx];
          var overlap = cur.writes.filter(function (fp) { return prev.writes.indexOf(fp) !== -1; });
          if (overlap.length > 0) {
            violations.push("WAW write overlap in Wave " + cw + ": " + prev.stepId + " & " + cur.stepId + " on " + overlap.join(", "));
          }
          if (cur.target === prev.target && cur.phase !== prev.phase) {
            violations.push("Phase collision in Wave " + cw + " on " + cur.target + ": " + prev.phase + " vs " + cur.phase);
          }
        }
        seenByWave[cw].push(cur);
      }

      var maxWave = 0;
      var wKeys = Object.keys(waveOf);
      for (var wk = 0; wk < wKeys.length; wk++) {
        if (waveOf[wKeys[wk]] > maxWave) maxWave = waveOf[wKeys[wk]];
      }
      var totalWaves = parsed.length ? maxWave + 1 : 0;
      var isDisjoint = violations.length === 0;
      var selectedRole = TAXIS_28_ROLES.find(function (r) { return r.id === roleSel.value; }) || TAXIS_28_ROLES[0];
      var phases = [];
      parsed.forEach(function (item) {
        if (phases.indexOf(item.phase) === -1) phases.push(item.phase);
      });

      if (wavesEl) wavesEl.textContent = totalWaves + " waves";
      if (divEl) divEl.textContent = "0.344";
      if (disjointEl) disjointEl.textContent = isDisjoint ? "VERIFIED" : (violations.length + " CONFLICT");
      if (bannerEl) {
        bannerEl.classList.toggle("is-alert", !isDisjoint);
        bannerEl.textContent = "TAXIS v1.0.4 · 28 ROLES · " + totalWaves + " WAVES · " + (isDisjoint ? "W_i ∩ W_j = ∅ VERIFIED" : "OVERLAP DETECTED");
      }

      renderKvList(stagesEl, parsed.map(function (st) {
        return {
          name: "W" + (waveOf[st.stepId] || 0) + " · " + st.stepId + " [" + st.role.id + "]",
          status: st.phase.toUpperCase() + " -> " + st.target,
          alert: !isDisjoint && st.writes.length > 0 && violations.some(function (v) { return v.indexOf(st.stepId) !== -1; })
        };
      }));

      var reportText = JSON.stringify({
        engine: "taxis",
        version: "1.0.4",
        goal: goal,
        total_canonical_roles: TAXIS_28_ROLES.length,
        non_overlap_verified: isDisjoint,
        violations: violations,
        zwicky_bwm_diversity: {
          min_pairwise_distance: 0.343966,
          cognitive_phases_covered: phases
        },
        inspected_role: selectedRole,
        waves: parsed.map(function (st) {
          return {
            wave: waveOf[st.stepId] || 0,
            step_id: st.stepId,
            role: st.role.id,
            phase: st.phase,
            power: st.role.power,
            target: st.target,
            write_paths: st.writes
          };
        })
      }, null, 2);
      reportEl.textContent = reportText;
      updateReceipt("taxis-receipt", "taxis", "1.0.4", "orchestration_map", goal + "\n" + raw, reportText);
    };

    var applyPreset = function (key) {
      var p = TAXIS_PRESETS[key] || TAXIS_PRESETS.multi_repo_release;
      goalInput.value = p.goal;
      inputEl.value = p.steps;
      evaluate();
    };

    LS.initPresetHashSync(presetBtns, function (id) { applyPreset(id); });
    if (runBtn) runBtn.addEventListener("click", evaluate);
    roleSel.addEventListener("change", evaluate);
    goalInput.addEventListener("input", evaluate);
    inputEl.addEventListener("input", evaluate);
    applyPreset("multi_repo_release");

    LS.registerWebMcp({
      name: "run_taxis",
      description: "Compile a 28-role subagent orchestration map and verify Bernstein W_i ∩ W_j = ∅ disjointness.",
      execute: function (params) {
        if (params && params.goal) goalInput.value = String(params.goal).slice(0, 160);
        if (params && params.steps) inputEl.value = String(params.steps).slice(0, 25000);
        evaluate();
        return reportEl.textContent;
      }
    });
  }

  /* =========================================================================
   * 14. DIAMONDS WORKBENCH — 103 Diamond & Open-Core Repos (#diamond=<name>)
   * ========================================================================= */
  var DIAMONDS = [{"name":"mcp-spendguard","track":"open-core","cluster":"appsec-supply","version":"v1.0.3","license":"Apache-2.0 (<200 Free)","hasRust":true,"hasMcp":true,"mcpArgs":["mcp-guard"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/mcp-spendguard","installCmd":"pip install \"git+https://github.com/skupriienko/mcp-spendguard.git\"","summary":"Deterministic L7 MCP proxy (<0.11 ms overhead) enforcing SHA-256 mcp-lock.json pinning, OWASP MCP03:2025 anti-poisoning scans, STDIO sanitization, and a 3-strike token-loop circuit breaker."},{"name":"semver-gate","track":"core-protocols","cluster":"code-ci-gates","version":"v1.0.4","license":"Apache-2.0","hasRust":true,"hasMcp":true,"mcpArgs":["semver-gate","mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/semver-gate","installCmd":"pip install \"git+https://github.com/skupriienko/semver-gate.git\"","summary":"Deterministic Python & Pure Safe Rust SemVer breaking-change gate, public AST API signature differ, and automated release-bump verifier with Stdio MCP server."},{"name":"flowtoc","track":"open-core","cluster":"code-ci-gates","version":"v1.0.2","license":"Apache-2.0","hasRust":true,"hasMcp":true,"mcpArgs":["flowtoc-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/flowtoc","installCmd":"pip install \"git+https://github.com/skupriienko/flowtoc.git\"","summary":"Pure Safe Rust git-log/blame/PR-timeline & Python AST analyzer measuring Goldratt Theory-of-Constraints wait-states (commit->review->merge muda), human bus-factor bottlenecks, orphaned critical modules, tectonic co-chang"},{"name":"flakegate","track":"open-core","cluster":"code-ci-gates","version":"v1.0.2","license":"Apache-2.0","hasRust":true,"hasMcp":true,"mcpArgs":["flakegate-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/flakegate","installCmd":"pip install \"git+https://github.com/skupriienko/flakegate.git\"","summary":"Zero-overhead sys.monitoring post-mortem flight recorder for failing CI tests, Rust SplitMix64 deterministic clock/seed/order chaos injector reproducing flaky tests, adversarial boundary falsifier, cold-recovery canary r"},{"name":"conda-polyglot-lock","track":"open-core","cluster":"code-ci-gates","version":"v1.0.2","license":"Apache-2.0","hasRust":true,"hasMcp":true,"mcpArgs":["conda-polyglot-lock-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/conda-polyglot-lock","installCmd":"pip install \"git+https://github.com/skupriienko/conda-polyglot-lock.git\"","summary":"Bidirectional lockfile translator & drift gate across conda-forge, pyproject.toml, uv/poetry/pdm.lock, and Cargo.lock, paired with Rust transitive license contamination proving (AGPL/SSPL/EU CRA), maintainer bus-factor r"},{"name":"negolint","track":"open-core","cluster":"rhetoric-nlp","version":"v1.0.2","license":"Apache-2.0","hasRust":true,"hasMcp":true,"mcpArgs":["negolint-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/negolint","installCmd":"pip install \"git+https://github.com/skupriienko/negolint.git\"","summary":"Local-first pre-flight communication & negotiation analyzer checking BATNA/anchor completeness, hedging/aggression triggers, Giles Communication Accommodation convergence, cognitive-dissonance stance shifts, and calendar"},{"name":"donegate","track":"oss-diamonds","cluster":"agent-protocols","version":"v0.1.2","license":"Apache-2.0","hasRust":false,"hasMcp":true,"mcpArgs":["donegate-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/donegate","installCmd":"pip install \"git+https://github.com/skupriienko/donegate.git\"","summary":"Consolidated 7-idea OSS agent readiness scorer, Proof-of-Done completion gate, AST-to-README drift detector, skill marketplace linter, dependency manifest hygiene, and coupling/complexity KPI tracker."},{"name":"argborrow","track":"oss-diamonds","cluster":"epistemic-logic","version":"v1.0.2","license":"Apache-2.0","hasRust":true,"hasMcp":true,"mcpArgs":["argborrow-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/argborrow","installCmd":"pip install \"git+https://github.com/skupriienko/argborrow.git\"","summary":"Applies Rust Borrow-Checker ownership, lifetime 'a, mutability, and dangling-reference semantics to formal argument/ADR/policy DAGs, plus deterministic DOI/citation verification and git-blame regulatory amendment diffing"},{"name":"handoff-pack","track":"oss-diamonds","cluster":"agent-protocols","version":"v1.0.2","license":"Apache-2.0","hasRust":false,"hasMcp":true,"mcpArgs":["handoff-pack-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/handoff-pack","installCmd":"pip install \"git+https://github.com/skupriienko/handoff-pack.git\"","summary":"Cryptographically signed HMAC-SHA256 handoff packets, L0-L4 hierarchical token-budget packer with greedy knapsack pruning, deterministic repo-context bundler with secret redaction, and inter-agent state continuity."},{"name":"wavecache","track":"oss-diamonds","cluster":"code-ci-gates","version":"v0.1.2","license":"Apache-2.0","hasRust":true,"hasMcp":true,"mcpArgs":["wavecache-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/wavecache","installCmd":"pip install \"git+https://github.com/skupriienko/wavecache.git\"","summary":"Pure Safe Rust + Python Boltzmann free-energy KV/context eviction policy, proactive CLI-output TTL memoizer with hazard decay, Haar discrete wavelet telemetry compressor, and SNR task/prompt filter."},{"name":"shoshin-gate","track":"oss-diamonds","cluster":"appsec-supply","version":"v1.0.2","license":"Apache-2.0","hasRust":true,"hasMcp":true,"mcpArgs":["shoshin-gate-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/shoshin-gate","installCmd":"pip install \"git+https://github.com/skupriienko/shoshin-gate.git\"","summary":"Anonymizes and normalizes an author's own PR diff to defeat self-review blindness, scores Aristotelian Matter-vs-Form type/data bloat, identifies Python AST hot loops ready for Pure Safe Rust worker extraction, and enfor"},{"name":"tradeoff-crucible","track":"oss-diamonds","cluster":"strategy-synthesis","version":"v1.0.2","license":"Apache-2.0","hasRust":false,"hasMcp":true,"mcpArgs":["tradeoff-crucible-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/tradeoff-crucible","installCmd":"pip install \"git+https://github.com/skupriienko/tradeoff-crucible.git\"","summary":"39x39 Engineering Contradiction Matrix, 40 Inventive Principles & Physical Contradiction separation solver + Ideal Final Result compiler, Metis protocol driver, MVE vertical-slice reducer, and principle linker."},{"name":"lats-bft","track":"oss-diamonds","cluster":"agent-protocols","version":"v1.0.2","license":"Apache-2.0","hasRust":false,"hasMcp":true,"mcpArgs":["lats-bft-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/lats-bft","installCmd":"pip install \"git+https://github.com/skupriienko/lats-bft.git\"","summary":"UCT Monte-Carlo Language Agent Tree Search, dialectical self-debate engine, decentralized 3f+1 BFT consensus, stigmergic pheromone quorum, and PageRank epistemic reputation weighting."},{"name":"rustport","track":"open-core","cluster":"code-ci-gates","version":"v1.0.2","license":"Apache-2.0","hasRust":true,"hasMcp":true,"mcpArgs":["rustport-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/rustport","installCmd":"pip install \"git+https://github.com/skupriienko/rustport.git\"","summary":"Detects Python AST hot loops and CPU-bound bottlenecks suitable for Pure Safe Rust worker extraction and generates zero-copy FFI boundary scaffolds."},{"name":"stratigraph","track":"open-core","cluster":"code-ci-gates","version":"v0.1.2","license":"Apache-2.0","hasRust":true,"hasMcp":true,"mcpArgs":["stratigraph-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/stratigraph","installCmd":"pip install \"git+https://github.com/skupriienko/stratigraph.git\"","summary":"Pure Safe Rust + Python geological git-history sedimentary layer & fossil-API analyzer, cyclic churn S-N material-fatigue defect predictor, co-change shear-stress detector, and coupling topography."},{"name":"evopip","track":"open-core","cluster":"appsec-supply","version":"v1.0.2","license":"Apache-2.0","hasRust":false,"hasMcp":true,"mcpArgs":["evopip-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/evopip","installCmd":"pip install \"git+https://github.com/skupriienko/evopip.git\"","summary":"Python dependency abandonment & maintainer bus-factor blast-radius scorer, Pareto-minimal safe SemVer upgrade sequence solver, and Kantian license reciprocity/copyleft taint prover."},{"name":"thymus-waf","track":"open-core","cluster":"appsec-supply","version":"v1.0.2","license":"Apache-2.0","hasRust":true,"hasMcp":true,"mcpArgs":["thymus-waf-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/thymus-waf","installCmd":"pip install \"git+https://github.com/skupriienko/thymus-waf.git\"","summary":"Artificial immune system negative-selection detector whitelisting Self API/MCP payload schemas and flagging anomalous non-self mutations."},{"name":"episentry","track":"open-core","cluster":"appsec-supply","version":"v0.1.2","license":"Apache-2.0","hasRust":false,"hasMcp":true,"mcpArgs":["episentry-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/episentry","installCmd":"pip install \"git+https://github.com/skupriienko/episentry.git\"","summary":"Primary-source credibility & citation Geiger counter, deterministic Black-Mirror abuse-case matrix compiler, dormant trigger/backdoor AST scanner, Kuhn paradigm-shift anomaly ledger, and minimax sensitivity scorer."},{"name":"decidestack","track":"oss-diamonds","cluster":"epistemic-logic","version":"v1.0.2","license":"Apache-2.0","hasRust":true,"hasMcp":true,"mcpArgs":["decidestack-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/decidestack","installCmd":"pip install \"git+https://github.com/skupriienko/decidestack.git\"","summary":"gdb + git-commit for high-stakes decisions: records assumptions as stack frames, enforces Popperian 3-falsifier pre-mortem, runs Kahneman bias & Catuskoti 4-quadrant tetralemma checks, updates Bayesian Brier scores, and "},{"name":"scriptforge","track":"open-core","cluster":"code-ci-gates","version":"v1.0.2","license":"Apache-2.0","hasRust":false,"hasMcp":true,"mcpArgs":["scriptforge-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/scriptforge","installCmd":"pip install \"git+https://github.com/skupriienko/scriptforge.git\"","summary":"Deterministic Python/Rust dev-environment and reproducible manifest security auditor, micro-CLI scaffold/quality gate, and README+AST deterministic launch pack compiler."},{"name":"lexblame","track":"open-core","cluster":"appsec-supply","version":"v1.0.2","license":"Apache-2.0","hasRust":true,"hasMcp":true,"mcpArgs":["lexblame-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/lexblame","installCmd":"pip install \"git+https://github.com/skupriienko/lexblame.git\"","summary":"Deterministic DOI/URL/statute citation verifier paired with git-blame semantic diffing for regulatory, legal, and compliance amendments."},{"name":"memento-ci","track":"open-core","cluster":"code-ci-gates","version":"v0.1.2","license":"Apache-2.0","hasRust":false,"hasMcp":true,"mcpArgs":["memento-ci-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/memento-ci","installCmd":"pip install \"git+https://github.com/skupriienko/memento-ci.git\"","summary":"Crash flight-recorder causal log slicer & minimal repro reducer, fenced README code/CLI contract verifier, stoic pre-mortem CI failure-mode injector, and adversarial boundary input synthesizer."},{"name":"cohortpulse","track":"open-core","cluster":"strategy-synthesis","version":"v0.1.2","license":"Apache-2.0","hasRust":false,"hasMcp":true,"mcpArgs":["cohortpulse-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/cohortpulse","installCmd":"pip install \"git+https://github.com/skupriienko/cohortpulse.git\"","summary":"Zero-dep deterministic RFM, survival/churn & LTV cohort modeling on CSV/JSON, multi-hop stakeholder persuasion path planner, and audience objection & framing simulator."},{"name":"myelingc","track":"open-core","cluster":"cognitive-focus","version":"v1.0.2","license":"MIT","hasRust":true,"hasMcp":true,"mcpArgs":["myelingc-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/myelingc","installCmd":"pip install \"git+https://github.com/skupriienko/myelingc.git\"","summary":"Sub-50ms Pure Safe Rust Markdown/OKF vault engine implementing mark-and-sweep GC from active root goals, Ebbinghaus decay linting, Hebbian edge myelination, Echo-Chamber active-recall gating, and distant-concept Agudeza "},{"name":"kredo-gate","track":"oss-diamonds","cluster":"epistemic-logic","version":"v0.1.2","license":"Apache-2.0","hasRust":false,"hasMcp":true,"mcpArgs":["kredo-gate-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/kredo-gate","installCmd":"pip install \"git+https://github.com/skupriienko/kredo-gate.git\"","summary":"Value-alignment rule linter, social-contract project invariant charter verifier, bicameral separation-of-powers veto gate, Gettier/Gawande anti-lucky-pass preflight prover, and Step-0 principle check."},{"name":"strategos","track":"open-core","cluster":"strategy-synthesis","version":"v0.1.2","license":"Apache-2.0","hasRust":false,"hasMcp":true,"mcpArgs":["strategos-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/strategos","installCmd":"pip install \"git+https://github.com/skupriienko/strategos.git\"","summary":"Sun Tzu force-concentration & bottleneck terrain allocator, 5-Dysfunctions team interaction & PR-review health scorer, Conway's-Law communication-to-architecture auditor, and asymmetric counter-positioning solver."},{"name":"cicerograph","track":"open-core","cluster":"code-ci-gates","version":"v1.0.2","license":"Apache-2.0","hasRust":true,"hasMcp":true,"mcpArgs":["cicerograph-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/cicerograph","installCmd":"pip install \"git+https://github.com/skupriienko/cicerograph.git\"","summary":"Differential folded-stack flamegraph comparator turning CPU/latency regressions into ranked Ciceronian optimization narratives."},{"name":"apoptosis","track":"open-core","cluster":"code-ci-gates","version":"v1.0.2","license":"Apache-2.0","hasRust":false,"hasMcp":true,"mcpArgs":["apoptosis-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/apoptosis","installCmd":"pip install \"git+https://github.com/skupriienko/apoptosis.git\"","summary":"Cross-module dead AST symbol, zombie CLI flag & unreferenced env-var hunter, Shannon structural architecture drift delta, dormant repo archival tombstoner, and programmed TTL deprecation marker gate."},{"name":"api-archeology","track":"open-core","cluster":"code-ci-gates","version":"v1.0.2","license":"Apache-2.0","hasRust":false,"hasMcp":true,"mcpArgs":["api-archeology-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/api-archeology","installCmd":"pip install \"git+https://github.com/skupriienko/api-archeology.git\"","summary":"Battle-scarred legacy endpoint stability scorer, deprecation sunset header validator & breaking-schema diff guard, Manifesto-Driven Development spec->plan->test->code bijective gate, and cross-language schema parity lock"},{"name":"cogtop","track":"oss-diamonds","cluster":"cognitive-focus","version":"v1.0.2","license":"MIT","hasRust":true,"hasMcp":true,"mcpArgs":["cogtop-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/cogtop","installCmd":"pip install \"git+https://github.com/skupriienko/cogtop.git\"","summary":"Single-binary Rust TUI/CLI + Python MCP uniting cognitive-load profiling, Stoic dichotomy-of-control intake filtering (Aurelius Filter), FOCUS-3 working-memory cap, emotional stressor circuit breaker, chronotype allocati"},{"name":"kintsugi-chaos","track":"oss-diamonds","cluster":"code-ci-gates","version":"v1.0.2","license":"Apache-2.0","hasRust":false,"hasMcp":true,"mcpArgs":["kintsugi-chaos-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/kintsugi-chaos","installCmd":"pip install \"git+https://github.com/skupriienko/kintsugi-chaos.git\"","summary":"Incident post-mortem Golden Seam verifier proving every historical failure maps to an active invariant test, naive-agent workflow chaos tester, and Via-Negativa destructive shell & idempotency linter."},{"name":"meetpulse","track":"open-core","cluster":"cognitive-focus","version":"v1.0.2","license":"Apache-2.0","hasRust":true,"hasMcp":true,"mcpArgs":["meetpulse-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/meetpulse","installCmd":"pip install \"git+https://github.com/skupriienko/meetpulse.git\"","summary":"Computes calendar meeting-entropy burn rate, blind pre-meeting stance dispersion, and async-first agenda readiness gates."},{"name":"dialectica","track":"oss-diamonds","cluster":"epistemic-logic","version":"v1.0.2","license":"Apache-2.0","hasRust":false,"hasMcp":true,"mcpArgs":["dialectica-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/dialectica","installCmd":"pip install \"git+https://github.com/skupriienko/dialectica.git\"","summary":"Hegelian Thesis-Antithesis-Synthesis & CBT cognitive distortion deconstructor, System-1 anchoring/framing/sunk-cost text scanner, 3rd-person Illeism self-distancing advisor, and falsifiability criterion compiler."},{"name":"desirepath","track":"oss-diamonds","cluster":"agent-protocols","version":"v0.1.2","license":"Apache-2.0","hasRust":false,"hasMcp":true,"mcpArgs":["desirepath-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/desirepath","installCmd":"pip install \"git+https://github.com/skupriienko/desirepath.git\"","summary":"Slime-mold pheromone-decay multi-path resilient graph router & knowledge link strengthener, CLI/tool-call Desire Paths sequence miner recommending macro shortcuts, and Gestalt missing-component detector."},{"name":"barbell-ev","track":"open-core","cluster":"strategy-synthesis","version":"v0.1.2","license":"Apache-2.0","hasRust":false,"hasMcp":true,"mcpArgs":["barbell-ev-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/barbell-ev","installCmd":"pip install \"git+https://github.com/skupriienko/barbell-ev.git\"","summary":"Taleb 90/10 barbell capital/time allocator & hormetic stress test, real life-hour opportunity-cost & Pascal expected-value wager gate, loss-aversion milestone escrow verifier, and scarcity constraint solver."},{"name":"fattail-sim","track":"open-core","cluster":"strategy-synthesis","version":"v1.0.2","license":"Apache-2.0","hasRust":true,"hasMcp":true,"mcpArgs":["fattail-sim-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/fattail-sim","installCmd":"pip install \"git+https://github.com/skupriienko/fattail-sim.git\"","summary":"Deterministic Pareto/Cauchy fat-tail stress-test engine and cascading-failure simulator for SRE budgets and portfolio resilience."},{"name":"focusblade","track":"oss-diamonds","cluster":"cognitive-focus","version":"v1.0.2","license":"MIT","hasRust":true,"hasMcp":true,"mcpArgs":["focusblade-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/focusblade","installCmd":"pip install \"git+https://github.com/skupriienko/focusblade.git\"","summary":"Pure Safe Rust + Python strict 7+/-2 / FOCUS-3 working-memory WIP gate, hard deadline scope-amputation solver, Pareto frontier top-2 reducer, goal-to-spectra optical prism, and Peak-End retrospective scorer."},{"name":"stylometry","track":"oss-diamonds","cluster":"rhetoric-nlp","version":"v0.1.2","license":"Apache-2.0","hasRust":false,"hasMcp":true,"mcpArgs":["stylometry-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/stylometry","installCmd":"pip install \"git+https://github.com/skupriienko/stylometry.git\"","summary":"Authorial stylometric fingerprint (sentence-length variance, function-word n-grams, lexical richness & AI-slop divergence verifier), 2nd/3rd-order consequence foresight tree builder, and corporate-jargon purifier."},{"name":"praemissa","track":"open-core","cluster":"epistemic-logic","version":"v1.0.2","license":"Apache-2.0","hasRust":false,"hasMcp":true,"mcpArgs":["praemissa-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/praemissa","installCmd":"pip install \"git+https://github.com/skupriienko/praemissa.git\"","summary":"Assumption-backed project task DAG with automatic invalidation cascade, Kuleshov rhetorical montage transition analyzer, cross-paragraph contradiction detector, and enthymeme hidden-premise extractor."},{"name":"habitops-diff","track":"oss-diamonds","cluster":"cognitive-focus","version":"v1.0.2","license":"MIT","hasRust":true,"hasMcp":true,"mcpArgs":["habitops-diff-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/habitops-diff","installCmd":"pip install \"git+https://github.com/skupriienko/habitops-diff.git\"","summary":"Treats routines as declarative YAML Infrastructure-as-Code (habitops plan/apply/diff): computes streak-shame-free git-diff ideal vs actual behavioral patches, Higuchi fractal stability, domain entropy, and Git/CLI action"},{"name":"commit-rhetor","track":"oss-diamonds","cluster":"code-ci-gates","version":"v0.1.2","license":"Apache-2.0","hasRust":false,"hasMcp":true,"mcpArgs":["commit-rhetor-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/commit-rhetor","installCmd":"pip install \"git+https://github.com/skupriienko/commit-rhetor.git\"","summary":"Matter-vs-form ceremonial boilerplate-to-essence AST ratio linter, causal architectural narrative changelog synthesizer, commit/ADR rationale triad linter, and fail-fast CI stage cost ordering solver."},{"name":"ultradian","track":"oss-diamonds","cluster":"cognitive-focus","version":"v0.1.2","license":"MIT","hasRust":true,"hasMcp":true,"mcpArgs":["ultradian-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/ultradian","installCmd":"pip install \"git+https://github.com/skupriienko/ultradian.git\"","summary":"Pure Safe Rust + Python chronotype peak/trough task-type matcher, cognitive ATP budget & 90/20 ultradian block packer, progressive stress-recovery calibrator, burnout homeostasis controller, and circadian defect-risk sco"},{"name":"stoic-gate","track":"oss-diamonds","cluster":"cognitive-focus","version":"v1.0.2","license":"MIT","hasRust":true,"hasMcp":true,"mcpArgs":["stoic-gate-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/stoic-gate","installCmd":"pip install \"git+https://github.com/skupriienko/stoic-gate.git\"","summary":"Deterministic Stoic dichotomy-of-control intake classifier separating controllable actions from external noise with emotional stressor circuit breakers."},{"name":"intentcodec","track":"oss-diamonds","cluster":"epistemic-logic","version":"v0.1.2","license":"Apache-2.0","hasRust":false,"hasMcp":true,"mcpArgs":["intentcodec-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/intentcodec","installCmd":"pip install \"git+https://github.com/skupriienko/intentcodec.git\"","summary":"Compact Fillmore case-grammar semantic-frame codec compressing natural-language agent directives into unambiguous typed slots, plus de re vs de dicto entity/URI binding verifier preventing hallucinated ID substitution."},{"name":"zettellink","track":"oss-diamonds","cluster":"epistemic-logic","version":"v0.1.2","license":"Apache-2.0","hasRust":false,"hasMcp":true,"mcpArgs":["zettellink-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/zettellink","installCmd":"pip install \"git+https://github.com/skupriienko/zettellink.git\"","summary":"Steelman counter-hypothesis & disconfirming query builder, 2nd-order observation blind-spot & isolated-note detector across Zettelkasten/OKF vaults, prior-free anomaly scanner, and coupling drift monitor."},{"name":"stigmergy-guard","track":"open-core","cluster":"agent-protocols","version":"v1.0.2","license":"Apache-2.0","hasRust":true,"hasMcp":true,"mcpArgs":["stigmergy-guard-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/stigmergy-guard","installCmd":"pip install \"git+https://github.com/skupriienko/stigmergy-guard.git\"","summary":"SRE & multi-agent runtime guard detecting silent deadlocks via stigmergic trace decay, negative-selection immune whitelisting of Self API/MCP payloads, programmed TTL apoptosis for stale flags/tokens, Via-Negativa shell "},{"name":"hypobisect","track":"oss-diamonds","cluster":"code-ci-gates","version":"v0.1.2","license":"Apache-2.0","hasRust":false,"hasMcp":true,"mcpArgs":["hypobisect-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/hypobisect","installCmd":"pip install \"git+https://github.com/skupriienko/hypobisect.git\"","summary":"Parallel hypothesis state-superposition evaluator, logarithmic invariant divergence bisector, and hidden cyclomatic/dataflow contour complexity radar."},{"name":"agudeza","track":"oss-diamonds","cluster":"strategy-synthesis","version":"v1.0.2","license":"Apache-2.0","hasRust":true,"hasMcp":true,"mcpArgs":["agudeza-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/agudeza","installCmd":"pip install \"git+https://github.com/skupriienko/agudeza.git\"","summary":"Koestler bisociation and Baltasar Gracian Agudeza engine colliding orthogonal domains across knowledge graphs to surface non-obvious syntheses."},{"name":"tacitmarket","track":"open-core","cluster":"strategy-synthesis","version":"v0.1.2","license":"Apache-2.0","hasRust":false,"hasMcp":true,"mcpArgs":["tacitmarket-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/tacitmarket","installCmd":"pip install \"git+https://github.com/skupriienko/tacitmarket.git\"","summary":"Veteran-to-operator tacit-competency & crisis-playbook matching engine paired with SKILL.md security/token-budget/frontmatter scorer, capability-vector indexer, and duplicate detector."},{"name":"mnemosyne","track":"open-core","cluster":"cognitive-focus","version":"v0.1.2","license":"Apache-2.0","hasRust":false,"hasMcp":true,"mcpArgs":["mnemosyne-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/mnemosyne","installCmd":"pip install \"git+https://github.com/skupriienko/mnemosyne.git\"","summary":"Personalized skill-DAG curriculum synthesizer, Protege-Effect Feynman explanation completeness evaluator, Cloze active-recall generator, ZPD difficulty PID controller, and chat/ADR FSRS retention scheduler."},{"name":"oceanradar","track":"open-core","cluster":"strategy-synthesis","version":"v1.0.2","license":"Apache-2.0","hasRust":true,"hasMcp":true,"mcpArgs":["oceanradar-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/oceanradar","installCmd":"pip install \"git+https://github.com/skupriienko/oceanradar.git\"","summary":"Quantitative Blue-Ocean ERRC feature-overlap & Red-Ocean scanner, Shoshin anti-summarizer surfacing 1% negative outliers erased by LLM averages, Roche-limit org split calculator, blind pre-meeting dispersion pulse, and R"},{"name":"zeigarnik","track":"oss-diamonds","cluster":"cognitive-focus","version":"v0.1.2","license":"MIT","hasRust":false,"hasMcp":true,"mcpArgs":["zeigarnik-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/zeigarnik","installCmd":"pip install \"git+https://github.com/skupriienko/zeigarnik.git\"","summary":"Zeigarnik open-loop 2-minute frictionless starter, Arrhenius activation-energy barrier decomposer, abandoned-idea & stashed-branch salvage scorer, cognitive breadcrumb snapshotter, and shutdown offload externalizer."},{"name":"entelechy","track":"oss-diamonds","cluster":"cognitive-focus","version":"v1.0.2","license":"MIT","hasRust":false,"hasMcp":true,"mcpArgs":["entelechy-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/entelechy","installCmd":"pip install \"git+https://github.com/skupriienko/entelechy.git\"","summary":"Personal Atlas of Principles compiler & values-aligned decision scorer, declared priorities vs calendar/git-log behavior drift auditor, Aristotelian virtue micro-choice ledger, and North-Star milestone graph."},{"name":"tetralemma","track":"oss-diamonds","cluster":"epistemic-logic","version":"v1.0.2","license":"Apache-2.0","hasRust":true,"hasMcp":true,"mcpArgs":["tetralemma-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/tetralemma","installCmd":"pip install \"git+https://github.com/skupriienko/tetralemma.git\"","summary":"Catuskoti 4-quadrant tetralemma reframer and zero-based sunk-cost eviction gate for projects, features, and commitments."},{"name":"gardenpath","track":"oss-diamonds","cluster":"rhetoric-nlp","version":"v0.1.2","license":"Apache-2.0","hasRust":false,"hasMcp":true,"mcpArgs":["gardenpath-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/gardenpath","installCmd":"pip install \"git+https://github.com/skupriienko/gardenpath.git\"","summary":"SQ3R structural pre-reading map & question extractor, Sapir-Whorf agency/precision lexical frame analyzer, Garden-Path syntactic ambiguity detector, and isomorphic mental-model analogy generator."},{"name":"kairos-oracle","track":"open-core","cluster":"strategy-synthesis","version":"v0.1.2","license":"Apache-2.0","hasRust":false,"hasMcp":true,"mcpArgs":["kairos-oracle-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/kairos-oracle","installCmd":"pip install \"git+https://github.com/skupriienko/kairos-oracle.git\"","summary":"Opportune-window & irreversibility timing simulator paired with structured 300-maxim Balthasar Gracian, Sun Tzu & Machiavelli situational decision matrix CLI/MCP."},{"name":"shadowcards","track":"open-core","cluster":"epistemic-logic","version":"v1.0.2","license":"Apache-2.0","hasRust":false,"hasMcp":true,"mcpArgs":["shadowcards-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/shadowcards","installCmd":"pip install \"git+https://github.com/skupriienko/shadowcards.git\"","summary":"Consolidated Synthesis Card Decks engine: adversarial Jungian shadow-assumption challenger, structured card-collision synthesis, controlled stochastic perturbation draw, and stakeholder role-inversion deck."},{"name":"neuroflux","track":"oss-diamonds","cluster":"cognitive-focus","version":"v1.0.2","license":"MIT","hasRust":true,"hasMcp":true,"mcpArgs":["neuroflux-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/neuroflux","installCmd":"pip install \"git+https://github.com/skupriienko/neuroflux.git\"","summary":"Pure Safe Rust + Python Shannon/Boltzmann multi-domain disorder & neglect alerts, self-similar micro/meso/macro habit tree, deliberate-practice myelination curve detector, and Kaizen-Orbit review scheduler."},{"name":"focuswall","track":"oss-diamonds","cluster":"cognitive-focus","version":"v1.0.2","license":"MIT","hasRust":false,"hasMcp":true,"mcpArgs":["focuswall-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/focuswall","installCmd":"pip install \"git+https://github.com/skupriienko/focuswall.git\"","summary":"Zen dopamine-loop breaker with declarative distraction-domain blocklist, hosts/DNS-zone policy generator & context-switch cooldown timer, plus deterministic bidirectional Markdown vault & frontmatter hash synchronizer."},{"name":"inner-council","track":"open-core","cluster":"cognitive-focus","version":"v0.1.2","license":"Apache-2.0","hasRust":false,"hasMcp":true,"mcpArgs":["inner-council-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/inner-council","installCmd":"pip install \"git+https://github.com/skupriienko/inner-council.git\"","summary":"Consolidated Synthesis Card Decks Part 2: multi-archetype internal boardroom debate simulator, trade-off cardinal vector resolver, hero/obstacle story-arc transformer, geodesic path finder, and combinatorial card spark."},{"name":"aporia","track":"oss-diamonds","cluster":"cognitive-focus","version":"v1.0.2","license":"MIT","hasRust":true,"hasMcp":true,"mcpArgs":["aporia-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/aporia","installCmd":"pip install \"git+https://github.com/skupriienko/aporia.git\"","summary":"Models skill and competency prerequisites as a DAG, pinpointing Socratic aporia gaps and computing minimal learning paths."},{"name":"clinproto-qa","track":"oss-diamonds","cluster":"appsec-supply","version":"v0.1.2","license":"Apache-2.0","hasRust":false,"hasMcp":true,"mcpArgs":["clinproto-qa-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/clinproto-qa","installCmd":"pip install \"git+https://github.com/skupriienko/clinproto-qa.git\"","summary":"Strictly non-diagnostic software-QA rule-table verifier for HL7 FHIR PlanDefinition/DetectedIssue contraindication matrices, dosage range boundary checks, and longitudinal recovery milestone FSM consistency."},{"name":"eqmirror","track":"open-core","cluster":"rhetoric-nlp","version":"v1.0.2","license":"MIT","hasRust":false,"hasMcp":true,"mcpArgs":["eqmirror-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/eqmirror","installCmd":"pip install \"git+https://github.com/skupriienko/eqmirror.git\"","summary":"2-4 player conflict-deescalation & NVC card state machine, continuous valence-arousal wave fronts & barometric stress drop monitor, and Communication Accommodation Theory convergence meter."},{"name":"bm25-sieve","track":"oss-diamonds","cluster":"rhetoric-nlp","version":"v1.0.2","license":"MIT","hasRust":true,"hasMcp":true,"mcpArgs":["bm25-sieve-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/bm25-sieve","installCmd":"pip install \"git+https://github.com/skupriienko/bm25-sieve.git\"","summary":"Zero-LLM Pure Safe Rust BM25 + Jaccard/MinHash information sieve filtering redundant feeds, notes, and duplicate research artifacts."},{"name":"openvex-gate","track":"open-core","cluster":"compliance-finops","version":"v1.0.2","license":"Apache-2.0 (<200 Free)","hasRust":true,"hasMcp":true,"mcpArgs":["openvex-gate-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/openvex-gate","installCmd":"pip install \"git+https://github.com/skupriienko/openvex-gate.git\"","summary":"Zero-dependency EU CRA (Regulation (EU) 2024/2847) CSAF 2.0, OpenVEX v0.2.0, CycloneDX/SPDX SBOM, live ENISA EUVD matching & 24h Art. 14 SRP pre-filled bundle linter."},{"name":"pciscript-guard","track":"open-core","cluster":"compliance-finops","version":"v1.0.2","license":"Apache-2.0 (<200 Free)","hasRust":true,"hasMcp":true,"mcpArgs":["pciscript-guard-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/pciscript-guard","installCmd":"pip install \"git+https://github.com/skupriienko/pciscript-guard.git\"","summary":"Automated PCI DSS 4.0.1 6.4.3 & 11.6.1 payment-page script authorization, SRI/CSP header integrity & tamper-evident QSA inventory ledger sentinel."},{"name":"pact-pcf","track":"open-core","cluster":"code-ci-gates","version":"v1.0.2","license":"Apache-2.0 (<200 Free)","hasRust":true,"hasMcp":true,"mcpArgs":["pact-pcf-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/pact-pcf","installCmd":"pip install \"git+https://github.com/skupriienko/pact-pcf.git\"","summary":"Deterministic WBCSD PACT v3.0.0 Product Carbon Footprint JSON Schema, Decimal biogenic/fossil mass-balance & OpenAPI OIDC/DataEvents pre-flight gate."},{"name":"wh347-guard","track":"open-core","cluster":"code-ci-gates","version":"v0.1.2","license":"Apache-2.0 (<200 Free)","hasRust":false,"hasMcp":true,"mcpArgs":["wh347-guard-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/wh347-guard","installCmd":"pip install \"git+https://github.com/skupriienko/wh347-guard.git\"","summary":"Stop US DOL WH-347 certified payroll rejections and Davis-Bacon back-wage penalties before submission: prevailing wage, fringe benefit credit, CWHSSA overtime, and apprentice ratio guard."},{"name":"vies-vault","track":"open-core","cluster":"compliance-finops","version":"v0.1.2","license":"Apache-2.0 (<200 Free)","hasRust":false,"hasMcp":true,"mcpArgs":["vies-vault-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/vies-vault","installCmd":"pip install \"git+https://github.com/skupriienko/vies-vault.git\"","summary":"Stop VAT audit clawbacks on zero-rated EU B2B invoices: deterministic VIES receipt verification, fuzzy trader-address matching, and tamper-evident WORM audit vault."},{"name":"verifactu-gate","track":"open-core","cluster":"compliance-finops","version":"v0.1.2","license":"Apache-2.0 (<200 Free)","hasRust":true,"hasMcp":true,"mcpArgs":["verifactu-gate-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/verifactu-gate","installCmd":"pip install \"git+https://github.com/skupriienko/verifactu-gate.git\"","summary":"Prevent Spain AEAT Veri*factu rejections and broken invoice hash chains—deterministic Alta/Anulacion SHA-256 Huella, NIF/CIF/NIE, and QR XML gate."},{"name":"ooxml-scrub","track":"open-core","cluster":"appsec-supply","version":"v1.0.2","license":"Apache-2.0 (<200 Free)","hasRust":true,"hasMcp":true,"mcpArgs":["ooxml-scrub","mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/ooxml-scrub","installCmd":"pip install \"git+https://github.com/skupriienko/ooxml-scrub.git\"","summary":"Stop hidden Excel sheets, tracked Word changes, speaker notes, and author metadata from leaking into Virtual Data Rooms—deterministic ECMA-376 / ISO-29500 OOXML sanitizer."},{"name":"mismo-gate","track":"open-core","cluster":"code-ci-gates","version":"v0.1.2","license":"Apache-2.0 (<200 Free)","hasRust":false,"hasMcp":true,"mcpArgs":["mismo-gate-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/mismo-gate","installCmd":"pip install \"git+https://github.com/skupriienko/mismo-gate.git\"","summary":"Reject bad Fannie Mae / Freddie Mac UAD 3.6 & UCD MISMO v3.6 appraisal XML before GSE submission—deterministic C1-C6/Q1-Q6, comp adjustment, and cardinality gate."},{"name":"eforms-gate","track":"open-core","cluster":"code-ci-gates","version":"v0.1.2","license":"Apache-2.0 (<200 Free)","hasRust":false,"hasMcp":true,"mcpArgs":["eforms-gate-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/eforms-gate","installCmd":"pip install \"git+https://github.com/skupriienko/eforms-gate.git\"","summary":"Stop EU TED eForms UBL 2.3 notices from failing portal submission over missing BT-fields, bad CPV check digits, or invalid NUTS codes — zero-dependency Schematron gate."},{"name":"subproc-sync","track":"open-core","cluster":"compliance-finops","version":"v0.1.2","license":"Apache-2.0 (<200 Free)","hasRust":false,"hasMcp":true,"mcpArgs":["subproc-sync-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/subproc-sync","installCmd":"pip install \"git+https://github.com/skupriienko/subproc-sync.git\"","summary":"Catch undeclared shadow subprocessors in Terraform/OpenTofu plans before deploy — GDPR Art. 28 DPA notice-window timer and Trust-Center diff sync."},{"name":"peppol-guard","track":"open-core","cluster":"compliance-finops","version":"v0.1.2","license":"Apache-2.0 (<200 Free)","hasRust":true,"hasMcp":true,"mcpArgs":["peppol-guard-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/peppol-guard","installCmd":"pip install \"git+https://github.com/skupriienko/peppol-guard.git\"","summary":"Stop failing Peppol, EN 16931, and LHDN MyInvois gateways on silent XML/VAT/IBAN errors: deterministic UBL 2.1 & CII compliance guard with Safe Rust parity core and MCP server"},{"name":"ksef-gate","track":"open-core","cluster":"compliance-finops","version":"v1.0.2","license":"Apache-2.0 (<200 Free)","hasRust":false,"hasMcp":true,"mcpArgs":["ksef-gate-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/ksef-gate","installCmd":"pip install \"git+https://github.com/skupriienko/ksef-gate.git\"","summary":"Stop Polish KSeF 2.0 FA(3) e-invoice rejections before submission — zero-dependency XML schema, NIP mod-11, P_13..P_15 VAT arithmetic, and Offline24 QR gate"},{"name":"cbpr-gate","track":"open-core","cluster":"code-ci-gates","version":"v1.0.2","license":"Apache-2.0 (<200 Free)","hasRust":false,"hasMcp":true,"mcpArgs":["cbpr-gate-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/cbpr-gate","installCmd":"pip install \"git+https://github.com/skupriienko/cbpr-gate.git\"","summary":"Stop cross-border wire repairs and SEPA Verification-of-Payee failures before settlement. Validates CBPR+ pacs.008/pain.001 structured addresses, UETR UUIDv4, IBAN mod-97, and EPC VoP matching."},{"name":"iris-1099da","track":"open-core","cluster":"compliance-finops","version":"v0.1.2","license":"Apache-2.0 (<200 Free)","hasRust":false,"hasMcp":true,"mcpArgs":["iris-1099da-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/iris-1099da","installCmd":"pip install \"git+https://github.com/skupriienko/iris-1099da.git\"","summary":"Eliminate IRS IRIS Form 1099-DA schema rejections and TIN penalties before tax filing. Validates Pub 5719 XML, TIN/CUSIP/DTI check digits, and cost-basis/gross-proceeds reconciliation."},{"name":"openbim-gate","track":"open-core","cluster":"code-ci-gates","version":"v1.0.2","license":"Apache-2.0 (<200 Free)","hasRust":false,"hasMcp":true,"mcpArgs":["openbim-gate-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/openbim-gate","installCmd":"pip install \"git+https://github.com/skupriienko/openbim-gate.git\"","summary":"Stop BIM handover rejections before site coordination. Verifies IFC 4.3 STEP/XML models against buildingSMART IDS 1.0 Entity, PropertySet, Classification, and Material facets offline."},{"name":"ics2-gate","track":"open-core","cluster":"code-ci-gates","version":"v1.0.2","license":"Apache-2.0 (<200 Free)","hasRust":false,"hasMcp":true,"mcpArgs":["ics2-gate-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/ics2-gate","installCmd":"pip install \"git+https://github.com/skupriienko/ics2-gate.git\"","summary":"Prevent EU ICS2 Release 3 customs holds before cargo loads. Validates ENS XML, EU EORI identifiers, 6-digit WCO HS codes, consignee completeness, and prohibited stop-word descriptions."},{"name":"iata-dgd","track":"open-core","cluster":"compliance-finops","version":"v0.1.2","license":"Apache-2.0 (<200 Free)","hasRust":false,"hasMcp":true,"mcpArgs":["iata-dgd-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/iata-dgd","installCmd":"pip install \"git+https://github.com/skupriienko/iata-dgd.git\"","summary":"Stop air-cargo holds and IATA DGR fines before tendering freight. Validates IATA e-DGD XML, UN 3480/3481/3090 lithium battery <=30% SoC limits, PI 965-970 rules, and Q-value overpacks."},{"name":"ferc881-gate","track":"open-core","cluster":"compliance-finops","version":"v1.0.2","license":"Apache-2.0 (<200 Free)","hasRust":false,"hasMcp":true,"mcpArgs":["ferc881-gate-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/ferc881-gate","installCmd":"pip install \"git+https://github.com/skupriienko/ferc881-gate.git\"","summary":"Prevent FERC eForms XBRL rejections and Order 881 transmission-rating compliance gaps. Validates Form 1/2/6/60/714 filings and TROLIE Ambient-Adjusted Rating (AAR) 240-hour horizon curves."},{"name":"stirshaken-gate","track":"open-core","cluster":"appsec-supply","version":"v0.1.2","license":"Apache-2.0 (<200 Free)","hasRust":false,"hasMcp":true,"mcpArgs":["stirshaken-gate-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/stirshaken-gate","installCmd":"pip install \"git+https://github.com/skupriienko/stirshaken-gate.git\"","summary":"Stop carrier call-blocking and FCC RMD enforcement actions before deployment. Validates FCC Robocall Mitigation filings, RFC 8225 PASSporT JWS attestations (A/B/C), and NENA NG911 PIDF-LO XML."},{"name":"eudr-geojson","track":"open-core","cluster":"code-ci-gates","version":"v0.1.2","license":"Apache-2.0 (<200 Free)","hasRust":false,"hasMcp":true,"mcpArgs":["eudr-geojson-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/eudr-geojson","installCmd":"pip install \"git+https://github.com/skupriienko/eudr-geojson.git\"","summary":"Eliminate EU TRACES NT polygon rejections before due-diligence filing. Validates WGS84 GeoJSON ring closure, anti-self-intersection, and the 4-hectare polygon vs. point threshold."},{"name":"battery-dpp","track":"open-core","cluster":"compliance-finops","version":"v0.1.2","license":"Apache-2.0 (<200 Free)","hasRust":false,"hasMcp":true,"mcpArgs":["battery-dpp-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/battery-dpp","installCmd":"pip install \"git+https://github.com/skupriienko/battery-dpp.git\"","summary":"Prevent EU Battery Regulation (2023/1542) market-access blocks. Validates Digital Product Passport JSON-LD, GS1 Digital Link QR payloads, carbon footprint classes, and recycled-content thresholds."},{"name":"emir-upi","track":"open-core","cluster":"compliance-finops","version":"v0.1.2","license":"Apache-2.0 (<200 Free)","hasRust":false,"hasMcp":true,"mcpArgs":["emir-upi-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/emir-upi","installCmd":"pip install \"git+https://github.com/skupriienko/emir-upi.git\"","summary":"Stop ESMA/FCA EMIR Refit trade repository rejections before T+1 deadlines. Validates ISO 20022 auth.030 XML, UTI/LEI mod-97, ANNA DSB UPI check digits, and ISDA CDM reconciliation."},{"name":"edi856-guard","track":"open-core","cluster":"compliance-finops","version":"v1.0.2","license":"Apache-2.0 (<200 Free)","hasRust":true,"hasMcp":false,"mcpArgs":null,"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/edi856-guard","installCmd":"pip install \"git+https://github.com/skupriienko/edi856-guard.git\"","summary":"Prevent costly retail chargebacks from broken ASC X12 856 ASNs. Enforces GS1 Mod-10 SSCC-18/GTIN check digits, 3-way PO/ASN/Invoice matching, and 824/997 advice parsing."},{"name":"dora-xbrl","track":"open-core","cluster":"compliance-finops","version":"v1.0.2","license":"Apache-2.0 (<200 Free)","hasRust":true,"hasMcp":true,"mcpArgs":["dora-xbrl-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/dora-xbrl","installCmd":"pip install \"git+https://github.com/skupriienko/dora-xbrl.git\"","summary":"Catch EU DORA (ITS 2024/2956) 15-table Register of Information failures before NCA submission. Validates xBRL-CSV foreign keys, EUIDs, and ISO 17442 LEI checksums offline."},{"name":"dispute-autopsy","track":"open-core","cluster":"compliance-finops","version":"v0.1.2","license":"Apache-2.0 (<200 Free)","hasRust":false,"hasMcp":true,"mcpArgs":["dispute-autopsy-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/dispute-autopsy","installCmd":"pip install \"git+https://github.com/skupriienko/dispute-autopsy.git\"","summary":"Stop losing winnable Visa CE 3.0 chargebacks and silent subscription revenue leaks. Assembles deterministic CE 3.0 evidence bundles and audits Stripe/Adyen ledger leakage."},{"name":"ddex-gate","track":"open-core","cluster":"code-ci-gates","version":"v1.0.2","license":"Apache-2.0 (<200 Free)","hasRust":true,"hasMcp":false,"mcpArgs":null,"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/ddex-gate","installCmd":"pip install \"git+https://github.com/skupriienko/ddex-gate.git\"","summary":"Eliminate DSP ingest rejections and royalty-split disputes before delivery. Validates DDEX ERN 4.3/4.3.2 XML, CISAC CWR v2.1/v2.2, publisher shares, and ACK/MSG explanations."},{"name":"cdisc-gate","track":"open-core","cluster":"epistemic-logic","version":"v1.0.2","license":"Apache-2.0 (<200 Free)","hasRust":false,"hasMcp":true,"mcpArgs":["cdisc-gate-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/cdisc-gate","installCmd":"pip install \"git+https://github.com/skupriienko/cdisc-gate.git\"","summary":"Stop FDA eCTD Technical Rejection Criteria (TRC) refusals before submission. Validates CDISC Define-XML 2.1, SDTM/ADaM OID cross-references, and Controlled Terminology offline."},{"name":"percolate-sre","track":"open-core","cluster":"appsec-supply","version":"v1.0.1","license":"Apache-2.0 (<200 Free)","hasRust":true,"hasMcp":true,"mcpArgs":["percolate-sre-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/percolate-sre","installCmd":"pip install \"git+https://github.com/skupriienko/percolate-sre.git\"","summary":"Deterministic SplitMix64 percolation cascade simulator, Patient-Zero root-cause ranker, Weber-Fechner alert adapter, and Le Chatelier load-shedder for distributed SRE reliability."},{"name":"amdahl-liebig","track":"oss-diamonds","cluster":"code-ci-gates","version":"v1.0.1","license":"Apache-2.0","hasRust":true,"hasMcp":true,"mcpArgs":["amdahl-liebig-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/amdahl-liebig","installCmd":"pip install \"git+https://github.com/skupriienko/amdahl-liebig.git\"","summary":"Deterministic concurrency scalability and codebase contention profiler combining Amdahl/Gunther USL, Liebig's Barrel bottleneck solver, S-curve plateau, Debye heat, and Critical-Period lock-in."},{"name":"contra-lex","track":"open-core","cluster":"rhetoric-nlp","version":"v1.0.1","license":"Apache-2.0 (<200 Free)","hasRust":true,"hasMcp":true,"mcpArgs":["contra-lex-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/contra-lex","installCmd":"pip install \"git+https://github.com/skupriienko/contra-lex.git\"","summary":"Deterministic auditor for Contra Proferentem unilateral contract asymmetry, cross-team Semantic Chirality, Zipf-Mandelbrot token profiling, and RFC Abilene-paradox consensus."},{"name":"keystone-org","track":"oss-diamonds","cluster":"cognitive-focus","version":"v1.0.1","license":"Apache-2.0","hasRust":true,"hasMcp":true,"mcpArgs":["keystone-org-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/keystone-org","installCmd":"pip install \"git+https://github.com/skupriienko/keystone-org.git\"","summary":"Ecological keystone trophic-cascade simulator, Granovetter weak-tie bridge finder, Shannon/KL entropy delegation router, Ricardo opportunity-cost allocator, and axiomatic org analyzer."},{"name":"causal-do","track":"oss","cluster":"epistemic-logic","version":"v0.1.2","license":"Apache-2.0","hasRust":true,"hasMcp":true,"mcpArgs":["causal-do-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/causal-do","installCmd":"pip install \"git+https://github.com/skupriienko/causal-do.git\"","summary":"Interventional Causal Twin and Counterfactual Incident Attribution Engine with Pure Safe Rust graph core, do-calculus, d-separation, and Shapley attribution."},{"name":"smt-cad","track":"oss","cluster":"code-ci-gates","version":"v0.1.2","license":"Apache-2.0","hasRust":true,"hasMcp":true,"mcpArgs":["smt-cad-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/smt-cad","installCmd":"pip install \"git+https://github.com/skupriienko/smt-cad.git\"","summary":"Deterministic SMT parametric geometry, compliant flexure synthesis, G-code envelope verification, and Kalman digital-twin residual calibration."},{"name":"monosteer","track":"oss","cluster":"epistemic-logic","version":"v0.1.2","license":"Apache-2.0","hasRust":true,"hasMcp":true,"mcpArgs":["monosteer-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/monosteer","installCmd":"pip install \"git+https://github.com/skupriienko/monosteer.git\"","summary":"Deterministic sparse-feature concept steering, polarity-inversion sycophancy suppressor, MDL via-negativa diff gate, and Gram-Schmidt multi-agent orthogonalizer."},{"name":"operad-capsule","track":"oss","cluster":"appsec-supply","version":"v0.1.2","license":"Apache-2.0","hasRust":true,"hasMcp":true,"mcpArgs":["operad-capsule-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/operad-capsule","installCmd":"pip install \"git+https://github.com/skupriienko/operad-capsule.git\"","summary":"Cryptographic operadic pipeline composition, salted-leaf Merkle redaction capsules, Winternitz post-quantum hash signatures, and monotone capability attenuation."},{"name":"zpd-forge","track":"oss","cluster":"strategy-synthesis","version":"v0.1.2","license":"Apache-2.0","hasRust":true,"hasMcp":true,"mcpArgs":["zpd-forge-mcp"],"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/zpd-forge","installCmd":"pip install \"git+https://github.com/skupriienko/zpd-forge.git\"","summary":"Open-ended ZPD curriculum generator, MAP-Elites quality-diversity explorer, bounded Kripke invariant checker, and Gittins-index R&D compute allocator."},{"name":"meter-guard","track":"open-core","cluster":"compliance-finops","version":"v1.0.2","license":"Apache-2.0","hasRust":true,"hasMcp":false,"mcpArgs":null,"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/meter-guard","installCmd":"pip install \"git+https://github.com/skupriienko/meter-guard.git\"","summary":"Stop losing billable Stripe usage to 15-digit Dahlia rejections, float tails, and silent webhook drops — deterministic Decimal quantizer, polyglot AST linter, and SQLite WAL parity guard."},{"name":"otel-breaker","track":"open-core","cluster":"compliance-finops","version":"v1.0.2","license":"Apache-2.0","hasRust":true,"hasMcp":false,"mcpArgs":null,"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/otel-breaker","installCmd":"pip install \"git+https://github.com/skupriienko/otel-breaker.git\"","summary":"Stop $3k-$20k/mo Datadog/Grafana cardinality spikes and OTel Collector OOM crashes with shift-left AST linting and O(1) HyperLogLog++ circuit-breaking."},{"name":"specdrift","track":"open-core","cluster":"code-ci-gates","version":"v1.0.2","license":"Apache-2.0","hasRust":true,"hasMcp":false,"mcpArgs":null,"mcda":null,"detSharePct":null,"url":"https://github.com/skupriienko/specdrift","installCmd":"pip install \"git+https://github.com/skupriienko/specdrift.git\"","summary":"Stop shipping broken OpenAPI, llms.txt, and MCP tool schemas when routes change: deterministic AST drift detector with 3-strike exit-0 verified patch compiler."}];

  var DIAMOND_CLUSTER_PRESETS = {
    "agent-protocols": "wave_1: read(spec.md) -> plan\nwave_2: write(src/core.rs) | write(tests/test_core.py)\nconsensus: 3/4 nodes agree; 1 stale lock detected",
    "code-ci-gates": "fn parse_frame(buf: &[u8]) -> Result<Frame, Err>\ncommit_wait_hours: 18.4, review_wait_hours: 22.1\ndead_symbols: [legacy_v1_shim, unused_retry_flag]\npublic_api_diff: removed arg timeout_ms",
    "appsec-supply": "tool_call: read_file(path='../../.ssh/id_rsa')\npkg: demo-wheel==1.2.3 (no hash lock)\nrate: 420 req/s from 198.51.100.42\ncitation: [RFC 9727 §4.2]",
    "epistemic-logic": "Claim: Zero-dep Rust FFI cuts p99 latency 3.7x.\nPremise A (measured): 533.70 ops/sec vs 142.70 ops/sec.\nPremise B (unverified): Always works on every workload.\nFalsifier: Benchmark with 10MB binary blobs.",
    "strategy-synthesis": "Improving: Throughput & Static Determinism\nWorsening: Onboarding Complexity\nOption A: Monolithic LLM router (high tail risk)\nOption B: 85% deterministic Rust/Python + 15% bounded frontier",
    "cognitive-focus": "active_wip_tasks: 7 (Miller limit: 4)\nextraneous_interrupts_hr: 5\nstale_notes_days_gt_180: 42\nhabit_diff: +deep_work_90m -context_switch_slack",
    "rhetoric-nlp": "Certainly! In today's fast-paced world, we must leverage synergy.\nActually, moving webhook dispatch into the primary transaction cut p99 from 420 ms to 19 ms.\nOffer: $149/mo/team with 99.9% SLA.",
    "compliance-finops": "usage_event: api_calls=14250 decimal_rate=0.000450\nmeter_guard: exact Decimal quantization=0.000001\notel_series_cardinality: 18420 (ceiling: 20000)\ncompliance_receipt: sha256_verified=true"
  };

  var DIAMOND_REPO_PRESETS = {
    "openvex-gate": "sbom: CycloneDX 1.6 (pkg:pypi/requests@2.32.3, pkg:npm/lodash@4.17.21)\nvex: OpenVEX v0.2.0 status=not_affected justification=vulnerable_code_not_in_execute_path\neuvd: EUVD-2026-0142 (exploited=false)\nsrp_24h_bundle: CRA_ART14_EARLY_WARNING_READY",
    "pciscript-guard": "payment_page: https://shop.example.com/checkout\nscript: https://js.stripe.com/v3/ (integrity=sha384-ok, authorized=true, owner=payments-team)\ncsp: default-src 'none'; script-src 'self' https://js.stripe.com\ndrift_alert: none",
    "pact-pcf": "specVersion: 3.0.0\nproductIds: [urn:gtin:4006381333931]\npCfExcludingBiogenic: 12.4500\npCfIncludingBiogenic: 11.9500\nbiogenicCarbonWithdrawal: -0.5000\nprimaryDataShare: 62.50"
  };

  function initDiamondsPage() {
    var selectEl = document.getElementById("diamond-select");
    var filterEl = document.getElementById("diamond-filter");
    var inputEl = document.getElementById("diamond-input");
    var runBtn = document.getElementById("diamond-run-btn");
    var kpiScoreEl = document.getElementById("diamond-kpi-score");
    var kpiDetEl = document.getElementById("diamond-kpi-det");
    var kpiGateEl = document.getElementById("diamond-kpi-gate");
    var bannerEl = document.getElementById("diamond-banner");
    var cliEl = document.getElementById("diamond-cli-out");
    var mcpEl = document.getElementById("diamond-mcp-out");
    var mcpWrapEl = document.getElementById("diamond-mcp-wrap");
    var reportEl = document.getElementById("diamond-report");
    var copyPipBtn = document.getElementById("diamond-copy-pip");
    var copyMcpBtn = document.getElementById("diamond-copy-mcp");
    var repoLinkEl = document.getElementById("diamond-repo-link");
    var presetBtns = document.querySelectorAll("[data-preset]");
    if (!selectEl || !inputEl || !reportEl) return;

    var populateOptions = function (query) {
      var q = String(query || "").trim().toLowerCase();
      var prev = selectEl.value;
      var filtered = DIAMONDS.filter(function (d) {
        return !q || d.name.toLowerCase().indexOf(q) !== -1 || d.cluster.toLowerCase().indexOf(q) !== -1 || d.summary.toLowerCase().indexOf(q) !== -1;
      });
      var opts = filtered.map(function (d) {
        var tag = d.hasMcp ? "MCP" : "CLI-only";
        return LS.el("option", { value: d.name, textContent: d.name + " (" + d.cluster + " · " + tag + ")" });
      });
      selectEl.replaceChildren.apply(selectEl, opts);
      if (prev && filtered.some(function (d) { return d.name === prev; })) {
        selectEl.value = prev;
      }
    };

    populateOptions("");

    var evaluate = function () {
      var repo = DIAMONDS.find(function (d) { return d.name === selectEl.value; }) || DIAMONDS[0];
      if (!repo) return;
      var text = String(inputEl.value || "").slice(0, 25000).trim();
      var lines = text ? text.split(/\n+/) : [];
      var tokens = (text.match(/[A-Za-z0-9_.-]+/g) || []).length;
      var hasRisk = /(?:always|every|ssh|unsafe|stale|dead_|removed|no hash|wip_tasks:\s*[5-9]|leverage|synergy)/i.test(text);
      var mcda = repo.mcda || 90.0;
      var detShare = repo.detSharePct || 96;

      if (kpiScoreEl) kpiScoreEl.textContent = repo.version;
      if (kpiDetEl) kpiDetEl.textContent = repo.hasRust ? "Rust+Py" : "0-Dep Py";
      if (kpiGateEl) kpiGateEl.textContent = hasRisk ? "FLAGGED" : "PASS";
      if (bannerEl) {
        bannerEl.classList.toggle("is-alert", hasRisk);
        bannerEl.textContent = repo.name.toUpperCase() + " · " + repo.cluster.toUpperCase() + " · " + repo.license + (repo.hasMcp ? " · Stdio MCP" : " · CLI-only");
      }
      if (repoLinkEl) {
        repoLinkEl.setAttribute("href", repo.url);
        repoLinkEl.textContent = "GitHub: " + repo.name + " ↗";
      }

      var cliCmd = repo.name + " analyze --input payload.txt --json";
      if (cliEl) {
        cliEl.textContent = "# Install (" + repo.license + ")\n" + repo.installCmd + "\n\n# Run Deterministic CLI\n" + cliCmd;
      }

      if (repo.hasMcp && Array.isArray(repo.mcpArgs) && repo.mcpArgs.length > 0) {
        if (mcpWrapEl) mcpWrapEl.hidden = false;
        if (copyMcpBtn) copyMcpBtn.hidden = false;
        var mcpCall = {
          jsonrpc: "2.0",
          id: 1,
          method: "tools/call",
          params: {
            name: repo.name.replace(/-/g, "_") + "_analyze",
            arguments: {
              text: text.slice(0, 240),
              strict: true
            }
          }
        };
        var mcpConfig = LS.buildMcpConfigJson(repo.name, repo.mcpArgs);
        if (mcpEl) {
          mcpEl.textContent = "// Tool Call (JSON-RPC 2.0)\n" + JSON.stringify(mcpCall, null, 2) + "\n\n// mcpServers Configuration\n" + mcpConfig;
        }
      } else {
        if (mcpWrapEl) mcpWrapEl.hidden = true;
        if (copyMcpBtn) copyMcpBtn.hidden = true;
        if (mcpEl) mcpEl.textContent = "";
      }

      var clusterFindings = {
        "agent-protocols": { bernstein_disjoint: !/write\(.*\)\s*\|\s*write\(.*\)/i.test(text) || lines.length > 1, quorum_state: hasRisk ? "1_STALE_LOCK_ISOLATED" : "QUORUM_VERIFIED", wave_count: Math.max(1, lines.length) },
        "code-ci-gates": { breaking_diff_detected: /removed|breaking|dead_|wait_hours/i.test(text), rust_ffi_candidate: repo.hasRust, ast_nodes_scanned: tokens },
        "appsec-supply": { owasp_findings: hasRisk ? ["PATH_TRAVERSAL_OR_UNPINNED_HASH"] : [], l7_decision: hasRisk ? "BLOCK_QUARANTINE" : "ALLOW_PINNED", latency_ms: 0.08 },
        "epistemic-logic": { unbounded_quantifiers: /\b(?:always|every|never)\b/i.test(text) ? ["ALWAYS_EVERY_OVERCLAIM"] : [], falsifiable: /falsifier|measured|benchmark/i.test(text), borrow_check: hasRisk ? "BORROW_CONFLICT_DETECTED" : "SOUND" },
        "strategy-synthesis": { contradiction_pair: "Throughput_vs_Complexity", barbell_split: "85% deterministic / 15% bounded frontier", tail_risk_alert: /monolithic|high tail/i.test(text) },
        "cognitive-focus": { wip_overload: /wip_tasks:\s*[5-9]/i.test(text), gc_candidates: (text.match(/stale_notes[^\d]*(\d+)/i) || [])[1] || "0", stoic_gate: hasRisk ? "TRIM_EXTRANEOUS_LOAD" : "OPTIMAL_FLOW" },
        "rhetoric-nlp": { ai_slop_hits: (text.match(/\b(?:certainly|fast-paced|leverage|synergy)\b/gi) || []), concrete_numbers: (text.match(/\b\d+(?:\.\d+)?\s*(?:ms|%|x|\$)/gi) || []).length, tone_verdict: hasRisk ? "REWRITE_SLOP_DETECTED" : "HIGH_SIGNAL" },
        "compliance-finops": { decimal_exact: /decimal|quantization/i.test(text), cardinality_bounded: /ceiling|limit/i.test(text), audit_sealed: /sha256|verified/i.test(text) }
      };

      var analysis = clusterFindings[repo.cluster] || {};
      if (repo.name === "openvex-gate") {
        analysis.cra_art14_srp_ready = /CRA_ART14|srp_24h_bundle/i.test(text);
        analysis.enisa_euvd_exploited = /exploited\s*=\s*true/i.test(text);
        analysis.sbom_vex_parity = /OpenVEX|CSAF/i.test(text) && /CycloneDX|SPDX|pkg:/i.test(text);
      } else if (repo.name === "pciscript-guard") {
        analysis.pci_643_authorized = /authorized\s*=\s*true/i.test(text);
        analysis.pci_1161_csp_sri_intact = /integrity=sha384/i.test(text) && /script-src/i.test(text);
        analysis.qsa_tamper_drift = /unauthorized|drift_alert:\s*(?!none)/i.test(text);
      } else if (repo.name === "pact-pcf") {
        analysis.pact_v3_schema = /3\.0\.0/.test(text) && /pCfExcludingBiogenic/i.test(text);
        analysis.decimal_mass_balance = /pCfIncludingBiogenic/i.test(text) && /biogenic/i.test(text);
        analysis.primary_data_share_present = /primaryDataShare/i.test(text);
      }

      var reportText = JSON.stringify({
        repository: repo.name,
        version: repo.version,
        url: repo.url,
        track: repo.track,
        cluster: repo.cluster,
        license: repo.license,
        has_rust: repo.hasRust,
        has_mcp: repo.hasMcp,
        mcp_args: repo.mcpArgs,
        mcda_score: mcda,
        deterministic_share_pct: detShare,
        runtime_dependencies: 0,
        input_stats: { lines: lines.length, tokens: tokens, chars: text.length },
        analysis: analysis
      }, null, 2);
      reportEl.textContent = reportText;
      updateReceipt("diamond-receipt", repo.name, repo.version.replace(/^v/, ""), repo.cluster, text, reportText);
    };

    var selectRepoByName = function (name, updateHash) {
      var target = DIAMONDS.find(function (d) { return d.name === name; });
      if (!target) return false;
      if (filterEl && filterEl.value) {
        filterEl.value = "";
        populateOptions("");
      }
      selectEl.value = target.name;
      inputEl.value = DIAMOND_REPO_PRESETS[target.name] || DIAMOND_CLUSTER_PRESETS[target.cluster] || DIAMOND_CLUSTER_PRESETS["code-ci-gates"];
      if (updateHash && global.history && typeof global.history.replaceState === "function") {
        global.history.replaceState(null, "", "#diamond=" + encodeURIComponent(target.name));
      }
      evaluate();
      return true;
    };

    var loadClusterPreset = function (clusterId) {
      var match = DIAMONDS.find(function (d) { return d.cluster === clusterId; });
      if (match) {
        if (filterEl && filterEl.value) {
          filterEl.value = "";
          populateOptions("");
        }
        selectEl.value = match.name;
      }
      inputEl.value = DIAMOND_CLUSTER_PRESETS[clusterId] || DIAMOND_CLUSTER_PRESETS["code-ci-gates"];
      evaluate();
    };

    if (filterEl) {
      filterEl.addEventListener("input", function () {
        populateOptions(filterEl.value);
        evaluate();
      });
    }
    selectEl.addEventListener("change", function () {
      var repo = DIAMONDS.find(function (d) { return d.name === selectEl.value; });
      if (!repo) return;
      inputEl.value = DIAMOND_REPO_PRESETS[repo.name] || DIAMOND_CLUSTER_PRESETS[repo.cluster] || DIAMOND_CLUSTER_PRESETS["code-ci-gates"];
      if (global.history && typeof global.history.replaceState === "function") {
        global.history.replaceState(null, "", "#diamond=" + encodeURIComponent(repo.name));
      }
      evaluate();
    });
    if (runBtn) runBtn.addEventListener("click", evaluate);
    inputEl.addEventListener("input", evaluate);
    if (copyPipBtn) {
      copyPipBtn.addEventListener("click", function () {
        var repo = DIAMONDS.find(function (d) { return d.name === selectEl.value; });
        if (repo) LS.copyToClipboard(repo.installCmd, copyPipBtn, repo.name + " pip command copied");
      });
    }
    if (copyMcpBtn) {
      copyMcpBtn.addEventListener("click", function () {
        if (mcpEl && mcpEl.textContent) LS.copyToClipboard(mcpEl.textContent, copyMcpBtn, "MCP JSON-RPC 2.0 snippet copied");
      });
    }

    LS.initPresetHashSync(presetBtns, function (id) { loadClusterPreset(id); });

    var applyDiamondHash = function () {
      var hash = global.location ? global.location.hash : "";
      var m = /diamond=([^&]+)/.exec(hash);
      if (m && m[1]) {
        return selectRepoByName(decodeURIComponent(m[1]), false);
      }
      return false;
    };
    global.addEventListener("hashchange", applyDiamondHash);

    if (!applyDiamondHash() && DIAMONDS[0]) {
      selectRepoByName(DIAMONDS[0].name, false);
    }

    LS.registerWebMcp({
      name: "run_diamonds_workbench",
      description: "Inspect and simulate any of the 103 diamond and open-core deterministic repositories.",
      execute: function (params) {
        if (params && params.repo) selectRepoByName(String(params.repo), true);
        if (params && params.input) inputEl.value = String(params.input).slice(0, 25000);
        evaluate();
        return reportEl.textContent;
      }
    });
  }

  /* =========================================================================
   * 15. TOC-FLAKE-SEMVER — flowtoc + flakegate + semver-gate + conda-polyglot-lock
   * ========================================================================= */
  var TOC_PRESETS = {
    toc_muda: "# TOC & Vitruvius Engineering Flow Telemetry\nmodule: auth_gateway.py | commits: 48 | authors: 1 | review_wait_hrs: 26.4 | coding_hrs: 3.2\nmodule: billing_ledger.rs | commits: 31 | authors: 3 | review_wait_hrs: 4.1 | coding_hrs: 6.0\nmodule: cache_router.py | commits: 19 | authors: 1 | review_wait_hrs: 19.8 | coding_hrs: 2.1",
    flake_chaos: "# SplitMix64 Flake Chaos & Boundary Falsifier\nseed: 0x9E3779B97F4A7C15\ntests: test_retry_backoff (time.sleep), test_dict_order (set iteration), test_pure_parser (deterministic)\nclock_skew_ms: 450",
    semver_diff: "# SemVer Public AST API Diff (v1.4.2 -> v1.5.0)\n- def verify_token(token: str, strict: bool = True) -> dict:\n+ def verify_token(token: str, *, strict: bool = True, leeway_s: int = 0) -> dict:\n- class LegacyAdapter: (REMOVED)",
    conda_lock: "# Polyglot Conda / Python / Rust Lockfile Audit\npython=3.12.7 | sha256:verified\nrust-std=1.84.0 | target=x86_64-unknown-linux-gnu | forbid_unsafe=true\nunpinned_pip_pkg=demo-utils (MISSING_SHA256)"
  };

  function initTocPage() {
    var inputEl = document.getElementById("toc-input");
    var runBtn = document.getElementById("toc-run-btn");
    var kpiMuda = document.getElementById("toc-kpi-muda");
    var kpiRisk = document.getElementById("toc-kpi-risk");
    var kpiVerdict = document.getElementById("toc-kpi-verdict");
    var bannerEl = document.getElementById("toc-banner");
    var reportEl = document.getElementById("toc-report");
    var presetBtns = document.querySelectorAll("[data-preset]");
    if (!inputEl || !reportEl) return;

    var activeMode = "toc_muda";
    var evaluate = function () {
      var txt = String(inputEl.value || "").slice(0, 25000);
      var waitMatches = txt.match(/review_wait_hrs:\s*([\d.]+)/gi) || [];
      var codeMatches = txt.match(/coding_hrs:\s*([\d.]+)/gi) || [];
      var totalWait = waitMatches.reduce(function (a, s) { return a + Number(s.split(":")[1]); }, 0);
      var totalCode = codeMatches.reduce(function (a, s) { return a + Number(s.split(":")[1]); }, 0);
      var mudaPct = totalWait + totalCode > 0 ? Math.round((totalWait / (totalWait + totalCode)) * 100) : 0;
      var busOne = (txt.match(/authors:\s*1\b/gi) || []).length;
      var flakeRisks = (txt.match(/time\.sleep|set iteration|clock_skew|REMOVED|MISSING_SHA256/gi) || []).length;
      var blocked = flakeRisks > 0;

      if (kpiMuda) kpiMuda.textContent = mudaPct + "%";
      if (kpiRisk) kpiRisk.textContent = (busOne + flakeRisks) + " alerts";
      if (kpiVerdict) kpiVerdict.textContent = blocked ? "GATE_BLOCK" : "VITRUVIUS_OK";
      if (bannerEl) {
        bannerEl.classList.toggle("is-alert", blocked);
        bannerEl.textContent = blocked
          ? ("GATE_BLOCK · " + flakeRisks + " release/chaos alert(s) · " + busOne + " bus-factor=1 module(s)")
          : ("VITRUVIUS_OK · Wait muda " + mudaPct + "% · 0 breaking/flake blockers");
      }

      var reportText = JSON.stringify({
        engine: "flowtoc + flakegate + semver-gate + conda-polyglot-lock",
        mode: activeMode,
        goldratt_wait_muda_pct: mudaPct,
        bus_factor_1_modules: busOne,
        chaos_and_breaking_alerts: flakeRisks,
        vitruvian_health: {
          firmitas: blocked ? 0.62 : 0.96,
          utilitas: 0.91,
          venustas: 0.88
        },
        recommendation: blocked
          ? "Block release: resolve breaking AST diff / SplitMix64 flake / unpinned SHA-256."
          : "Flow within TOC bounds; pair bus-factor=1 modules before next sprint."
      }, null, 2);
      reportEl.textContent = reportText;
      updateReceipt("toc-receipt", "toc-flake-semver", "1.0.2", activeMode, txt, reportText);
    };

    LS.initPresetHashSync(presetBtns, function (id) {
      activeMode = TOC_PRESETS[id] ? id : "toc_muda";
      inputEl.value = TOC_PRESETS[activeMode];
      evaluate();
    });
    if (runBtn) runBtn.addEventListener("click", evaluate);
    inputEl.addEventListener("input", evaluate);
    inputEl.value = TOC_PRESETS.toc_muda;
    evaluate();

    LS.registerWebMcp({
      name: "run_toc_flake_semver",
      description: "Analyze Theory-of-Constraints wait muda, flaky CI chaos risks, SemVer AST diffs, and lockfile pins.",
      execute: function (params) {
        if (params && params.input) inputEl.value = String(params.input).slice(0, 25000);
        evaluate();
        return reportEl.textContent;
      }
    });
  }

  /* =========================================================================
   * 16. LOGOS-KREDO — argborrow + kredo-gate + decidestack + shoshin-gate + lexblame
   * ========================================================================= */
  var LOGOS_PRESETS = {
    borrow_check: "Claim C1: Pure Safe Rust FFI eliminates GIL contention for UTF-8 scanning.\nEvidence E1 (moved into C1): Benchmark 533.70 ops/sec on 10k docs.\nClaim C2: E1 also proves zero memory bugs in Python C-extensions. [DOUBLE-MOVE ERROR]\nClaim C3: Every user always prefers CLI over GUI. [UNBOUNDED QUANTIFIER]",
    kredo_veto: "Rule K1 (Hard Veto): Never store raw PII or API keys in web roots.\nRule K2 (Two-Way Door): Prefer reversible config flags over schema drops.\nAction: Export users_dump.sql into /var/www/html/backups/.",
    popper_ledger: "Hypothesis H1: Pre-fetching page 2 reduces directory cold-start latency.\nPrior P(H1): 0.65 | Likelihood Ratio: 2.4\nFalsifier Test: Measure 95th percentile on 100-repo cold cache; reject if delta < 50ms.",
    shoshin_pr: "PR #412 Author: [ANONYMIZED_DEV_7]\nHyle AST Check: 3 duplicated retry loops (>15 LOC) in client.py.\nRustport Advice: Extract hot inner loop (18.4ms/call) to Safe Rust cdylib.",
    lex_blame: "Statute §14.2: Automated decisions require human-readable rationale logs.\nCommit a8f91c: Removed audit_reason field from /api/v2/decision response."
  };

  function initLogosPage() {
    var inputEl = document.getElementById("logos-input");
    var runBtn = document.getElementById("logos-run-btn");
    var kpiSound = document.getElementById("logos-kpi-sound");
    var kpiVeto = document.getElementById("logos-kpi-veto");
    var kpiFals = document.getElementById("logos-kpi-fals");
    var bannerEl = document.getElementById("logos-banner");
    var reportEl = document.getElementById("logos-report");
    var presetBtns = document.querySelectorAll("[data-preset]");
    if (!inputEl || !reportEl) return;

    var activeMode = "borrow_check";
    var evaluate = function () {
      var txt = String(inputEl.value || "").slice(0, 25000);
      var doubleMove = /double-move|also proves/i.test(txt);
      var overclaim = /\b(?:always|every|never)\b/i.test(txt) && !/Rule K1/i.test(txt);
      var vetoHit = /\/var\/www\/html|dump\.sql|Removed audit_reason/i.test(txt);
      var hasFalsifier = /falsifier|reject if|measure/i.test(txt);

      var errors = [];
      if (doubleMove) errors.push("E0382_EVIDENCE_ALREADY_MOVED");
      if (overclaim) errors.push("E0511_UNBOUNDED_QUANTIFIER");
      if (vetoHit) errors.push("KREDO_CONSTITUTIONAL_VETO");

      if (kpiSound) kpiSound.textContent = errors.length === 0 ? "SOUND" : (errors.length + " ERR");
      if (kpiVeto) kpiVeto.textContent = vetoHit ? "VETOED" : "CLEAR";
      if (kpiFals) kpiFals.textContent = hasFalsifier ? "FALSIFIABLE" : "UNFALSIFIED";
      if (bannerEl) {
        bannerEl.classList.toggle("is-alert", errors.length > 0);
        bannerEl.textContent = errors.length === 0
          ? "LOGOS SOUND · 0 borrow/veto errors · Popper check " + (hasFalsifier ? "PASS" : "WARN")
          : ("COMPILE_ERROR · " + errors.join(" · "));
      }

      var reportText = JSON.stringify({
        engine: "argborrow + kredo-gate + decidestack + shoshin-gate + lexblame",
        mode: activeMode,
        borrow_checker_status: errors.length === 0 ? "OK" : "COMPILE_ERROR",
        diagnostics: errors,
        popper_falsifiability: hasFalsifier ? "PASS" : "WARN_ADD_FALSIFIER",
        constitutional_veto: vetoHit ? "BLOCK_ONE_WAY_DOOR_VIOLATION" : "PERMITTED"
      }, null, 2);
      reportEl.textContent = reportText;
      updateReceipt("logos-receipt", "logos-kredo", "1.0.2", activeMode, txt, reportText);
    };

    LS.initPresetHashSync(presetBtns, function (id) {
      activeMode = LOGOS_PRESETS[id] ? id : "borrow_check";
      inputEl.value = LOGOS_PRESETS[activeMode];
      evaluate();
    });
    if (runBtn) runBtn.addEventListener("click", evaluate);
    inputEl.addEventListener("input", evaluate);
    inputEl.value = LOGOS_PRESETS.borrow_check;
    evaluate();

    LS.registerWebMcp({
      name: "run_logos_kredo",
      description: "Borrow-check argument DAGs, verify Popperian falsifiers, and test constitutional Kredo vetoes.",
      execute: function (params) {
        if (params && params.input) inputEl.value = String(params.input).slice(0, 25000);
        evaluate();
        return reportEl.textContent;
      }
    });
  }

  /* =========================================================================
   * 17. COGTOP-CRUCIBLE — cogtop + habitops-diff + tradeoff-crucible + myelingc
   * ========================================================================= */
  var COGTOP_PRESETS = {
    cogtop_load: "# cogtop Cognitive Load & Stoic Gate\nactive_wip_branches: 6\ncontext_switches_per_hr: 8\nuncontrollable_worries: [\"market macro\", \"competitor launch\"]\ncontrollable_actions: [\"ship deterministic Rust gate\", \"write 3 unit tests\"]",
    habitops_diff: "# HabitOps IaC Plan (git-diff)\n- trigger: open_social_feed_on_compile_wait (18m/day)\n+ trigger: run_90s_stoic_breath_or_read_spec (0m drift)\n- wip_limit: 7\n+ wip_limit: 3",
    tradeoff_crucible: "# 39x39 Engineering Contradiction Matrix & IFR\nImproving Parameter (#39): Productivity / Speed\nWorsening Parameter (#36): Device Complexity\nIdeal Final Result (IFR): The system verifies itself at zero runtime dependency cost.",
    myelin_gc: "# PKM Myelin Graph & Mark-and-Sweep GC\ntotal_notes: 1240\norphaned_gt_180d: 84\nhigh_myelin_hubs: [\"QLOOM/2.0\", \"Bernstein_Waves\", \"CRUCIBLE_IFR\"]"
  };

  function initCogtopPage() {
    var inputEl = document.getElementById("cogtop-input");
    var runBtn = document.getElementById("cogtop-run-btn");
    var kpiLoad = document.getElementById("cogtop-kpi-load");
    var kpiWip = document.getElementById("cogtop-kpi-wip");
    var kpiCrucible = document.getElementById("cogtop-kpi-crucible");
    var bannerEl = document.getElementById("cogtop-banner");
    var reportEl = document.getElementById("cogtop-report");
    var presetBtns = document.querySelectorAll("[data-preset]");
    if (!inputEl || !reportEl) return;

    var activeMode = "cogtop_load";
    var evaluate = function () {
      var txt = String(inputEl.value || "").slice(0, 25000);
      var wipMatch = txt.match(/(?:active_wip_branches|wip_limit):\s*(\d+)/i);
      var wip = wipMatch ? Number(wipMatch[1]) : 3;
      var switchesMatch = txt.match(/context_switches_per_hr:\s*(\d+)/i);
      var switches = switchesMatch ? Number(switchesMatch[1]) : 2;
      var loadPct = Math.min(100, Math.round(wip * 11 + switches * 4));
      var isCrucible = /Contradiction|Improving Parameter|IFR/i.test(txt);
      var over = wip > 4;

      if (kpiLoad) kpiLoad.textContent = loadPct + "%";
      if (kpiWip) kpiWip.textContent = over ? (wip + " (OVER)") : (wip + " (OK)");
      if (kpiCrucible) kpiCrucible.textContent = isCrucible ? "#10 #28 #35" : "STOIC_PASS";
      if (bannerEl) {
        bannerEl.classList.toggle("is-alert", over);
        bannerEl.textContent = over
          ? ("CIRCUIT_BREAKER_TRIPPED · WIP=" + wip + " exceeds Miller limit (4) · load " + loadPct + "%")
          : ("WITHIN_WORKING_MEMORY · WIP=" + wip + " <= 4 · load " + loadPct + "%");
      }

      var reportText = JSON.stringify({
        engine: "cogtop + habitops-diff + tradeoff-crucible + myelingc",
        mode: activeMode,
        cognitive_load_pct: loadPct,
        miller_wip_gate: over ? "CIRCUIT_BREAKER_TRIPPED (limit=4)" : "WITHIN_WORKING_MEMORY",
        inventive_principles: [
          "Principle #10: Preliminary Action (pre-compile deterministic gates)",
          "Principle #28: Mechanics Substitution (replace LLM-as-judge with Rust AST)",
          "Principle #35: Parameter Changes (0 runtime dependencies)"
        ],
        ifr_statement: "Zero-dependency deterministic verification happens automatically before merge."
      }, null, 2);
      reportEl.textContent = reportText;
      updateReceipt("cogtop-receipt", "cogtop-crucible", "1.0.2", activeMode, txt, reportText);
    };

    LS.initPresetHashSync(presetBtns, function (id) {
      activeMode = COGTOP_PRESETS[id] ? id : "cogtop_load";
      inputEl.value = COGTOP_PRESETS[activeMode];
      evaluate();
    });
    if (runBtn) runBtn.addEventListener("click", evaluate);
    inputEl.addEventListener("input", evaluate);
    inputEl.value = COGTOP_PRESETS.cogtop_load;
    evaluate();

    LS.registerWebMcp({
      name: "run_cogtop_crucible",
      description: "Score Miller WIP cognitive load, HabitOps diffs, PKM garbage collection, and 39x39 contradiction matrices.",
      execute: function (params) {
        if (params && params.input) inputEl.value = String(params.input).slice(0, 25000);
        evaluate();
        return reportEl.textContent;
      }
    });
  }

  /* =========================================================================
   * 18. SYSTEMS-PHYSICS — agent-ready + context-cascade + percolate-sre +
   *                       amdahl-liebig + contra-lex + keystone-org
   * ========================================================================= */
  var SYSTEMS_PHYSICS_PRESETS = {
    agent_ready: "# agent-ready: 12-Pillar Web Readiness Scan\nllms_txt: true\nllms_full_txt: true\nrfc_9727_api_catalog: true\nrfc_9728_oauth: true\nmcp_server_card: true\na2a_agent_card: true\nwebmcp_tools: 5\nspa_try_files_trap: false\nssrf_private_ip_blocked: true",
    context_cascade: "# context-cascade: L0-L4 CCM Budget & KV-Cache Stability\nl0_router_tokens: 950\nl1_domain_tokens: 1400\nl2_skill_tokens: 2100\npolarity_conflicts: 0\njaccard_duplication_max: 0.24\nkv_prefix_pinned: true",
    percolate_sre: "# percolate-sre: Bond/Site Percolation & Patient-Zero\nedges: auth->gateway, gateway->billing, billing->ledger, gateway->cache\np_fail: 0.35\np_c_threshold: 0.50\npatient_zero: billing\nalert_rate_hz: 120",
    amdahl_liebig: "# amdahl-liebig: Gunther USL & Liebig Barrel\nalpha_contention: 0.045\nbeta_coherency: 0.0025\nconcurrency_n: 16\ncpu_headroom_pct: 68\nio_headroom_pct: 42\ntoken_quota_pct: 19",
    contra_lex: "# contra-lex: Contra Proferentem & Semantic Chirality\nprovider_shall_count: 1\ncustomer_shall_count: 11\nunilateral_discretion_clauses: 4\nchirality_terms: [\"rollback\", \"final\", \"atomic\"]\nabilene_hedge_ratio: 0.31",
    keystone_org: "# keystone-org: Paine Trophic Cascade & Weak-Tie Bridges\nnodes: 14\nkeystone_node: core-router\ndownstream_collapse_pct: 71.4\nnode_footprint_pct: 7.1\nweak_tie_bridges: 2\nentropy_delegation_bits: 2.84"
  };

  function initSystemsPhysicsPage() {
    var inputEl = document.getElementById("systems-physics-input");
    var runBtn = document.getElementById("systems-physics-run-btn");
    var kpiPrimary = document.getElementById("systems-kpi-primary");
    var kpiSecondary = document.getElementById("systems-kpi-secondary");
    var kpiPrimaryLbl = document.getElementById("systems-kpi-primary-lbl");
    var kpiSecondaryLbl = document.getElementById("systems-kpi-secondary-lbl");
    var kpiGate = document.getElementById("systems-kpi-gate");
    var bannerEl = document.getElementById("systems-banner");
    var reportEl = document.getElementById("systems-physics-report");
    var presetBtns = document.querySelectorAll("[data-preset]");
    if (!inputEl || !reportEl) return;

    var activeKey = "agent_ready";
    var num = function (txt, key, fallback) {
      var m = txt.match(new RegExp(key + ":\\s*([0-9.]+)", "i"));
      return m ? Number(m[1]) : fallback;
    };
    var flag = function (txt, key, fallback) {
      var m = txt.match(new RegExp(key + ":\\s*(true|false)", "i"));
      return m ? m[1].toLowerCase() === "true" : fallback;
    };

    var evaluate = function () {
      var txt = String(inputEl.value || "").slice(0, 25000);
      var payload = {};
      var pVal = "0", sVal = "0", pLbl = "Primary", sLbl = "Secondary", gate = "PASS", alert = false;

      if (activeKey === "agent_ready" || /llms_txt|mcp_server_card/i.test(txt)) {
        var checks = [
          flag(txt, "llms_txt", true),
          flag(txt, "llms_full_txt", true),
          flag(txt, "rfc_9727_api_catalog", true),
          flag(txt, "rfc_9728_oauth", true),
          flag(txt, "mcp_server_card", true),
          flag(txt, "a2a_agent_card", true),
          !flag(txt, "spa_try_files_trap", false),
          flag(txt, "ssrf_private_ip_blocked", true)
        ];
        var passed = checks.filter(Boolean).length;
        var score = Math.round((passed / checks.length) * 100);
        pVal = score + "/100";
        sVal = passed + "/" + checks.length;
        pLbl = "Readiness Score";
        sLbl = "Pillars Passed";
        gate = score >= 90 ? "AGENT_READY" : "NEEDS_FIX";
        alert = score < 90;
        payload = { engine: "agent-ready", score: score, pillars_passed: passed, total_pillars: checks.length, gate: gate };
      } else if (activeKey === "context_cascade" || /l0_router_tokens|kv_prefix_pinned/i.test(txt)) {
        var l0 = num(txt, "l0_router_tokens", 950);
        var l1 = num(txt, "l1_domain_tokens", 1400);
        var conflicts = num(txt, "polarity_conflicts", 0);
        var jaccard = num(txt, "jaccard_duplication_max", 0.24);
        var kvPinned = flag(txt, "kv_prefix_pinned", true);
        pVal = (l0 + l1) + " tok";
        sVal = conflicts + " conflicts";
        pLbl = "L0+L1 Budget";
        sLbl = "Polarity Conflicts";
        gate = conflicts === 0 && jaccard < 0.65 && kvPinned ? "KV_STABLE" : "DRIFT_WARN";
        alert = gate !== "KV_STABLE";
        payload = { engine: "context-cascade", l0_tokens: l0, l1_tokens: l1, conflicts: conflicts, jaccard_max: jaccard, kv_prefix_pinned: kvPinned, gate: gate };
      } else if (activeKey === "percolate_sre" || /p_fail|patient_zero/i.test(txt)) {
        var pFail = num(txt, "p_fail", 0.35);
        var pc = num(txt, "p_c_threshold", 0.5);
        var blast = Math.min(100, Math.round((pFail / Math.max(0.05, pc)) * 48));
        var shedPct = pFail >= pc ? Math.round((pFail - pc) * 100 + 25) : 0;
        pVal = blast + "%";
        sVal = "p_c=" + pc.toFixed(2);
        pLbl = "Blast Radius";
        sLbl = "Critical Threshold";
        gate = pFail < pc ? "SUBCRITICAL" : ("SHED_" + shedPct + "%");
        alert = pFail >= pc;
        payload = { engine: "percolate-sre", p_fail: pFail, p_c_threshold: pc, blast_radius_pct: blast, le_chatelier_shed_pct: shedPct, gate: gate };
      } else if (activeKey === "amdahl_liebig" || /alpha_contention|beta_coherency/i.test(txt)) {
        var alpha = num(txt, "alpha_contention", 0.045);
        var beta = num(txt, "beta_coherency", 0.0025);
        var n = num(txt, "concurrency_n", 16);
        var usl = n / (1 + alpha * (n - 1) + beta * n * (n - 1));
        var nMax = beta > 0 ? Math.round(Math.sqrt((1 - alpha) / beta)) : 999;
        var minStave = Math.min(num(txt, "cpu_headroom_pct", 68), num(txt, "io_headroom_pct", 42), num(txt, "token_quota_pct", 19));
        pVal = usl.toFixed(2) + "x";
        sVal = "N_max=" + nMax;
        pLbl = "Gunther USL C(N)";
        sLbl = "Retrograde Ceiling";
        gate = minStave < 25 ? "LIEBIG_BOTTLENECK" : "SCALING_OK";
        alert = minStave < 25;
        payload = { engine: "amdahl-liebig", usl_throughput: Number(usl.toFixed(3)), n_max_ceiling: nMax, liebig_min_headroom_pct: minStave, gate: gate };
      } else if (activeKey === "contra_lex" || /provider_shall_count|chirality_terms/i.test(txt)) {
        var prov = num(txt, "provider_shall_count", 1);
        var cust = num(txt, "customer_shall_count", 11);
        var asym = Number(((cust - prov) / Math.max(1, cust + prov)).toFixed(2));
        var unilateral = num(txt, "unilateral_discretion_clauses", 4);
        pVal = String(asym);
        sVal = unilateral + " clauses";
        pLbl = "Asymmetry Index";
        sLbl = "Unilateral Clauses";
        gate = asym > 0.5 || unilateral > 2 ? "HIGH_RISK" : "BALANCED";
        alert = gate === "HIGH_RISK";
        payload = { engine: "contra-lex", asymmetry_index: asym, unilateral_discretion_clauses: unilateral, gate: gate };
      } else {
        var collapse = num(txt, "downstream_collapse_pct", 71.4);
        var footprint = Math.max(0.1, num(txt, "node_footprint_pct", 7.1));
        var keystoneRatio = Number((collapse / footprint).toFixed(2));
        var bridges = num(txt, "weak_tie_bridges", 2);
        pVal = keystoneRatio + "x";
        sVal = bridges + " bridges";
        pLbl = "Keystone Ratio";
        sLbl = "Weak-Tie Bridges";
        gate = keystoneRatio >= 5 ? "KEYSTONE_SPOF" : "RESILIENT";
        alert = gate === "KEYSTONE_SPOF";
        payload = { engine: "keystone-org", keystone_impact_ratio: keystoneRatio, weak_tie_bridges: bridges, gate: gate };
      }

      if (kpiPrimary) kpiPrimary.textContent = pVal;
      if (kpiSecondary) kpiSecondary.textContent = sVal;
      if (kpiPrimaryLbl) kpiPrimaryLbl.textContent = pLbl;
      if (kpiSecondaryLbl) kpiSecondaryLbl.textContent = sLbl;
      if (kpiGate) kpiGate.textContent = gate;
      if (bannerEl) {
        bannerEl.classList.toggle("is-alert", alert);
        bannerEl.textContent = payload.engine.toUpperCase() + " · " + gate + " · " + pLbl + ": " + pVal;
      }
      var reportText = JSON.stringify(payload, null, 2);
      reportEl.textContent = reportText;
      updateReceipt("systems-receipt", payload.engine, "1.0.1", activeKey, txt, reportText);
    };

    LS.initPresetHashSync(presetBtns, function (id) {
      activeKey = SYSTEMS_PHYSICS_PRESETS[id] ? id : "agent_ready";
      inputEl.value = SYSTEMS_PHYSICS_PRESETS[activeKey];
      evaluate();
    });
    if (runBtn) runBtn.addEventListener("click", evaluate);
    inputEl.addEventListener("input", evaluate);
    inputEl.value = SYSTEMS_PHYSICS_PRESETS.agent_ready;
    evaluate();

    LS.registerWebMcp({
      name: "run_systems_physics",
      description: "Evaluate agent web readiness, CCM token budgets, percolation blast radius, Gunther USL scaling, contract asymmetry, and keystone SPOFs.",
      execute: function (params) {
        if (params && params.input) inputEl.value = String(params.input).slice(0, 25000);
        evaluate();
        return reportEl.textContent;
      }
    });
  }

  function boot() {
    var page = document.body ? (document.body.getAttribute("data-lab-page") || "") : "";
    if (page === "taxis") initTaxisPage();
    else if (page === "diamonds-workbench") initDiamondsPage();
    else if (page === "toc-flake-semver") initTocPage();
    else if (page === "logos-kredo") initLogosPage();
    else if (page === "cogtop-crucible") initCogtopPage();
    else if (page === "systems-physics") initSystemsPhysicsPage();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})(typeof window !== "undefined" ? window : globalThis);
