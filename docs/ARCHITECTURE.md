# Architecture: `skupriienko.github.io` (Interactive AI Lab & Catalog Hub)

`skupriienko.github.io` is the zero-framework, static **Interactive AI Lab & Global Open-Source Catalog Hub** (`https://skupriienko.github.io/`). It showcases **150 public zero-dependency Python, Pure Safe Rust (`#![forbid(unsafe_code)]`), and Stdio MCP repositories** across **9 discovery clusters**, led by the golden exemplar **`grayck`** (deontic interlingua compiler with dual-tier binary ROBDD prover).

## Static Site & Security Architecture (ASCII Diagram)

```text
+-----------------------------------------------------------------------+
|  GitHub Pages Edge: `https://skupriienko.github.io/`                  |
|  - Semantic HTML5 + Vanilla ES6+ + Self-Hosted Fonts (Zero Framework) |
+-----------------------------------------------------------------------+
                                   |
                                   v
+-----------------------------------------------------------------------+
|  Security & Integrity Layer                                           |
|  - Strict CSP : `default-src 'none'`, `require-trusted-types-for`     |
|  - Trusted Types policy : `trusted-types goog#html`                   |
|  - SHA-384 SRI on consolidated `styles.min.css` and `app.min.js`      |
+-----------------------------------------------------------------------+
                                   |
                                   v
