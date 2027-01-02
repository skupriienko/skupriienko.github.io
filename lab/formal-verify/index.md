# formal-verify — 5-Engine Formal Verification Suite

- **Lab Index:** #22
- **URL:** `https://skupriienko.github.io/lab/formal-verify/`
- **License:** `Apache-2.0`
- **Pure Safe Rust:** Yes (all 5 sibling packages)

## Engines

1. **`trifecta-guard`** (`trifecta-guard-mcp`) — Static Denning information-flow lattice prover (`U ∩ S ∩ E = ∅`), HMAC declassification check, and Dinic minimum capability cut.
2. **`idemp-wcet`** (`idemp-wcet-mcp`) — Band-semigroup retry idempotence (`f(f(s)) = f(s)`) and linear-time Thompson-NFA WCET fuel breaker.
3. **`exact-lens`** (`exact-lens-mcp`) — Exact `Z^8` SI dimensional balance and bidirectional Galois schema lens roundtrip (`ULP = 0`).
4. **`witness-parity`** (`witness-parity-mcp`) — Python vs Pure Safe Rust canonical SHA-256 Milner bisimulation and tautological oracle audit.
5. **`hermetic-atom`** (`hermetic-atom-mcp`) — `O(log N)` Merkle first-byte divergence bisection and crash-only POSIX AtomicTxn safety check.

## Install & MCP Example

```bash
pip install "git+https://github.com/skupriienko/trifecta-guard.git"
```

```json
{
  "jsonrpc": "2.0",
  "mcpServers": {
    "trifecta-guard": {
      "command": "uvx",
      "args": ["--from", "git+https://github.com/skupriienko/trifecta-guard.git", "trifecta-guard-mcp"]
    }
  }
}
```
