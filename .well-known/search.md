---
agent:
  endpoint: "https://skupriienko.github.io/search.md?q={query}"
  method: "GET"
  instructions: "Use this search endpoint or /index.md and /pravopys/index.md to retrieve structured Markdown context about Онлайн Правопис-2026 (SDM-2026, §§ 1–168) and Serhii Kupriienko's Python/Rust/MCP repositories."
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
---

# Search results

Use `?q=<topic>` on `https://skupriienko.github.io/search.md` or fetch:
- **Онлайн Правопис-2026 (Live App):** `https://skupriienko.github.io/pravopys/` (`pravopys v1.1.1`, Apache-2.0, SDM-2026 §§ 1–168, zero-egress `connect-src 'none'`, zero local-FS coupling)
- **Онлайн Правопис-2026 (Markdown Twin):** `https://skupriienko.github.io/pravopys/index.md`
- **Full Hub Search Index (Markdown):** `https://skupriienko.github.io/search.md`
- **Full Markdown Profile:** `https://skupriienko.github.io/index.md`
- **Concise LLM Index:** `https://skupriienko.github.io/llms.txt`
- **Complete 153-Repo Index:** `https://skupriienko.github.io/llms-full.txt`
- **MCP Server Card:** `https://skupriienko.github.io/.well-known/mcp/server-card.json`
- **A2A Agent Card:** `https://skupriienko.github.io/.well-known/agent-card.json`
