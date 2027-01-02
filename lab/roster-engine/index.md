# `roster-engine` — Multi-Agent Orchestration & Governance Runtime

- **Canonical URL:** https://skupriienko.github.io/lab/roster-engine/
- **Repository:** https://github.com/skupriienko/roster-engine
- **Version:** `v1.1.3`
- **License:** `Apache-2.0`
- **Runtime:** Python (0 runtime deps) + Pure Safe Rust
- **MCP Entrypoint:** `roster-engine mcp` (12 tools)

## Overview

Multi-agent orchestration and governance runtime featuring 10 canonical echelons, lexical BM25 routing, Bernstein R/W wave planning, `ScoutDownshiftGuard`, `ConductorBloatBreaker`, and Risk-Door dialectical arbitration.

## Installation

```bash
pip install "git+https://github.com/skupriienko/roster-engine.git"
uvx --from "git+https://github.com/skupriienko/roster-engine.git" roster-engine mcp
```

## MCP Configuration (`jsonrpc: "2.0"`)

```json
{
  "jsonrpc": "2.0",
  "mcpServers": {
    "roster-engine": {
      "command": "uvx",
      "args": ["--from", "git+https://github.com/skupriienko/roster-engine.git", "roster-engine", "mcp"]
    }
  }
}
```

## Invariants

- **BM25 Routing:** ranks all 10 canonical echelons deterministically with zero LLM calls.
- **Bernstein Disjointness:** isolates `R∩W`, `W∩R`, and `W∩W` conflicts into sequential waves.
- **Risk-Door Escalation:** `ONE_WAY_DOOR` halts for `WAITING_HUMAN` sign-off.

## Sibling Workbenches

- [qloom](https://skupriienko.github.io/lab/qloom/)
- [pulse-spine](https://skupriienko.github.io/lab/pulse-spine/)
- [rostra](https://skupriienko.github.io/lab/rostra/)
- [AI Lab Hub](https://skupriienko.github.io/lab/)
