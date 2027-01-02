/**
 * Chrome WebMCP (Web Model Context Protocol) synchronous tool registration.
 * Exposes read-only deterministic tools on document.modelContext / navigator.modelContext.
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
      name: "search_skupriienko_repositories",
      description: "Filter Serhii Kupriienko's 159 cataloged tools (161 public GitHub repositories) by keyword, cluster, or track.",
      inputSchema: {
        type: "object",
        properties: {
          query: { type: "string", description: "Search keyword (python, rust, mcp, nlp, compliance, ast)" },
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
              "compliance-finops",
            ],
          },
          track: { type: "string", enum: ["all", "core-protocols", "oss-diamonds", "open-core", "safe-rust"] },
        },
        required: ["query"],
      },
      annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true },
      execute: async (params) => {
        const q = String(params?.query || "").trim().toLowerCase();
        const cluster = String(params?.cluster || "all");
        const track = String(params?.track || "all");
        const matched = CURATED_REPOS.filter((r) => {
          const matchCluster = cluster === "all" || r.cluster === cluster;
          const matchTrack =
            track === "all" || (track === "safe-rust" ? Boolean(r.hasRust) : r.track === track);
          const hay =
            typeof r._haystack === "string" && r._haystack
              ? r._haystack
              : `${r.name} ${r.cluster || ""} ${r.summary} ${r.stack.join(" ")}`.toLowerCase();
          return matchCluster && matchTrack && (!q || hay.includes(q));
        }).map((r) => ({
          name: r.name,
          cluster: r.cluster,
          track: r.track,
          version: r.version,
          license: r.license,
          url: r.url,
          subpageUrl: r.subpageUrl || null,
          installCmd: r.installCmd,
          summary: r.summary,
        }));
        return { count: matched.length, publicRepos: 161, repositories: matched };
      },
    },
    {
      name: "get_engineer_profile",
      description: "Retrieve Serhii Kupriienko's quantified scale metrics, 6-cluster stack, and hiring links.",
      inputSchema: { type: "object", properties: {} },
      annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true },
      execute: async () => ({
        name: "Serhii Kupriienko",
        handle: "@skupriienko",
        github: "https://github.com/skupriienko",
        public_org: "https://github.com/toqkor",
        linkedin: "https://www.linkedin.com/in/serhii-kupriienko/",
        public_repos: 161,
        cataloged_tools: 159,
        stars: 151,
        standalone_workbenches: 24,
        metrics: {
          pypi_monthly_downloads: "1,000,000+",
          yearly_active_users: "1,000,000+",
          waf_origin_offload: "60%+",
          pause_effect_throughput: "533.70 ops/sec (3.74x Rust cdylib)",
          mcp_guard_latency: "~0.08 ms/call",
        },
      }),
    },
    {
      name: "list_ai_lab_workbenches",
      description: "List all 24 standalone zero-install offline browser workbenches (23 AI Lab engines + Pravopys-2026).",
      inputSchema: { type: "object", properties: {} },
      annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true },
      execute: async () => ({
        count: 24,
        hub: "https://skupriienko.github.io/lab/",
        workbenches: [
          "/pravopys/",
          "/lab/pause-effect/",
          "/lab/qloom/",
          "/lab/mcp-spendguard/",
          "/lab/quipu/",
          "/lab/orchestration-memory/",
          "/lab/safety-spec-harness/",
          "/lab/ukrainian-nlp/",
          "/lab/eloquence-engine/",
          "/lab/rationale-engine/",
          "/lab/roster-engine/",
          "/lab/siglum/",
          "/lab/rostra/",
          "/lab/taxis/",
          "/lab/diamonds-workbench/",
          "/lab/toc-flake-semver/",
          "/lab/logos-kredo/",
          "/lab/cogtop-crucible/",
          "/lab/systems-physics/",
          "/lab/causal-formal/",
          "/lab/git-cortex/",
          "/lab/pulse-spine/",
          "/lab/formal-verify/",
          "/lab/probatio/",
        ],
      }),
    },
    {
      name: "run_pause_effect",
      description: "Run pause-boundary sparse topic extraction preview on input text.",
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
      name: "verify_qloom_waves",
      description: "Check Bernstein R/W disjointness across parallel agent nodes.",
      inputSchema: {
        type: "object",
        properties: { collide: { type: "boolean", description: "Simulate write collision" } },
      },
      annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true },
      execute: async (params) =>
        params?.collide
          ? { law: "LAW_05", status: "HAZARD_ISOLATED", waves: [["worker_auth"], ["worker_api", "worker_tests"]] }
          : { law: "LAW_05", status: "BERNSTEIN_DISJOINT", waves: [["worker_auth", "worker_api", "worker_tests"]] },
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
