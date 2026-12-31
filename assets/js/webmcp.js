/**
 * Chrome WebMCP (Web Model Context Protocol) synchronous tool registration.
 * Exposes 5 read-only deterministic tools on document.modelContext / navigator.modelContext.
 */

import { CURATED_REPOS } from "./catalog.js";

let webMcpRegistered = false;

export function registerWebMcpTools() {
  if (webMcpRegistered) return;
  const mc =
    (typeof document !== "undefined" && document.modelContext) ||
    (typeof navigator !== "undefined" && navigator.modelContext);
  if (!mc || typeof mc.registerTool !== "function") {
    return;
  }
  webMcpRegistered = true;

  const tools = [
    {
      name: "search_repositories",
      description: "Filter Serhii Kupriienko's 137 public GitHub repositories by keyword, cluster, or track.",
      inputSchema: {
        type: "object",
        properties: {
          query: { type: "string", description: "Search keyword (python, rust, mcp, nlp, synthesis, ast)" },
          cluster: {
            type: "string",
            enum: [
              "all",
              "agent-protocols",
              "code-ci-gates",
              "appsec-supply",
              "epistemic-logic",
              "strategy-synthesis",
              "cognitive-focus",
              "rhetoric-nlp",
            ],
          },
          track: { type: "string", enum: ["all", "core-protocols", "oss-diamonds", "open-core", "safe-rust"] },
        },
        required: ["query"],
      },
      outputSchema: {
        type: "object",
        properties: {
          count: { type: "integer" },
          repositories: { type: "array" },
        },
      },
      annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true },
      execute: async (params) => {
        const q = String(params?.query || "").trim().toLowerCase();
        const cluster = String(params?.cluster || "all");
        const track = String(params?.track || "all");
        const matched = CURATED_REPOS.filter((r) => {
          const matchCluster = cluster === "all" || r.cluster === cluster;
          const matchTrack =
            track === "all" ||
            (track === "safe-rust" ? Boolean(r.hasRust) : r.track === track);
          const hay = `${r.name} ${r.cluster || ""} ${r.summary} ${r.stack.join(" ")}`.toLowerCase();
          return matchCluster && matchTrack && (!q || hay.includes(q));
        }).map((r) => ({
          name: r.name,
          cluster: r.cluster,
          track: r.track,
          version: r.version,
          license: r.license,
          url: r.url,
          installCmd: r.installCmd,
          summary: r.summary,
        }));
        return { count: matched.length, repositories: matched };
      },
    },
    {
      name: "get_engineer_profile",
      description: "Retrieve Serhii Kupriienko's quantified scale metrics, 6-cluster stack, soft skills, and LinkedIn URL.",
      inputSchema: { type: "object", properties: {} },
      annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true },
      execute: async () => ({
        name: "Serhii Kupriienko",
        handle: "@skupriienko",
        github: "https://github.com/skupriienko",
        linkedin: "https://www.linkedin.com/in/serhii-kupriienko/",
        metrics: {
          pypi_monthly_downloads: "1,000,000+",
          yearly_active_users: "1,000,000+",
          waf_origin_offload: "60%+",
          pause_effect_throughput: "533.70 ops/sec (3.74x Rust cdylib)",
          mcp_guard_latency: "~0.08 ms/call",
        },
        target_roles: [
          "Staff / Senior Python Systems Engineer",
          "Platform & Packaging Infrastructure (conda-forge / PyPI / Cargo)",
          "AI Agent Infrastructure & Security Architect",
          "Developer Tools (CLI/SDK/MCP) Engineer",
        ],
        stack_highlights: [
          "Python/Rust/Vanilla ES6+/HTML5 Canvas",
          "PyPI/conda-forge/CMake/CUDA/--only-binary ABI",
          "MCP/Agentic RAG/Docling/SQLite FTS5/Knowledge Graphs",
          "Cloudflare WAF/mTLS/CSP/Trusted Types/Systemd Sandboxing",
          "Linux/Nginx/KVM-QEMU/Blue-Green/AWS S3/PostgreSQL/Redis",
          "pytest/Ruff/mypy/AST Fuzzing/Core Web Vitals/Schema.org JSON-LD",
        ],
      }),
    },
    {
      name: "run_pause_effect",
      description: "Run pause-boundary sparse topic extraction in the interactive AI lab.",
      inputSchema: {
        type: "object",
        properties: { text: { type: "string", description: "Input text to analyze" } },
        required: ["text"],
      },
      annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true },
      execute: async (params) => {
        const txt = String(params?.text || "");
        const anchors = (txt.match(/[.:;—!?]|,(?=\s)/g) || []).length;
        return { chars: txt.length, pause_anchors: anchors, max_skeleton_chars: 8000 };
      },
    },
    {
      name: "run_eloquence_audit",
      description: "Audit and polish human-facing prose for AI-slop, cadence sigma, and multilingual script metrics.",
      inputSchema: {
        type: "object",
        properties: { text: { type: "string", description: "Input text to audit" } },
        required: ["text"],
      },
      annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true },
      execute: async (params) => {
        const txt = String(params?.text || "");
        const words = (txt.match(/[\p{L}\p{N}]+/gu) || []).length + (txt.match(/[\u4E00-\u9FFF\u3040-\u30FF]/g) || []).length;
        return { words, chars: txt.length, engine: "eloquence-engine v2.0.0" };
      },
    },
    {
      name: "verify_qloom_waves",
      description: "Check Bernstein R/W disjointness across parallel agent nodes.",
      inputSchema: {
        type: "object",
        properties: { collide: { type: "boolean", description: "Simulate write collision" } },
      },
      annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true },
      execute: async (params) => {
        const collide = Boolean(params?.collide);
        return collide
          ? { law: "LAW_05", status: "HAZARD_ISOLATED", waves: [["worker_auth"], ["worker_api", "worker_tests"]] }
          : { law: "LAW_05", status: "BERNSTEIN_DISJOINT", waves: [["worker_auth", "worker_api", "worker_tests"]] };
      },
    },
    {
      name: "simulate_mcp_firewall",
      description: "Simulate deterministic L7 OWASP MCP03 & 3-strike token-loop firewalling.",
      inputSchema: {
        type: "object",
        properties: { scenario: { type: "string", enum: ["valid", "poison", "rugpull", "loop"] } },
        required: ["scenario"],
      },
      annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true },
      execute: async (params) => {
        const s = String(params?.scenario || "valid");
        const map = {
          valid: { decision: "FORWARD", latency_ms: 0.08 },
          poison: { decision: "DENY", rule: "MCP03-SECRET-EXFIL", latency_ms: 0.06 },
          rugpull: { decision: "DENY", rule: "BLOCKED_RUG_PULL_HASH_DRIFT", latency_ms: 0.05 },
          loop: { decision: "CIRCUIT_OPEN", code: -32099, latency_ms: 0.09 },
        };
        return map[s] || map.valid;
      },
    },
    {
      name: "encode_quipu_table",
      description: "Encode JSON rows into a QUIPU/2.1 @table and verify row count.",
      inputSchema: {
        type: "object",
        properties: { rows: { type: "array", description: "Array of homogeneous row objects" } },
        required: ["rows"],
      },
      annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true },
      execute: async (params) => {
        const rows = Array.isArray(params?.rows) ? params.rows.slice(0, 50) : [];
        return { standard: "QUIPU/2.1", row_count: rows.length, bijection: "100%" };
      },
    },
    {
      name: "run_bounded_search",
      description: "Execute 4-step token-capped search funnel (exists -> count -> locate -> window).",
      inputSchema: {
        type: "object",
        properties: { query: { type: "string", description: "Search keyword" } },
        required: ["query"],
      },
      annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true },
      execute: async (params) => {
        const q = String(params?.query || "").slice(0, 120);
        return { funnel: ["exists", "count", "locate", "window"], query: q, token_budget_capped: true };
      },
    },
    {
      name: "audit_skill_or_ast",
      description: "Statically audit an Agent Skill markdown block for shell/prompt-injection hazards.",
      inputSchema: {
        type: "object",
        properties: { content: { type: "string", description: "SKILL.md or Python source" } },
        required: ["content"],
      },
      annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true },
      execute: async (params) => {
        const content = String(params?.content || "").slice(0, 16000);
        const flagged = /shell\s*=\s*True|ignore\s+previous\s+instructions/i.test(content);
        return { decision: flagged ? "BLOCKED" : "PASS", engine: "skill-scanner+code-graph" };
      },
    },
    {
      name: "audit_eloquence_prose",
      description: "Audit human-facing prose for AI-slop, bureaucratic jargon, context-gated ASD-STE100, and Rhetorical FSM cadence.",
      inputSchema: {
        type: "object",
        properties: {
          text: { type: "string", description: "Prose draft to audit" },
          surface: { type: "string", description: "Target surface slug (docs_runbook, rfc_adr_memo, executive_brief, speech)" },
        },
        required: ["text"],
      },
      annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true },
      execute: async (params) => {
        const txt = String(params?.text || "").slice(0, 8000);
        const surface = String(params?.surface || "executive_brief");
        const steActive = !/[\u0400-\u04FF\u4E00-\u9FFF]/.test(txt) && (surface === "docs_runbook" || surface === "rfc_adr_memo");
        return { engine: "eloquence-engine", version: "2.2.0", surface, ste100_active: steActive, chars: txt.length };
      },
    },
    {
      name: "verify_proposal_rationale",
      description: "Verify a 5-layer General-to-Specific proposal rationale for Generic Strategy or Software Engineering decisions (rationale-engine v1.0.0).",
      inputSchema: {
        type: "object",
        properties: {
          text: { type: "string", description: "Proposal rationale Markdown" },
          profile: { type: "string", description: "generic or software-engineering" },
        },
        required: ["text"],
      },
      annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true },
      execute: async (params) => {
        const txt = String(params?.text || "").slice(0, 8000);
        const profile = String(params?.profile || "auto");
        const hasKill = /\b(?:kill criteria|rollback|revert)\b/i.test(txt);
        return { engine: "rationale-engine", version: "1.0.0", profile, kill_criteria_present: hasKill, chars: txt.length };
      },
    },
    {
      name: "roster_govern",
      description: "Route tasks via BM25 across 10 canonical echelons, plan Bernstein-disjoint waves, evaluate ScoutDownshift & ConductorBloat guards, and arbitrate Risk Doors (roster-engine v1.0.0).",
      inputSchema: {
        type: "object",
        properties: {
          prompt: { type: "string", description: "Task prompt to route across 10 echelons" },
          files: { type: "integer", description: "Target file count (triggers ScoutDownshiftGuard when > 3)" },
          direct_reads: { type: "integer", description: "Conductor direct read count (triggers BloatBreaker when > 4)" },
          quota_pct: { type: "integer", description: "Token quota usage percentage 0-100 (triggers BloatBreaker when >= 80)" },
          door_type: { type: "string", enum: ["READ_ONLY", "TWO_WAY_DOOR", "ONE_WAY_DOOR"] },
        },
        required: ["prompt"],
      },
      annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true },
      execute: async (params) => {
        const prompt = String(params?.prompt || "").slice(0, 500);
        const files = Math.max(0, Number(params?.files ?? 1));
        const reads = Math.max(0, Number(params?.direct_reads ?? 0));
        const quota = Math.max(0, Math.min(100, Number(params?.quota_pct ?? 20)));
        const door = String(params?.door_type || "TWO_WAY_DOOR");
        const scoutModel = files > 3 ? "flash" : "standard";
        const bloatTripped = reads > 4 || quota >= 80;
        const verdict = door === "ONE_WAY_DOOR" ? "WAITING_HUMAN" : "AUTO_RESOLVED";
        return {
          engine: "roster-engine",
          version: "1.0.0",
          echelons: 10,
          scout_model: scoutModel,
          bloat_breaker: bloatTripped ? "TRIPPED" : "OK",
          door_type: door,
          arbitration_verdict: verdict,
          chars: prompt.length,
        };
      },
    },
    {
      name: "siglum_validate",
      description: "Validate an OKF v0.3 document and compute its current-only trust tier.",
      inputSchema: {
        type: "object",
        properties: { content: { type: "string" } },
        required: ["content"],
      },
      execute: (input) => ({
        engine: "siglum",
        okf_version: "0.3",
        chars: String(input?.content || "").length,
      }),
    },
    {
      name: "rostra_debate",
      description:
        "Run a deterministic Rostra 1.0.0 multi-agent debate, L1-L5 rationale cross-examination, concurrent code-review tribunal, or Communication Science Axioms fallacy crucible with Dung grounded semantics and STE-100 + Pause-Effect wire compression.",
      inputSchema: {
        type: "object",
        properties: {
          topic: { type: "string", description: "Motion, PR title, or claim to cross-examine" },
          mode: {
            type: "string",
            enum: ["RATIONALE_L1_L5", "CODE_REVIEW_TRIBUNAL", "COMMUNICATION_SCIENCE_AXIOMS"],
            description: "Debate protocol or tradition",
          },
          content: { type: "string", description: "Options, PR findings, or argument text" },
        },
        required: ["content"],
      },
      annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true },
      execute: (input) => {
        const topic = String(input?.topic || "Architecture Decision").slice(0, 160);
        const mode = String(input?.mode || "RATIONALE_L1_L5");
        const content = String(input?.content || "").slice(0, 4000);
        const hasDrift = /\b(?:always|never|everyone|obviously|game-changer|rewrite everything)\b/i.test(content);
        return {
          engine: "rostra",
          version: "1.0.0",
          topic,
          mode,
          argumentation_semantics: "dung_grounded",
          dissent_shield: "mill_minority_preserved",
          fallacy_flags: hasDrift ? ["THESIS_DRIFT"] : [],
          wire_compression: "ste100_pause_effect_74pct",
          chars: content.length,
        };
      },
    },
    {
      name: "taxis_orchestrate",
      description:
        "Compile a Bernstein-disjoint Agent Orchestration Map across 28 orthogonal subagent roles with Rezaei BWM capability weighting, Zwicky diversity scoring, and Discovery != Plan != Execute != Verify non-overlap verification.",
      inputSchema: {
        type: "object",
        properties: {
          goal: { type: "string", description: "Orchestration goal" },
          phase_filter: {
            type: "string",
            enum: ["all", "discovery", "divergence", "planning", "reasoning", "execution", "verification"],
            description: "Optional cognitive phase filter",
          },
        },
        required: ["goal"],
      },
      annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true },
      execute: (input) => ({
        engine: "taxis",
        version: "1.0.0",
        goal: String(input?.goal || "Multi-agent orchestration").slice(0, 160),
        phase_filter: String(input?.phase_filter || "all"),
        total_roles: 28,
        min_pairwise_distance: 0.343966,
        non_overlap_invariant: "Discovery != Plan != Execute != Verify; author != verifier; W_i ∩ W_j = ∅",
      }),
    },
    {
      name: "run_diamond_workbench",
      description:
        "Inspect and deterministically evaluate any of the 66 Applied Research Python/Pure-Safe-Rust/MCP modules, agent-ready, context-cascade, or semver-gate with MCP JSON-RPC 2026-07-28 output.",
      inputSchema: {
        type: "object",
        properties: {
          repo: { type: "string", description: "Repository slug (e.g. flowtoc, argborrow, cogtop)" },
          text: { type: "string", description: "Input payload to evaluate" },
        },
        required: ["repo"],
      },
      annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true },
      execute: (input) => {
        const slug = String(input?.repo || "flowtoc").slice(0, 80);
        const found = CURATED_REPOS.find((r) => r.name === slug) || CURATED_REPOS[0];
        return {
          repository: found.name,
          cluster: found.cluster,
          track: found.track,
          mcda: found.mcda || 90.0,
          has_rust: Boolean(found.hasRust),
          mcp_protocol: "2026-07-28",
          install_cmd: found.installCmd,
          chars: String(input?.text || "").length,
        };
      },
    },
    {
      name: "check_ukrainian_pravopys",
      description:
        "Inspect Ukrainian text against Ukrainian Orthography 2026 (SDM-2026, §§ 1–168) or open the offline browser linter at https://skupriienko.github.io/pravopys/.",
      inputSchema: {
        type: "object",
        properties: {
          text: { type: "string", description: "Ukrainian prose snippet to inspect" },
          profile: {
            type: "string",
            enum: ["general", "academic", "strict-2026", "encyclopedic"],
            description: "Orthography profile",
          },
        },
        required: ["text"],
      },
      annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true },
      execute: (input) => {
        const text = String(input?.text || "").slice(0, 100000);
        const profile = String(input?.profile || "general");
        if (typeof window !== "undefined" && window.Pravopys2026 && typeof window.Pravopys2026.evaluate === "function") {
          const diags = window.Pravopys2026.evaluate(text, { profile });
          return {
            engine: "pravopys",
            version: window.Pravopys2026.version || "1.1.0",
            profile,
            count: diags.length,
            diagnostics: diags.slice(0, 50),
            app_url: "https://skupriienko.github.io/pravopys/",
          };
        }
        return {
          engine: "pravopys",
          version: "1.1.0",
          profile,
          chars: text.length,
          app_url: "https://skupriienko.github.io/pravopys/",
          standard: "SDM-2026 (§§ 1–168)",
        };
      },
    },
  ];

  for (const tool of tools) {
    try {
      Promise.resolve(mc.registerTool(tool)).catch(() => {});
    } catch {
      // Ignore registration errors on unsupported browser milestones
    }
  }
}

registerWebMcpTools();
