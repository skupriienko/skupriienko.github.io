# Safety, Spec & Harness Gates (8 Packages)

- **Live Browser Workbench:** [https://skupriienko.github.io/lab/safety-spec-harness/](https://skupriienko.github.io/lab/safety-spec-harness/)
- **Interface:** All 8 packages are standalone zero-dependency CLI/library gates (no MCP server script).

## Included Packages

| Package | Version | License | Rust | Role |
|---|---|---|---|---|
| `code-graph` | `v1.1.2` | `MIT` | Yes | AST call-graph & transitive blast-radius analyzer |
| `skill-scanner` | `v1.1.3` | `MIT` | Yes | Static security & prompt-injection guard for Agent Skills |
| `hook-guard` | `v1.1.3` | `MIT` | Yes | 8,000-character ceiling enforcer with head/tail preservation |
| `statefuzz` | `v1.1.2` | `MIT` | Yes | Deterministic 7-law FSM invariant fuzzer |
| `agent-sdlc` | `v1.1.3` | `MIT` | No | 6-phase spec-driven artifact loop gate |
| `ste-writer` | `v1.1.3` | `MIT` | Yes | ASD-STE100 Issue 9 & anti-fluff linter |
| `metaharness` | `v1.1.2` | `MIT` | Yes | Level-2 token-budget (<20k) & drift auditor |
| `skill-breed` | `v1.0.3` | `Apache-2.0` | Yes | 4-allele hybrid Agent Skill synthesizer |

## Quick Install

```bash
pip install "git+https://github.com/skupriienko/code-graph.git"
pip install "git+https://github.com/skupriienko/skill-scanner.git"
pip install "git+https://github.com/skupriienko/hook-guard.git"
pip install "git+https://github.com/skupriienko/statefuzz.git"
pip install "git+https://github.com/skupriienko/agent-sdlc.git"
pip install "git+https://github.com/skupriienko/ste-writer.git"
pip install "git+https://github.com/skupriienko/metaharness.git"
pip install "git+https://github.com/skupriienko/skill-breed.git"
```

## Related Workbenches

- [AI Lab Hub](/lab/)
- [mcp-spendguard — L7 MCP Proxy & OWASP MCP03](/lab/mcp-spendguard/)
- [orchestration-memory — 5-Package Orchestration & Memory Suite](/lab/orchestration-memory/)
- [pause-effect — Prosodic Pause & 8k Skeletonizer](/lab/pause-effect/)
