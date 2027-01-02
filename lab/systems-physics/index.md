# Systems Physics — Readiness, Percolation, USL & Keystone SPOFs

- **Live Workbench:** https://skupriienko.github.io/lab/systems-physics/
- **Repositories (all `v1.0.1`, Pure Safe Rust + Python):**
  - `agent-ready` (`Apache-2.0`, MCP: `["agent-ready-mcp"]`) — https://github.com/skupriienko/agent-ready
  - `context-cascade` (`Apache-2.0`, MCP: `["context-cascade-mcp"]`) — https://github.com/skupriienko/context-cascade
  - `percolate-sre` (`Apache-2.0 (<200 Free)`, MCP: `["percolate-sre-mcp"]`) — https://github.com/skupriienko/percolate-sre
  - `amdahl-liebig` (`Apache-2.0`, MCP: `["amdahl-liebig-mcp"]`) — https://github.com/skupriienko/amdahl-liebig
  - `contra-lex` (`Apache-2.0 (<200 Free)`, MCP: `["contra-lex-mcp"]`) — https://github.com/skupriienko/contra-lex
  - `keystone-org` (`Apache-2.0`, MCP: `["keystone-org-mcp"]`) — https://github.com/skupriienko/keystone-org

## Closed-Form Models

- **Gunther USL:** `C(N) = N / (1 + alpha*(N-1) + beta*N*(N-1))` and retrograde ceiling `N_max = round(sqrt((1 - alpha) / beta))`.
- **Liebig Barrel:** Minimum resource stave headroom across CPU, I/O, and token quota.
- **Percolation SRE:** Blast radius scaling and load-shed trigger when `p_fail >= p_c`.
- **Contra-Lex:** Obligation asymmetry index `(customer_shall - provider_shall) / (customer_shall + provider_shall)`.
- **Keystone Org:** Collapse-to-footprint ratio detecting single-point-of-failure nodes.

## MCP Configuration (JSON-RPC 2.0)

```json
{
  "jsonrpc": "2.0",
  "mcpServers": {
    "agent-ready": { "command": "uvx", "args": ["--from", "git+https://github.com/skupriienko/agent-ready.git", "agent-ready-mcp"] },
    "amdahl-liebig": { "command": "uvx", "args": ["--from", "git+https://github.com/skupriienko/amdahl-liebig.git", "amdahl-liebig-mcp"] }
  }
}
```
