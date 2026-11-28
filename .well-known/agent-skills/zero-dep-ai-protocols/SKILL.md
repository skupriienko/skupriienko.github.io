---
name: zero-dep-ai-protocols
description: Use pause-effect, QLOOM/2.0, and QUIPU/2.0 zero-dependency Python/Rust protocols for sparse topic extraction, 8k context compaction, Bernstein parallel waves, and SHA-256 data provenance.
version: 1.0.0
---

# Zero-Dependency AI Protocols (`pause-effect`, `qloom`, `quipu`)

## Installation
```bash
pip install "git+https://github.com/skupriienko/pause-effect.git"
pip install "git+https://github.com/skupriienko/qloom.git"
pip install "git+https://github.com/skupriienko/quipu.git"
```

## Capabilities
1. **Sparse Topic Extraction (`pause-effect`):** Extracts focal concepts at `2%–8%` token scan rate (`533.70 ops/sec` with Rust `cdylib`) and compacts prompts under 8,000 characters with zero GPU.
2. **Algebraic Agent State (`qloom`):** 6-plane `.qloom` state with `L4->L0` compaction, Bernstein R/W race-free scheduling, and SHA-256 seals.
3. **Structured Data Standard (`quipu`):** 100% JSON bijection, typed `@table` grids, inline double-entry math, and taint tiers `T0–T3`.
