---
name: mcp-security-hardening
description: Harden Model Context Protocol (MCP) servers against OWASP MCP03:2025 tool poisoning, schema rug-pulls, STDIO corruption, and runaway 40M-token retry loops using mcp-trust-spend-guard.
version: 1.0.0
---

# MCP Security Hardening (`mcp-trust-spend-guard`)

## Installation
```bash
pip install "git+https://github.com/skupriienko/mcp-trust-spend-guard.git"
```

## Capabilities
1. **SHA-256 Lockfile (`mcp-lock.json`):** Pins tool schemas to block `CVE-2025-54136` rug-pulls in `~0.08 ms/call`.
2. **OWASP MCP03 Scanner:** Detects Unicode Bidi trojans, `~/.ssh/id_rsa` / `.env` exfiltration, and `LD_PRELOAD` / `NODE_OPTIONS` hijacks.
3. **3-Strike Loop Breaker:** Halts identical non-progressing retries (`-32099`) and records savings in a SQLite WAL WORM vault.
