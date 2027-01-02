# `rationale-engine` — 5-Layer First-Principles Proposal Rationale

- **Canonical URL:** https://skupriienko.github.io/lab/rationale-engine/
- **Repository:** https://github.com/skupriienko/rationale-engine
- **Version:** `v2.0.5`
- **License:** `Apache-2.0`
- **Runtime:** Python 3.10+ (0 runtime deps) + Pure Safe Rust `cdylib`
- **MCP Entrypoint:** `rationale-engine mcp` (12 tools)

## Overview

Verifies engineering, strategy, and AI/ML proposals across 5 monotonic layers (L1 Axioms/CS, L2 Pre-Mortem/Threat, L3 Trade-off/Door, L4 Mechanism/Runtime, L5 Edge/Kill Criteria), enforcing code-fence isolation and One-Way Door rollback requirements.

## Installation

```bash
pip install "git+https://github.com/skupriienko/rationale-engine.git"
uvx --from "git+https://github.com/skupriienko/rationale-engine.git" rationale-engine mcp
```

## MCP Configuration (`jsonrpc: "2.0"`)

```json
{
  "jsonrpc": "2.0",
  "mcpServers": {
    "rationale-engine": {
      "command": "uvx",
      "args": ["--from", "git+https://github.com/skupriienko/rationale-engine.git", "rationale-engine", "mcp"]
    }
  }
}
```

## Invariants

- Monotonic L1 -> L5 layer ordering check.
- Fenced code blocks and inline code spans stripped before TODO/TBD checks.
- One-Way Door proposals fail without explicit falsifiable kill/rollback criteria.

## Sibling Workbenches

- [rostra](https://skupriienko.github.io/lab/rostra/)
- [siglum](https://skupriienko.github.io/lab/siglum/)
- [eloquence-engine](https://skupriienko.github.io/lab/eloquence-engine/)
- [AI Lab Hub](https://skupriienko.github.io/lab/)
