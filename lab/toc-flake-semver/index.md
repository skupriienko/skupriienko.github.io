# TOC Flow, Flake Chaos & SemVer AST Gate

- **Live Workbench:** https://skupriienko.github.io/lab/toc-flake-semver/
- **Repositories (all `Apache-2.0`, Pure Safe Rust + Python):**
  - `flowtoc` (`v1.0.2`, MCP: `["flowtoc-mcp"]`) — https://github.com/skupriienko/flowtoc
  - `flakegate` (`v1.0.2`, MCP: `["flakegate-mcp"]`) — https://github.com/skupriienko/flakegate
  - `semver-gate` (`v1.0.4`, MCP: `["semver-gate", "mcp"]`) — https://github.com/skupriienko/semver-gate
  - `conda-polyglot-lock` (`v1.0.2`, MCP: `["conda-polyglot-lock-mcp"]`) — https://github.com/skupriienko/conda-polyglot-lock

## Presets

1. `toc_muda` — Goldratt wait-state muda vs coding hours and bus-factor=1 modules.
2. `flake_chaos` — SplitMix64 clock/seed/order flake risk detection.
3. `semver_diff` — Public Python AST breaking-change detection.
4. `conda_lock` — Conda / Python / Rust lockfile hash pinning audit.

## MCP Configuration (JSON-RPC 2.0)

```json
{
  "jsonrpc": "2.0",
  "mcpServers": {
    "flowtoc": { "command": "uvx", "args": ["--from", "git+https://github.com/skupriienko/flowtoc.git", "flowtoc-mcp"] },
    "flakegate": { "command": "uvx", "args": ["--from", "git+https://github.com/skupriienko/flakegate.git", "flakegate-mcp"] },
    "semver-gate": { "command": "uvx", "args": ["--from", "git+https://github.com/skupriienko/semver-gate.git", "semver-gate", "mcp"] },
    "conda-polyglot-lock": { "command": "uvx", "args": ["--from", "git+https://github.com/skupriienko/conda-polyglot-lock.git", "conda-polyglot-lock-mcp"] }
  }
}
```
