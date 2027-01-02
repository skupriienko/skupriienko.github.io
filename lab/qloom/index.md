# qloom — 6-Plane Agent State & Bernstein Wave DAG

- **Version:** `v2.0.5`
- **License:** `Apache-2.0`
- **Runtime:** Python 3.10+ · Pure Safe Rust (`qloom-rs`) · 0 runtime dependencies
- **MCP Server:** Yes (`qloom mcp`, JSON-RPC 2.0 over Stdio)
- **Live Browser Workbench:** [https://skupriienko.github.io/lab/qloom/](https://skupriienko.github.io/lab/qloom/)
- **Source Repository:** [https://github.com/skupriienko/qloom](https://github.com/skupriienko/qloom)

## Overview

`qloom` defines the **QLOOM/2.0** 6-plane algebraic agent state and handoff dialect (`@charter`, `@lattice`, `@weave`, `@contracts`, `@vault`, `@pulse`). It supports lossless **L4 → L0** context compaction, static **Bernstein R/W** parallel wave scheduling, and cryptographic **SHA-256 knot seals**.

## Interactive Presets

1. **`disjoint`** — All nodes share only read locks; scheduled parallel-safe in Wave 1.
2. **`wr_hazard`** — `worker_api` writes `src/routes.py` while `worker_tests` reads it; serialized into Wave 2.
3. **`ww_collision`** — Multiple workers contend on `W:{src/auth.py}`; isolated into sequential waves.

## Invariants

- **LAW_05 (Bernstein Disjointness):** `(W₁ ∩ W₂ = ∅) ∧ (W₁ ∩ R₂ = ∅) ∧ (R₁ ∩ W₂ = ∅)` for same-wave execution.
- **L4→L0 Projection:** Compacts context tiers while preserving charter constraints and focus pointers.
- **SHA-256 Knot Seal:** Canonical wire packet is hashed synchronously with FIPS 180-4 SHA-256.

## Install & MCP Configuration

```bash
pip install "git+https://github.com/skupriienko/qloom.git"
uvx --from "git+https://github.com/skupriienko/qloom.git" qloom mcp
```

```json
{
  "jsonrpc": "2.0",
  "mcpServers": {
    "qloom": {
      "command": "uvx",
      "args": [
        "--from",
        "git+https://github.com/skupriienko/qloom.git",
        "qloom",
        "mcp"
      ]
    }
  }
}
```

## Related Workbenches

- [AI Lab Hub](/lab/)
- [pause-effect — Prosodic Pause & 8k Skeletonizer](/lab/pause-effect/)
- [quipu — Typed @table Ledger & Double-Entry Math](/lab/quipu/)
- [mcp-spendguard — L7 MCP Proxy & OWASP MCP03](/lab/mcp-spendguard/)
