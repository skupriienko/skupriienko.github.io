# Orchestration & Memory Suite (5 Packages)

- **Live Browser Workbench:** [https://skupriienko.github.io/lab/orchestration-memory/](https://skupriienko.github.io/lab/orchestration-memory/)
- **MCP-Enabled Package:** `mcp-chaining` (`v1.2.3`, `Apache-2.0`, entrypoint `mcp-chain`)

## Included Packages

| Package | Version | License | Rust | Interface | Role |
|---|---|---|---|---|---|
| `bounded-search` | `v1.1.3` | `MIT` | Yes | CLI / lib | 4-step token-capped search funnel (`exists → count → locate → window`) |
| `tool-chaining` | `v1.0.3` | `Apache-2.0` | Yes | CLI / lib | 10-class sliding-window meta-orchestrator |
| `mcp-chaining` | `v1.2.3` | `Apache-2.0` | Yes | CLI + MCP (`mcp-chain`) | Topological DAG FSM sub-loop pipelining |
| `expel` | `v1.1.3` | `MIT` | No | CLI / lib | SQLite FTS5 experiential error distillation |
| `concurrency-gate` | `v1.1.2` | `MIT` | Yes | CLI / lib | Bernstein R/W wave scheduler |

## MCP Configuration (`mcp-chaining`)

```json
{
  "jsonrpc": "2.0",
  "mcpServers": {
    "mcp-chaining": {
      "command": "uvx",
      "args": [
        "--from",
        "git+https://github.com/skupriienko/mcp-chaining.git",
        "mcp-chain"
      ]
    }
  }
}
```

## Related Workbenches

- [AI Lab Hub](/lab/)
- [safety-spec-harness — 8-Package Safety, Spec & Harness Suite](/lab/safety-spec-harness/)
- [qloom — 6-Plane Agent State & Bernstein Wave DAG](/lab/qloom/)
- [quipu — Typed @table Ledger & Double-Entry Math](/lab/quipu/)
