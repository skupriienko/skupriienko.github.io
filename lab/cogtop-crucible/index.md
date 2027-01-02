# Cogtop & Crucible — Cognitive Load, HabitOps & IFR Synthesis

- **Live Workbench:** https://skupriienko.github.io/lab/cogtop-crucible/
- **Repositories:**
  - `cogtop` (`v1.0.2`, `MIT`, Rust + Python, MCP: `["cogtop-mcp"]`) — https://github.com/skupriienko/cogtop
  - `habitops-diff` (`v1.0.2`, `MIT`, Rust + Python, MCP: `["habitops-diff-mcp"]`) — https://github.com/skupriienko/habitops-diff
  - `tradeoff-crucible` (`v1.0.2`, `Apache-2.0`, Python, MCP: `["tradeoff-crucible-mcp"]`) — https://github.com/skupriienko/tradeoff-crucible
  - `myelingc` (`v1.0.2`, `MIT`, Rust + Python, MCP: `["myelingc-mcp"]`) — https://github.com/skupriienko/myelingc

## Presets

1. `cogtop_load` — Miller working-memory WIP gate (`limit = 4`) and context-switch load scoring.
2. `habitops_diff` — Infrastructure-as-code diff for engineering habits.
3. `tradeoff_crucible` — 39×39 contradiction matrix and Ideal Final Result (IFR) synthesis.
4. `myelin_gc` — Mark-and-sweep garbage collection for stale PKM notes.

## MCP Configuration (JSON-RPC 2.0)

```json
{
  "jsonrpc": "2.0",
  "mcpServers": {
    "cogtop": { "command": "uvx", "args": ["--from", "git+https://github.com/skupriienko/cogtop.git", "cogtop-mcp"] },
    "tradeoff-crucible": { "command": "uvx", "args": ["--from", "git+https://github.com/skupriienko/tradeoff-crucible.git", "tradeoff-crucible-mcp"] }
  }
}
```
