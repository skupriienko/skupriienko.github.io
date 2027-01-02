# pause-effect — Prosodic Pause-Boundary Extractor & 8k Context Skeletonizer

- **Version:** `v2.0.5`
- **License:** `Apache-2.0`
- **Runtime:** Python 3.10+ · Rust `cdylib` (3.74x speedup) · 0 runtime dependencies
- **MCP Server:** Yes (`pause-effect mcp`, JSON-RPC 2.0 over Stdio)
- **Live Browser Workbench:** [https://skupriienko.github.io/lab/pause-effect/](https://skupriienko.github.io/lab/pause-effect/)
- **Source Repository:** [https://github.com/skupriienko/pause-effect](https://github.com/skupriienko/pause-effect)

## Overview

`pause-effect` exploits a structural writing invariant: authors place focal concepts immediately before prosodic pauses (periods, colons, semicolons, em-dashes, commas, and Markdown headings). By scanning only 2%–8% of tokens at verified pause boundaries—and masking URLs, emails, decimals, and SemVer strings—it runs at **533.70 ops/sec** without a GPU and compresses long documents strictly under the **8,000-character** agent hook ceiling.

## Interactive Presets

1. **`spec`** — AI Architecture Spec (English technical specification with URLs, SemVer, and decimals)
2. **`incident`** — Production Incident Postmortem (runaway MCP retry loop analysis)
3. **`uk`** — Ukrainian Encyclopedic Prose (multilingual Cyrillic pause-boundary extraction)

## Invariants

- **Zero-GPU Sparse Scan:** Inspects only punctuation pause anchors (`#`, `:`, `.`, `!`, `?`, `;`, `—`, `,`).
- **False-Pause Masking:** Strips URLs, emails, decimals, and abbreviations before scoring.
- **8,000-Char Hard Ceiling:** Skeleton output never exceeds 8,000 characters.
- **Deterministic Receipt:** Canonical input + ratio yields a reproducible SHA-256 execution digest.

## Install & MCP Configuration

```bash
pip install "git+https://github.com/skupriienko/pause-effect.git"
uvx --from "git+https://github.com/skupriienko/pause-effect.git" pause-effect mcp
```

```json
{
  "jsonrpc": "2.0",
  "mcpServers": {
    "pause-effect": {
      "command": "uvx",
      "args": [
        "--from",
        "git+https://github.com/skupriienko/pause-effect.git",
        "pause-effect",
        "mcp"
      ]
    }
  }
}
```

## Related Workbenches

- [AI Lab Hub](/lab/)
- [qloom — 6-Plane Agent State & Bernstein Wave DAG](/lab/qloom/)
- [eloquence-engine — Classical Rhetoric & Anti-Slop](/lab/eloquence-engine/)
- [quipu — Typed @table Ledger](/lab/quipu/)
