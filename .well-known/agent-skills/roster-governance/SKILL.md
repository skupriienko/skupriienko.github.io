---
name: roster-governance
description: Use roster-engine v1.0.0 (Python + Pure Safe Rust, Apache-2.0, 0 deps) for multi-agent orchestration across 10 canonical echelons, lexical BM25 routing, Bernstein R/W wave planning, ScoutDownshift & ConductorBloat guards, Risk-Door dialectical arbitration, and 12-tool MCP.
tags: [multi-agent, orchestration, bernstein, bm25, governance, rust, mcp, ai-agents]
version: "1.0.0"
---

# Multi-Agent Roster Governance (`roster-engine v1.0.0`)

Use `roster_engine` (Python API, Rust accelerator, CLI, or 12-tool stdio MCP server) to route prompts across 10 canonical agent echelons via lexical BM25, schedule Bernstein-disjoint execution waves (`R∩W`, `W∩R`, `W∩W` hazard splitting), enforce `ScoutDownshiftGuard` (`files > 3 -> flash`) and `ConductorBloatBreaker` (`reads > 4` / `quota >= 80%`), and arbitrate reversibility gates (`READ_ONLY` / `TWO_WAY_DOOR` -> `AUTO_RESOLVED`, `ONE_WAY_DOOR` -> `WAITING_HUMAN`).

- **Install:** `pip install -e . && cargo build --release --manifest-path rust/Cargo.toml`
- **Repository:** `https://github.com/skupriienko/roster-engine`
- **Live Browser Lab:** `https://skupriienko.github.io/#tab-roster`
- **MCP (`12` tools):** `roster-engine mcp` (`roster_list`, `roster_group`, `roster_route`, `roster_mutate`, `roster_compose_squad`, `roster_plan_waves`, `roster_check_readiness`, `roster_guard_hook`, `roster_arbitrate`, `roster_visual_diff`, `roster_export_host`, `roster_benchmark`)
