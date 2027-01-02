# `siglum` — Open Knowledge Format (OKF) v0.3 Engine

- **Canonical URL:** https://skupriienko.github.io/lab/siglum/
- **Repository:** https://github.com/skupriienko/siglum
- **Version:** `v0.1.3`
- **License:** `Apache-2.0`
- **Runtime:** Python (0 runtime deps) + Pure Safe Rust core
- **MCP Entrypoint:** `siglum-mcp`

## Overview

Validates Open Knowledge Format (OKF) v0.3 knowledge artifacts, tracking human vs. machine trust tiers, stale-verification decay (`I204`), deprecation lineage (`E206`), and bundle root path containment (`E301`).

## Installation

```bash
pip install "git+https://github.com/skupriienko/siglum.git"
uvx --from "git+https://github.com/skupriienko/siglum.git" siglum-mcp
```

## MCP Configuration (`jsonrpc: "2.0"`)

```json
{
  "jsonrpc": "2.0",
  "mcpServers": {
    "siglum": {
      "command": "uvx",
      "args": ["--from", "git+https://github.com/skupriienko/siglum.git", "siglum-mcp"]
    }
  }
}
```

## Diagnostics

- `I204`: All `verified` events precede `generated.at` — trust tier drops to `unverified`.
- `E206`: `superseded_by` requires `status: deprecated`.
- `E301`: Resource path escapes OKF bundle root.

## Sibling Workbenches

- [rationale-engine](https://skupriienko.github.io/lab/rationale-engine/)
- [rostra](https://skupriienko.github.io/lab/rostra/)
- [quipu](https://skupriienko.github.io/lab/quipu/)
- [AI Lab Hub](https://skupriienko.github.io/lab/)
