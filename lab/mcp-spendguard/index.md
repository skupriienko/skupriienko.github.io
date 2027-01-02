# mcp-spendguard — L7 MCP Proxy & OWASP MCP03:2025 Firewall

- **Version:** `v1.0.3`
- **License:** `Apache-2.0 (<200 Free)`
- **Runtime:** Python + Rust · FastAPI · Deterministic L7 Proxy (<0.11 ms overhead)
- **MCP Entrypoint:** `mcp-guard` (JSON-RPC 2.0 over Stdio)
- **Live Browser Workbench:** [https://skupriienko.github.io/lab/mcp-spendguard/](https://skupriienko.github.io/lab/mcp-spendguard/)
- **Source Repository:** [https://github.com/skupriienko/mcp-spendguard](https://github.com/skupriienko/mcp-spendguard)

## Overview

`mcp-spendguard` sits in front of MCP tool servers as a zero-LLM deterministic firewall enforcing:

1. **STDIO Sanitizer** — drops malformed or non-JSON-RPC `2.0` frames.
2. **OWASP MCP03:2025 Scanner** — neutralizes hidden Unicode bidi overrides (`U+202E`), prompt injection, and secret path exfiltration (`~/.ssh/id_rsa`).
3. **SHA-256 `mcp-lock.json` Pinning** — halts post-approval schema rug-pulls (CVE-2025-54136).
4. **3-Strike Loop Breaker** — trips circuit error `-32099` when an agent repeats identical failing tool calls.

## Interactive Scenarios

1. **`valid`** — Clean pinned `tools/call` (`search_docs`), forwarded in `0.08 ms`.
2. **`poison`** — Hidden `U+202E` bidi override + `~/.ssh/id_rsa` exfiltration attempt.
3. **`rugpull`** — Live tool schema hash diverges from `mcp-lock.json`.
4. **`loop`** — 3rd identical failing call trips `CIRCUIT_OPEN_NO_PROGRESS_LOOP (-32099)`.

## Install & MCP Configuration

```bash
pip install "git+https://github.com/skupriienko/mcp-spendguard.git"
uvx --from "git+https://github.com/skupriienko/mcp-spendguard.git" mcp-guard
```

```json
{
  "jsonrpc": "2.0",
  "mcpServers": {
    "mcp-spendguard": {
      "command": "uvx",
      "args": [
        "--from",
        "git+https://github.com/skupriienko/mcp-spendguard.git",
        "mcp-guard"
      ]
    }
  }
}
```

## Related Workbenches

- [AI Lab Hub](/lab/)
- [qloom — 6-Plane Agent State & Bernstein Wave DAG](/lab/qloom/)
- [safety-spec-harness — 8-Package Safety & Harness Suite](/lab/safety-spec-harness/)
- [quipu — Typed @table Ledger & Double-Entry Math](/lab/quipu/)
