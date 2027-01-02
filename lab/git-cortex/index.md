# git-cortex v1.1.0 — Cognitive Memory & Focus Router

- **Lab Index:** #20
- **URL:** `https://skupriienko.github.io/lab/git-cortex/`
- **Version:** `v1.1.0`
- **License:** `MIT`
- **Pure Safe Rust:** Yes (`#![forbid(unsafe_code)]`)
- **MCP Command:** `git-cortex mcp` (19 Stdio MCP tools)

## Interactive Modes

1. **Reftable + `?mode=ro` SQLite FTS5 & 2-Hop PPR Recall Scorer** — real client-side BM25 lexical scoring combined with 2-hop Personalized PageRank over document link graphs.
2. **ZPD Spaced-Repetition Retention Curve** — computes `R = e^(-t/S)` across day horizons (`0, 1, 3, 7, 14, 30`), next review day, and post-review stability.
3. **Cowan `4±1` Operad Tunnel Focus Router** — partitions active tasks into bounded focus tunnel (3–5), warm shelf, and cold archive.

## Install & MCP

```bash
pip install "git+https://github.com/skupriienko/git-cortex.git"
```

```json
{
  "jsonrpc": "2.0",
  "mcpServers": {
    "git-cortex": {
      "command": "uvx",
      "args": ["--from", "git+https://github.com/skupriienko/git-cortex.git", "git-cortex", "mcp"]
    }
  }
}
```
