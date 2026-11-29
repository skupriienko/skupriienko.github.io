---
name: eloquence-human-presentation
type: Skill
description: Use eloquence-engine v2.1.0 (Python + Rust C-ABI, 0 deps) to audit human-facing prose, enforce context-gated ASD-STE100 Issue 9 on technical docs, and verify 7-Law Rhetorical FSM structure.
version: "2.1.0"
---

# Eloquence Human Presentation (`eloquence-engine v2.1.0`)

Use `eloquence-engine` (`https://github.com/skupriienko/eloquence-engine`) when generating or reviewing **human-facing prose** across 8 domains, 8 audiences, 8 intents, 16 target surfaces, and 10+ languages:

1. **Plan:** `eloquence-engine plan --audience executive_board --intent persuade_decide --target executive_brief`
2. **Polish:** `eloquence-engine polish --file draft.md --replace-jargon`
3. **Context-Gated ASD-STE100:** `eloquence-engine ste100 --file runbook.md --target docs_runbook --enforce-context-gate --json` (automatically disabled for non-English prose, speeches, storytelling, and personal notes)
4. **Rhetorical FSM & 6-Stage Chain:** `eloquence-engine chain --file draft.md --target rfc_adr_memo --json`
5. **10-Tool MCP Server:** `eloquence-engine mcp`
