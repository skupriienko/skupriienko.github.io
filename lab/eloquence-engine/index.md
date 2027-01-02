# `eloquence-engine` — Classical Rhetoric, Cadence & Anti-Slop Auditor

- **Canonical URL:** https://skupriienko.github.io/lab/eloquence-engine/
- **Repository:** https://github.com/skupriienko/eloquence-engine
- **Version:** `v2.5.2`
- **License:** `Apache-2.0`
- **Runtime:** Python 3.10+ (0 runtime deps) + Rust `cdylib`
- **MCP Entrypoint:** `eloquence-engine mcp`

## Overview

Universal deterministic human-presentation, classical rhetoric, cadence (`sigma`), euphony, and anti-slop engine featuring context-gated ASD-STE100 Issue 9, a 7-Law Rhetorical FSM, and multilingual UTF-8 / CJK support.

## Installation

```bash
pip install "git+https://github.com/skupriienko/eloquence-engine.git"
uvx --from "git+https://github.com/skupriienko/eloquence-engine.git" eloquence-engine mcp
```

## MCP Configuration (`jsonrpc: "2.0"`)

```json
{
  "jsonrpc": "2.0",
  "mcpServers": {
    "eloquence-engine": {
      "command": "uvx",
      "args": ["--from", "git+https://github.com/skupriienko/eloquence-engine.git", "eloquence-engine", "mcp"]
    }
  }
}
```

## Invariants

- **Zero Runtime Dependencies:** runs offline with Python stdlib and optional Rust C-ABI accelerator.
- **Context-Gated ASD-STE100:** activates on `docs_runbook` and `rfc_adr_memo` for English prose, automatically suppressed on Cyrillic/CJK text.
- **Deterministic Receipts:** browser workbench emits SHA-256 execution receipts strictly in RAM (`connect-src 'none'`).

## Sibling Workbenches

- [pause-effect](https://skupriienko.github.io/lab/pause-effect/)
- [rationale-engine](https://skupriienko.github.io/lab/rationale-engine/)
- [ukrainian-nlp](https://skupriienko.github.io/lab/ukrainian-nlp/)
- [AI Lab Hub](https://skupriienko.github.io/lab/)
