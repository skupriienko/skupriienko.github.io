# Diamonds Workbench — 103 Focused Gate & Protocol Demos

- **Live Workbench:** https://skupriienko.github.io/lab/diamonds-workbench/
- **Deep-Link Format:** `#diamond=<repo-name>` (e.g., `#diamond=openvex-gate`, `#diamond=flowtoc`, `#diamond=meter-guard`)
- **Clusters Covered (8):** `agent-protocols`, `appsec-supply`, `code-ci-gates`, `cognitive-focus`, `compliance-finops`, `epistemic-logic`, `rhetoric-nlp`, `strategy-synthesis`

## Key Guarantees

- **Accurate Catalog Parity:** Contains all 103 diamond and open-core repositories (including `semver-gate`) with verified versions, SPDX licenses, `hasRust`, `hasMcp`, and `mcpArgs`.
- **Standard JSON-RPC 2.0:** Every MCP snippet emits `"jsonrpc": "2.0"` with exact `mcpArgs` (no invalid date-stamped `jsonrpc` field).
- **Honest CLI-Only Detection:** Omits MCP configuration snippets when `hasMcp === false` (`edi856-guard`, `ddex-gate`, `meter-guard`, `otel-breaker`, `specdrift`).
- **Offline & RAM-Only:** Runs under `connect-src 'none'` and emits a deterministic SHA-256 execution receipt for every run.
