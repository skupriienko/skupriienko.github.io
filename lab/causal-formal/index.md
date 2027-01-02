# causal-formal — 5-Engine Causal & Formal Workbench

- **Lab Index:** #19
- **URL:** `https://skupriienko.github.io/lab/causal-formal/`
- **License:** `Apache-2.0`
- **Runtime:** Offline browser RAM-only (`connect-src 'none'; trusted-types 'none'`)

## Engines & Presets

1. **`causal-do`** — Pearlian `do()` backdoor-set finder, confounder blocker, ATE estimator, and Shapley attribution.
2. **`smt-cad`** — Parametric interval constraint solver (`[min, max]`, nominal check), flexure safety factor, and Kalman digital-twin residual check.
3. **`monosteer`** — Sparse concept steerer checking Gram-Schmidt orthogonality, sycophancy polarity flip, MDL bits saved, and drift sigma.
4. **`operad-capsule`** — Salted-leaf Merkle redactor, Winternitz PQ signature flag, and capability monotonicity check.
5. **`zpd-forge`** — ZPD curriculum planner (`0.30..0.85` target success band), MAP-Elites coverage, Kripke invariant flag, and Gittins index.

## CLI / MCP

```bash
pip install "git+https://github.com/skupriienko/causal-do.git"
```

```json
{
  "jsonrpc": "2.0",
  "mcpServers": {
    "causal-do": {
      "command": "uvx",
      "args": ["--from", "git+https://github.com/skupriienko/causal-do.git", "causal-do-mcp"]
    }
  }
}
```

## Related Workbenches

- [AI Lab Directory](/lab/)
- [formal-verify (#22)](/lab/formal-verify/)
- [probatio (#23)](/lab/probatio/)
