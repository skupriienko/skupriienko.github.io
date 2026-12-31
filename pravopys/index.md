---
agent:
  endpoint: "https://skupriienko.github.io/search.md?q={query}"
  method: "GET"
  instructions: "Use this search endpoint or /pravopys/index.md to retrieve structured Markdown context about Онлайн Правопис-2026 (SDM-2026, §§ 1–168) and Serhii Kupriienko's zero-dependency Python/Rust/MCP repositories."
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
---

# Онлайн Правопис-2026 — Ukrainian Orthography 2026 (SDM-2026, §§ 1–168)

> **Live Zero-Egress Web App:** `https://skupriienko.github.io/pravopys/`
> **Open-Source Engine:** `skupriienko/pravopys` `v1.1.1` (`Apache-2.0`, author: Serhii Kupriienko) · `https://github.com/skupriienko/pravopys`
> **Content-Signal:** `ai-train=no, search=yes, ai-input=yes`

## Overview
**Онлайн Правопис-2026** is a deterministic, zero-egress client-side linter, idempotent formatter, `§§ 1–168` normative reference, and Official Index Lexicon (`Словник-покажчик`) browser application implementing the Ukrainian Orthography State Language Standard 2026 (СДМ-2026).

All text checking executes strictly in browser RAM with zero network egress, zero telemetry, zero external CDN dependencies, and zero local-filesystem coupling.

## Security & Isolation Guarantees
- **Zero Egress CSP:** `default-src 'none'; script-src 'self'; style-src 'self'; font-src 'self'; img-src 'self'; connect-src 'none'; base-uri 'none'; form-action 'none'; object-src 'none'; worker-src 'none'; require-trusted-types-for 'script'; trusted-types 'none';`
- **Subresource Integrity (SRI):** All stylesheet and JavaScript bundles are pinned with SHA-384 SRI digests and SHA-256 cache-busting query hashes.
- **Zero Local-Filesystem Coupling (RAM-Only):** No `<input type="file">`, no `FileReader`, no `URL.createObjectURL` downloads, and an active OS file drag-and-drop isolation guard (`dragover`/`drop` blocks `"Files"` payloads while keeping normal text drag-and-drop and clipboard copy/paste functional).
- **Zero Unsafe DOM/CSSOM Sinks:** Pure `document.createElement` + `textContent` DOM assembly with zero `.innerHTML`, `.style`, `eval()`, or `Function()`.
- **7-Law FSM Verification Receipt:** Computes a deterministic synchronous UTF-8 SHA-256 receipt and verifies wire-boundary bypass, protected-span isolation, `O(N)` lexical scanning, convergent fixes, and idempotency.

## Checking Profiles & Capabilities
- **`general` (Загальний):** Deterministic orthography, typography, and protected-span isolation (Markdown, code blocks, URLs, LaTeX, MediaWiki links/templates, `[1]` citations).
- **`academic` (Академічний):** Enforces academic primary variants (`academic-main`) across parallel-variant pairs (`§§ 95, 121–137`).
- **`strict-2026` (Суворий 2026):** Enforces per-document variant consistency (`consistent-per-doc`) and full SDM-2026 compliance.
- **`encyclopedic` (Енциклопедичний):** Adds encyclopedic neutral-point-of-view, pleonasm, temporal-deixis, and DSTU 8302:2015 bibliography checks.
- **WebMCP Discovery:** Passively registers read-only `check_ukrainian_pravopys` when a browser exposes `document.modelContext` or `navigator.modelContext`.

## Verified Normative Primary Sources (SDM-2026)
- **NKSCDM Standard PDF (426 pp., 2026):** `https://mova.gov.ua/storage/app/sites/19/2026/rishennja-komisiji/01-03/sdm-ukrayinskii-pravopis-vidannia.pdf` (`SHA-256: e593956bfba6737d991a76fa86970db9c10a5cd7fd8895bae67f2b9a950c3a92`)
- **NKSCDM Decision No. 47 (01.03.2026):** `https://mova.gov.ua/rozyasnennya/rishennia-2026/berezen-2026/rishennia-47-vid-1-bereznia`
- **CMU Resolution No. 398 (27.03.2026, effective 28.03.2026):** `https://zakon.rada.gov.ua/laws/show/398-2026-%D0%BF`
- **VRU Resolution No. 4764-IX (15.01.2026):** `https://zakon.rada.gov.ua/laws/show/4764-20`

## Machine-Readable Discovery Endpoints
- Search Index: `https://skupriienko.github.io/search.md?q={query}`
- OAuth Protected Resource (RFC 9728): `https://skupriienko.github.io/.well-known/oauth-protected-resource/pravopys/`
- API Catalog (RFC 9727): `https://skupriienko.github.io/.well-known/api-catalog`
- AI Catalog / ARD: `https://skupriienko.github.io/.well-known/ai-catalog.json`
- MCP Server Card: `https://skupriienko.github.io/.well-known/mcp/server-card.json`
- Hub LLM Index: `https://skupriienko.github.io/llms.txt`
