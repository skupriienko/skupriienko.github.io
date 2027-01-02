# Logos & Kredo — Borrow-Checker for Arguments & Decisions

- **Live Workbench:** https://skupriienko.github.io/lab/logos-kredo/
- **Repositories (all `Apache-2.0`):**
  - `argborrow` (`v1.0.2`, Rust + Python, MCP: `["argborrow-mcp"]`) — https://github.com/skupriienko/argborrow
  - `kredo-gate` (`v0.1.2`, Python, MCP: `["kredo-gate-mcp"]`) — https://github.com/skupriienko/kredo-gate
  - `decidestack` (`v1.0.2`, Rust + Python, MCP: `["decidestack-mcp"]`) — https://github.com/skupriienko/decidestack
  - `shoshin-gate` (`v1.0.2`, Rust + Python, MCP: `["shoshin-gate-mcp"]`) — https://github.com/skupriienko/shoshin-gate
  - `lexblame` (`v1.0.2`, Rust + Python, MCP: `["lexblame-mcp"]`) — https://github.com/skupriienko/lexblame

## Presets

1. `borrow_check` — Flags double-moved evidence (`E0382`) and unbounded quantifiers (`E0511`).
2. `kredo_veto` — Blocks hard-veto violations (`KREDO_CONSTITUTIONAL_VETO`).
3. `popper_ledger` — Checks falsifiability criteria on hypotheses.
4. `shoshin_pr` — Anonymized PR review and hot-loop Rust extraction hints.
5. `lex_blame` — Statutory amendment diffing and audit-field removal checks.

## MCP Configuration (JSON-RPC 2.0)

```json
{
  "jsonrpc": "2.0",
  "mcpServers": {
    "argborrow": { "command": "uvx", "args": ["--from", "git+https://github.com/skupriienko/argborrow.git", "argborrow-mcp"] },
    "kredo-gate": { "command": "uvx", "args": ["--from", "git+https://github.com/skupriienko/kredo-gate.git", "kredo-gate-mcp"] }
  }
}
```
