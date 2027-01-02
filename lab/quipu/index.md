# quipu — Typed @table Ledger & Double-Entry Math

- **Version:** `v2.1.3`
- **License:** `Apache-2.0`
- **Runtime:** Python 3.10+ · Pure Safe Rust (`quipu-rs`) · 0 runtime dependencies
- **MCP Server:** Yes (`quipu mcp`, JSON-RPC 2.0 over Stdio)
- **Live Browser Workbench:** [https://skupriienko.github.io/lab/quipu/](https://skupriienko.github.io/lab/quipu/)
- **Source Repository:** [https://github.com/skupriienko/quipu](https://github.com/skupriienko/quipu)

## Overview

`quipu` is a zero-dependency structured data standard (**QUIPU/2.1**) designed for LLM agent payloads and tamper-evident ledgers. It provides **100% JSON bijection**, columnar `@table` grids that strip repeated keys, inline double-entry math (`^count`, `^net`), `T0–T3` taint decorators, and SHA-256 knot seals.

## Interactive Presets

1. **`ledger`** — Balanced FinOps double-entry ledger (`declared_count: 4`, `declared_net: 0`).
2. **`ci_audit`** — Multi-OS CI matrix (`linux_x86_64`, `macos_arm64`, `win_msys2`, `declared_net: 24`).
3. **`tamper`** — Tampered row test triggering a conservation error on `^net`.

## Invariants

- **100% JSON Bijection:** Columnar `@table` grids round-trip losslessly.
- **Conservation Check:** Verifies `^count == len(rows)` and `^net(col) == sum(col)`.
- **CWE-776 Safe:** Bounded aliases eliminate recursive YAML anchor bombs.
- **SHA-256 Knot Seal:** Canonical wire packet is hashed deterministically.

## Install & MCP Configuration

```bash
pip install "git+https://github.com/skupriienko/quipu.git"
uvx --from "git+https://github.com/skupriienko/quipu.git" quipu mcp
```

```json
{
  "jsonrpc": "2.0",
  "mcpServers": {
    "quipu": {
      "command": "uvx",
      "args": [
        "--from",
        "git+https://github.com/skupriienko/quipu.git",
        "quipu",
        "mcp"
      ]
    }
  }
}
```

## Related Workbenches

- [AI Lab Hub](/lab/)
- [qloom — 6-Plane Agent State & Bernstein Wave DAG](/lab/qloom/)
- [mcp-spendguard — L7 MCP Proxy & OWASP MCP03](/lab/mcp-spendguard/)
- [pause-effect — Prosodic Pause & 8k Skeletonizer](/lab/pause-effect/)