+-----------------------------------------------------------------------+
|  Discovery & Interactive Layer                                        |
|  - 18-tab zero-install Live Browser AI Lab (`#ai-lab`)                |
|  - WebMCP & `.well-known/*` Agent Discovery metadata                  |
|  - 9-Cluster catalog linking 150 public repos (incl. `grayck`)        |
+-----------------------------------------------------------------------+
```

## Key Architectural Artifacts

| Artifact / Feature | Responsibility | Security / Performance Guarantee |
| :--- | :--- | :--- |
| `README.md` | Public hub overview | Synced counts (150 public repos, 9 clusters, `grayck` highlight) |
| `styles.min.css` | Consolidated styling | Protected by SHA-384 Subresource Integrity (SRI) |
| `app.min.js` | Vanilla ES6+ interactive lab | Zero frameworks; protected by SHA-384 SRI + Trusted Types |
| `.well-known/*` | Agent discovery metadata | Enables machine-readable WebMCP / agent discovery |
| Self-hosted fonts | Typography assets | Zero third-party font CDN requests / zero tracking |

## Core Security & Quality Invariants

1. **Zero Framework Overhead:** Pure Vanilla ES6+ and semantic HTML5—no React/Next.js runtime bundle bloat.
2. **Strict Content Security Policy (CSP):** `default-src 'none'` with explicit allowlists and `require-trusted-types-for 'script'`.
3. **SHA-384 Subresource Integrity (SRI):** Every consolidated stylesheet (`styles.min.css`) and script (`app.min.js`) carries a SHA-384 integrity hash.
4. **Zero Third-Party Tracking:** Self-hosted fonts and zero external analytics beacons.
5. **Zero Private Repo Leaks:** Public catalog strictly excludes all private/quarantined repositories.
6. **Agent-Ready Discovery:** Exposes `.well-known/*` metadata and WebMCP compatibility alongside human-readable HTML.

## Visitor & Agent Request Flow

1. **Static Fetch:** GitHub Pages serves semantic HTML5 with strict CSP headers/meta tags.
2. **Integrity Check:** Browser verifies SHA-384 SRI hashes on `styles.min.css` and `app.min.js` before execution.
3. **Interactive Lab:** Visitors run 18 browser-native demos (`#ai-lab`) with zero signup and zero backend API calls.
4. **Agent Discovery:** AI agents fetch `.well-known/*` metadata and structured HTML links to discover public repositories.

## Performance & Resource Profile

| Metric | Target | Architecture Mechanism |
| :--- | :--- | :--- |
| Framework runtime JS | `0 KB` | Vanilla ES6+ |
| External font requests | `0` | Self-hosted font files |
| Third-party trackers | `0` | Strict CSP (`default-src 'none'`) |
| Lighthouse / Core Web Vitals | `95–100` | Minified consolidated CSS/JS + static HTML |

## AIAG-VDA FMEA (Failure Modes & Effects Analysis)

| # | Failure Mode | Effect | S | O | D | RPN | Mitigation |
| :---: | :--- | :--- | :---: | :---: | :---: | :---: | :--- |
| 1 | Stale SHA-384 SRI hash after rebuild | Browser blocks `app.min.js` / CSS | 9 | 3 | 2 | 54 | Regenerate SRI hashes whenever bundles change |
| 2 | CSP violation on new inline script | Broken interactive lab tab | 8 | 3 | 2 | 48 | Test under `default-src 'none'` + Trusted Types |
| 3 | Private repo name leaked in catalog | Confidentiality breach | 10 | 2 | 2 | 40 | Explicit zero-leak check before publish |
| 4 | Trusted Types sink error in ES6+ | Runtime exception in Chromium | 7 | 3 | 2 | 42 | Keep DOM updates within `goog#html` policy |
| 5 | Outdated repo counts in README | Drift vs. `github.com/skupriienko` | 4 | 4 | 2 | 32 | Sync counts against portfolio baseline |
| 6 | Broken anchor link (`#ai-lab`) | Poor UX from GitHub profile | 5 | 2 | 2 | 20 | Verify fragment IDs match rendered HTML |

## Security & Privacy Posture

- **Zero Backend / Zero Database:** Pure static assets hosted on GitHub Pages.
- **No Cookies, No Signup, No Telemetry:** All 18 live browser lab tabs execute client-side.
- **Defense in Depth:** Strict CSP + Trusted Types + SHA-384 SRI + self-hosted fonts.

## Catalog Alignment Summary
- **Flagship Golden Exemplar:** `grayck` (`v0.1.0` zero-gray deontic interlingua compiler, dual-tier binary ROBDD prover `<=64` vars, `@rule_contract` HD=1 flip-test verifier, Pure Safe Rust worker `13.62x`, 6-tool MCP).
- **38+ OSS Core Protocols & Tooling** (`pause-effect`, `mcp-spendguard`, `qloom`, `quipu`, `git-cortex`, `eloquence-engine`, `rationale-engine`, `pravopys`, `roster-engine`, `siglum`, `rostra`, `taxis`, `agent-ready`, `context-cascade`, `verbwire`, `symlease`, `semver-gate`, etc.).
- **67 Public Applied Research Prototypes** across 8 technical clusters.
- **31 Business / Regulatory / FinOps Gateways** (EU CRA CSAF/OpenVEX, PCI DSS 6.4.3, WBCSD PACT v3, DORA, Peppol, KSeF, Veri*factu, etc.).

## Maintenance Workflow
1. Rebuild `styles.min.css` and `app.min.js` when adding lab tabs, and immediately update SHA-384 SRI hashes.
2. Verify CSP compliance and zero console errors in Chromium/Firefox.
3. Confirm `.well-known/*` agent discovery metadata stays valid.
4. Keep `README.md` counts aligned with `github.com/skupriienko`.

## Agent & Human Compatibility
- Semantic HTML5 landmarks for screen readers and crawlers.
- `.well-known/*` metadata for automated agent discovery.
- WebMCP hooks for browser-native AI agent interaction.
- Clean Markdown `README.md` mirroring key live-site metrics.

## Summary of Design Goals
- Fast, secure, zero-framework static showcase.
- Verified CSP + Trusted Types + SHA-384 SRI hardening.
- Accurate 150-repo / 9-cluster public catalog.
- Zero private repo leakage.

## Browser Compatibility & Deployment
- Deployed automatically via GitHub Pages from static repository assets.
- Verified against strict CSP (`default-src 'none'`, `require-trusted-types-for 'script'`, `trusted-types goog#html`).
- Zero build step required for basic HTML/Markdown inspection.
- Works offline once cached by the browser service/HTTP cache.
- Mobile and desktop responsive layout with zero third-party scripts.
- All links resolve to public GitHub repositories with zero private references.
