# taxis — 28-Role Subagent Atlas & Orchestration Map Compiler

- **Repository:** https://github.com/skupriienko/taxis
- **Version:** `v1.0.4`
- **License:** `Apache-2.0`
- **Runtime:** Python + Pure Safe Rust + Stdio MCP (`taxis-mcp`)
- **Live Workbench:** https://skupriienko.github.io/lab/taxis/

## Overview

`taxis` provides a 28-role orthogonal Subagent Atlas, Rezaei Best-Worst Method (BWM) + Zwicky morphological diversity scoring, cognitive phase non-overlap verification (`Discovery != Plan != Execute != Verify`, `author != verifier`, `W_i ∩ W_j = ∅`), and an Agent Orchestration Map compiler.

## Presets in the Browser Workbench

1. **Multi-Repo Release (`multi_repo_release`)** — Bernstein-disjoint release wave across Rust kernel and Python CLI.
2. **Red-Team Audit (`redteam_security_audit`)** — Discovery → reasoning → sanitization → Finder+Refuter verification.
3. **Synthesis Sprint (`synthesis_sprint`)** — Contradiction resolution via 15-lens divergence and BWM convergence.
4. **WAW Collision (`collision_demo`)** — Intentional write-write hazard on `src/shared.py` demonstrating overlap blocking.

## Invariants

- Every wave satisfies `W_i ∩ W_j = ∅` for parallel writers.
- Author and verifier roles stay separated across cognitive phases.
- All browser execution runs RAM-only with `connect-src 'none'` and emits a deterministic SHA-256 receipt.

## Install & MCP (JSON-RPC 2.0)

```bash
pip install "git+https://github.com/skupriienko/taxis.git"
uvx --from "git+https://github.com/skupriienko/taxis.git" taxis-mcp
```

```json
{
  "jsonrpc": "2.0",
  "mcpServers": {
    "taxis": {
      "command": "uvx",
      "args": ["--from", "git+https://github.com/skupriienko/taxis.git", "taxis-mcp"]
    }
  }
}
```
