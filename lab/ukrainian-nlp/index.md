# Ukrainian NLP Lab — `ukrainian-stopwords` & `ukrainian-sentiment`

- **Canonical URL:** https://skupriienko.github.io/lab/ukrainian-nlp/
- **Repositories:**
  - https://github.com/skupriienko/ukrainian-stopwords (`v2.0.1`, `MIT`, 66★ / 17 forks)
  - https://github.com/skupriienko/ukrainian-sentiment (`v2.0.1`, `MIT`, 15★ / 5 forks)
- **Runtime Dependencies:** `0` (pure Python stdlib, no Rust core, no MCP server)
- **Browser Privacy:** `connect-src 'none'` — executes strictly in local browser RAM with deterministic SHA-256 execution receipts.

## Overview

This standalone workbench demonstrates two widely adopted MIT-licensed Ukrainian NLP packages in one offline pipeline:

1. **`ukrainian-stopwords`** — curated, categorized dictionary (~2,000 entries) for noise stripping in search, indexing, and topic modeling pipelines.
2. **`ukrainian-sentiment`** — lexicon-based Ukrainian sentiment polarity scorer with optional negation inversion (`не` / `без`).

## Installation

```bash
pip install ukrainian-stopwords
pip install ukrainian-sentiment
```

Or both together:

```bash
pip install ukrainian-stopwords ukrainian-sentiment
```

## Invariants

| Package | Version | License | Stars | Runtime Deps | Offline Deterministic |
| --- | --- | --- | --- | --- | --- |
| `ukrainian-stopwords` | `v2.0.1` | `MIT` | 66 | 0 | Yes |
| `ukrainian-sentiment` | `v2.0.1` | `MIT` | 15 | 0 | Yes |

## Related Workbenches

- [Онлайн Правопис-2026](https://skupriienko.github.io/pravopys/) — Ukrainian Orthography 2026 linter & formatter
- [pause-effect](https://skupriienko.github.io/lab/pause-effect/) — Zero-GPU sparse topic extractor & 8k context skeletonizer
- [eloquence-engine](https://skupriienko.github.io/lab/eloquence-engine/) — Multilingual rhetoric, cadence, and anti-slop auditor
- [AI Lab Hub](https://skupriienko.github.io/lab/)
