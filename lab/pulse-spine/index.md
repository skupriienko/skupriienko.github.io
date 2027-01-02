# pulse-spine v1.0.1 — SQLite WAL Event Broker & W3C Trace

- **Lab Index:** #21
- **URL:** `https://skupriienko.github.io/lab/pulse-spine/`
- **Version:** `v1.0.1`
- **License:** `Apache-2.0`
- **MCP Command:** `pulse-spine-mcp`

## Interactive Modes

1. **SQLite WAL Frame Sequencer** — monotonic LSN assignment, chained frame SHA-256 checksums, and checkpoint threshold simulation.
2. **W3C `traceparent` Validator & Span Correlator** — validates `00-<32hex>-<16hex>-<2hex>` headers, rejects all-zero trace/parent IDs, decodes sampled bit, and rolls up correlated span durations.
3. **PII-Redacted DLQ JSONL Replay Inspector** — redacts Bearer tokens, API keys (`sk-`, `pk-`, `ghp-`, `xoxb-`), email addresses, SSNs, and IPv4 addresses directly in browser RAM.

## Install & MCP

```bash
pip install "git+https://github.com/skupriienko/pulse-spine.git"
```

```json
{
  "jsonrpc": "2.0",
  "mcpServers": {
    "pulse-spine": {
      "command": "uvx",
      "args": ["--from", "git+https://github.com/skupriienko/pulse-spine.git", "pulse-spine-mcp"]
    }
  }
}
```
