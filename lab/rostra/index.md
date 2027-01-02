# `rostra` — Adversarial Debate & Code Review Tribunal

- **Canonical URL:** https://skupriienko.github.io/lab/rostra/
- **Repository:** https://github.com/skupriienko/rostra
- **Version:** `v1.2.2`
- **License:** `Apache-2.0`
- **Runtime:** Python (0 runtime deps) + Safe Rust
- **MCP Entrypoint:** `rostra-mcp`

## Overview

English-only 164-rule multi-agent adversarial debate engine, L1–L5 rationale cross-examination, and concurrent code-review tribunal powered by Dung grounded argumentation, Pozner-Dodd probing, and STE-100 + Pause-Effect wire compression.

## Installation

```bash
pip install "git+https://github.com/skupriienko/rostra.git"
uvx --from "git+https://github.com/skupriienko/rostra.git" rostra-mcp
```

## MCP Configuration (`jsonrpc: "2.0"`)

```json
{
  "jsonrpc": "2.0",
  "mcpServers": {
    "rostra": {
      "command": "uvx",
      "args": ["--from", "git+https://github.com/skupriienko/rostra.git", "rostra-mcp"]
    }
  }
}
```

## Traditions & Modes

- `RATIONALE_L1_L5` — architecture and trade-off cross-examination.
- `CODE_REVIEW_TRIBUNAL` — Security Sentinel, Performance Engineer, and Lean Simplifier false-positive defeat.
- `COMMUNICATION_SCIENCE_AXIOMS` — Schopenhauer, Bentham, Povarnin, Voss/Bohm, and Mill Minority Dissent Shield.

## Sibling Workbenches

- [rationale-engine](https://skupriienko.github.io/lab/rationale-engine/)
- [roster-engine](https://skupriienko.github.io/lab/roster-engine/)
- [siglum](https://skupriienko.github.io/lab/siglum/)
- [AI Lab Hub](https://skupriienko.github.io/lab/)
