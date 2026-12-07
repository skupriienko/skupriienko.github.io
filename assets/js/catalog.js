/**
 * Curated public repository catalog for Serhii Kupriienko (@skupriienko).
 * 96 public repositories: 30 core protocols/tools + semver-gate + 65 BWI diamonds & commercial gateways.
 */

export const DOMAIN_CLUSTERS = Object.freeze([
  { id: "all", label: "All 96", labelUk: "Усі 96" },
  { id: "agent-protocols", label: "Agent Protocols", labelUk: "Протоколи агентів" },
  { id: "code-ci-gates", label: "Code & CI Gates", labelUk: "Код і CI-гейти" },
  { id: "appsec-supply", label: "AppSec & Supply Chain", labelUk: "AppSec і безпека" },
  { id: "epistemic-logic", label: "Epistemic Logic", labelUk: "Епістемічна логіка" },
  { id: "strategy-triz", label: "Strategy & TRIZ", labelUk: "Стратегія і ТРВЗ" },
  { id: "cognitive-focus", label: "Cognitive & Focus", labelUk: "Когнітивний фокус" },
  { id: "rhetoric-nlp", label: "Rhetoric & NLP", labelUk: "Риторика і NLP" },
]);

export const CURATED_REPOS = Object.freeze(
[
  {
    "name": "pause-effect",
    "track": "core-protocols",
    "cluster": "rhetoric-nlp",
    "lenses": [
      "all",
      "ai-protocols",
      "python-rust",
      "nlp-data"
    ],
    "hasRust": true,
    "hasMcp": true,
    "isDiamond": false,
    "version": "v2.0.0",
    "license": "MIT",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-11-27T12:38:47Z",
    "featuredRank": 1,
    "stack": [
      "Python 3.10+",
      "Rust cdylib",
      "MCP",
      "0 Deps"
    ],
    "summary": "Prosodic pause-boundary sparse topic extractor (1/15–1/50 tokens), zero-GPU 8k context skeletonizer, and cadence profiler running at 533.70 ops/sec (3.74x Rust C-ABI speedup).",
    "summaryUk": "Розріджений екстрактор тем за межами просодичних пауз (1/15–1/50 токенів), 8k-скелетонізатор контексту без GPU та профілювальник каденсу зі швидкістю 533.70 ops/sec (прискорення Rust C-ABI 3.74x).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/pause-effect.git\"",
    "url": "https://github.com/skupriienko/pause-effect"
  },
  {
    "name": "mcp-trust-spend-guard",
    "track": "open-core",
    "cluster": "appsec-supply",
    "lenses": [
      "all",
      "appsec-finops",
      "ai-protocols",
      "python-rust"
    ],
    "hasRust": true,
    "hasMcp": true,
    "isDiamond": false,
    "version": "v1.0.0",
    "license": "Apache-2.0 (<200 Free)",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-11-26T23:54:40Z",
    "featuredRank": 2,
    "stack": [
      "Python",
      "Rust",
      "FastAPI",
      "OWASP MCP03"
    ],
    "summary": "Deterministic L7 MCP proxy (<0.11 ms overhead) enforcing SHA-256 mcp-lock.json pinning, OWASP MCP03:2025 anti-poisoning scans, STDIO sanitization, and a 3-strike token-loop circuit breaker.",
    "summaryUk": "Детермінований L7 MCP-проксі (<0.11 мс) із SHA-256 пінінгом схем mcp-lock.json, сканером OWASP MCP03:2025, очищенням STDIO та 3-кроковим запобіжником зациклень токенів.",
    "installCmd": "pip install \"git+https://github.com/skupriienko/mcp-trust-spend-guard.git\"",
    "url": "https://github.com/skupriienko/mcp-trust-spend-guard"
  },
  {
    "name": "qloom",
    "track": "core-protocols",
    "cluster": "agent-protocols",
    "lenses": [
      "all",
      "ai-protocols",
      "python-rust"
    ],
    "hasRust": false,
    "hasMcp": true,
    "isDiamond": false,
    "version": "v2.0.0",
    "license": "MIT",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-11-25T16:57:01Z",
    "featuredRank": 3,
    "stack": [
      "Python 3.10+",
      "QLOOM/2.0",
      "MCP",
      "0 Deps"
    ],
    "summary": "6-plane algebraic agent state and handoff dialect (@charter..@pulse) with lossless L4→L0 context compaction, Bernstein R/W parallel wave scheduling, and SHA-256 knot seals.",
    "summaryUk": "6-площинний алгебраїчний діалект стану агентів (@charter..@pulse) із безвтратним стисненням L4→L0, плануванням паралельних хвиль за Бернштейном і SHA-256 печатками.",
    "installCmd": "pip install \"git+https://github.com/skupriienko/qloom.git\"",
    "url": "https://github.com/skupriienko/qloom"
  },
  {
    "name": "quipu",
    "track": "core-protocols",
    "cluster": "agent-protocols",
    "lenses": [
      "all",
      "ai-protocols",
      "python-rust"
    ],
    "hasRust": false,
    "hasMcp": true,
    "isDiamond": false,
    "version": "v2.0.0",
    "license": "MIT",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-11-25T16:56:43Z",
    "featuredRank": 4,
    "stack": [
      "Python 3.10+",
      "QUIPU/2.0",
      "MCP",
      "0 Deps"
    ],
    "summary": "Zero-dependency structured data standard with 100% JSON bijection, typed @table grids without key repetition, inline double-entry math (^sum, ^net), T0–T3 taint tiers, and SHA-256 seals.",
    "summaryUk": "Стандарт структурованих даних із нулем залежностей, 100% бієкцією з JSON, типізованими таблицями @table, вбудованою подвійною бухгалтерією та SHA-256 контролем цілісності.",
    "installCmd": "pip install \"git+https://github.com/skupriienko/quipu.git\"",
    "url": "https://github.com/skupriienko/quipu"
  },
  {
    "name": "eloquence-engine",
    "track": "core-protocols",
    "cluster": "rhetoric-nlp",
    "lenses": [
      "all",
      "ai-protocols",
      "python-rust",
      "nlp-data"
    ],
    "hasRust": true,
    "hasMcp": true,
    "isDiamond": false,
    "version": "v2.2.0",
    "license": "MIT",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-11-29T23:48:00Z",
    "featuredRank": 5,
    "stack": [
      "Python 3.10+",
      "Rust cdylib",
      "MCP (10 Tools)",
      "ASD-STE100",
      "0 Deps"
    ],
    "summary": "Universal Python + Rust C-ABI human-presentation, classical rhetoric, cadence, euphony & anti-slop engine (v2.2.0) featuring context-gated ASD-STE100 Issue 9, a 7-Law Rhetorical FSM + fuzzer, 6-stage deterministic pipeline, 10+ locales, and a 11-tool Stdio MCP server.",
    "summaryUk": "Універсальний рушій людського представлення, класичної риторики, каденсу, милозвучності й антиштампів на Python + Rust C-ABI (v2.2.0) із контекстно-керованим ASD-STE100 Issue 9, 7-законним риторичним FSM, 6-етапним конвеєром, 10+ локалями та 10-інструментним MCP.",
    "installCmd": "pip install \"git+https://github.com/skupriienko/eloquence-engine.git\"",
    "url": "https://github.com/skupriienko/eloquence-engine"
  },
  {
    "name": "rationale-engine",
    "track": "core-protocols",
    "cluster": "epistemic-logic",
    "lenses": [
      "all",
      "ai-protocols",
      "python-rust"
    ],
    "hasRust": true,
    "hasMcp": true,
    "isDiamond": false,
    "version": "v2.0.0",
    "license": "MIT",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-01T14:00:00Z",
    "featuredRank": 6,
    "stack": [
      "Python 3.10+",
      "Rust cdylib",
      "MCP (12 Tools)",
      "8 Audiences",
      "7 Formats"
    ],
    "summary": "First-Principles 5-Layer Proposal Rationale engine (Python + Pure Safe Rust, 0 deps) for Generic Strategy, Software Engineering & AI/ML systems, with 8-audience rigor advisor, 42 epistemic rules (anti-sycophancy & ML baseline gates), MCDA +/-15% sensitivity, 7 export formats, 7-Law FSM, and a 12-tool Stdio MCP server.",
    "summaryUk": "Рушій першопринципного 5-шарового обґрунтування рішень (Python + Pure Safe Rust, 0 залежностей) для загальної стратегії, програмної інженерії та AI/ML із радником суворості для 8 аудиторій, 42 епістемічними правилами, MCDA +/-15% чутливістю, 7 форматами експорту, 7-законним FSM та 12-інструментним MCP.",
    "installCmd": "pip install \"git+https://github.com/skupriienko/rationale-engine.git\"",
    "url": "https://github.com/skupriienko/rationale-engine"
  },
  {
    "name": "pravopys",
    "track": "core-protocols",
    "cluster": "rhetoric-nlp",
    "lenses": [
      "all",
      "ai-protocols",
      "python-rust",
      "nlp-data"
    ],
    "hasRust": true,
    "hasMcp": true,
    "isDiamond": false,
    "version": "v1.0.0",
    "license": "MIT",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-01T14:15:00Z",
    "featuredRank": 7,
    "stack": [
      "Python 3.10+",
      "Safe Rust (0 unsafe)",
      "MCP (12 Tools)",
      "LSP",
      "0 Deps"
    ],
    "summary": "Ruff-inspired Ukrainian Orthography 2026 (§§ 1–168 + 8,942 Покажчик entries) linter, idempotent formatter, Stdio LSP server, 7-Law FSM, DOCX adapter, and 12-tool Stdio MCP server with optional Pure Safe Rust (#![forbid(unsafe_code)]) scanner.",
    "summaryUk": "Лінтер та ідемпотентний форматтер чинного українського правопису 2026 (§§ 1–168 + 8 942 одиниці Покажчика) за архітектурою Ruff, Stdio LSP, 7-законний FSM та 12-інструментний MCP із чистим безпечним Rust (#![forbid(unsafe_code)]).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/pravopys.git\"",
    "url": "https://github.com/skupriienko/pravopys"
  },
  {
    "name": "roster-engine",
    "track": "core-protocols",
    "cluster": "agent-protocols",
    "lenses": [
      "all",
      "ai-protocols",
      "python-rust",
      "appsec-finops"
    ],
    "hasRust": true,
    "hasMcp": true,
    "isDiamond": false,
    "version": "v1.0.0",
    "license": "Apache-2.0",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-02T14:00:00Z",
    "featuredRank": 8,
    "stack": [
      "Python",
      "Rust",
      "MCP",
      "Zero-Deps"
    ],
    "summary": "Multi-agent orchestration & governance runtime (Python + Pure Safe Rust, 0 deps) featuring 10 canonical echelons, lexical BM25 routing, Bernstein R/W wave planning, ScoutDownshift & ConductorBloat guards, Risk-Door dialectical arbitration, and a 12-tool Stdio MCP server.",
    "summaryUk": "Рушій оркестрації та управління мультиагентними роями (Python + чистий безпечний Rust, 0 залежностей): 10 канонічних ешелонів, лексичний маршрутизатор BM25, хвильове планування Бернштейна, запобіжники ScoutDownshift і ConductorBloat, арбітраж ризик-дверей та 12-інструментний Stdio MCP.",
    "installCmd": "pip install \"git+https://github.com/skupriienko/roster-engine.git\"",
    "url": "https://github.com/skupriienko/roster-engine"
  },
  {
    "name": "siglum",
    "track": "core-protocols",
    "cluster": "epistemic-logic",
    "lenses": [
      "all",
      "ai-protocols",
      "python-rust"
    ],
    "hasRust": true,
    "hasMcp": true,
    "isDiamond": false,
    "version": "v0.1.0",
    "license": "Apache-2.0",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-01T00:00:00Z",
    "featuredRank": 9,
    "stack": [
      "Python",
      "Pure Safe Rust",
      "OKF v0.3",
      "MCP"
    ],
    "summary": "Zero-dependency Open Knowledge Format (OKF) v0.3 engine with Pure Safe Rust core, CLI, and Stdio MCP server.",
    "summaryUk": "Рушій Open Knowledge Format (OKF) v0.3 без зовнішніх залежностей із Pure Safe Rust ядром, CLI та Stdio MCP-сервером.",
    "installCmd": "pip install \"git+https://github.com/skupriienko/siglum.git\"",
    "url": "https://github.com/skupriienko/siglum"
  },
  {
    "name": "rostra",
    "track": "core-protocols",
    "cluster": "epistemic-logic",
    "lenses": [
      "all",
      "ai-protocols",
      "python-rust",
      "appsec-finops"
    ],
    "hasRust": true,
    "hasMcp": true,
    "isDiamond": false,
    "version": "1.1.0",
    "license": "Apache-2.0",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-07T10:30:00Z",
    "featuredRank": 10,
    "stack": [
      "Python",
      "Safe Rust",
      "MCP"
    ],
    "summary": "English-only 164-rule multi-agent adversarial debate, L1–L5 rationale cross-examination, concurrent code-review tribunal, and Collaborative Multi-Discipline Review Team (be/become any medium for any target) powered by Dung argumentation, Pozner-Dodd probing, and STE-100 + Pause-Effect wire compression.",
    "summaryUk": "Англомовний рушій мультиагентних дебатів (164 правила), перехресної перевірки L1–L5, трибуналу PR-рев'ю та колаборативної мультидисциплінарної команди рев'ю (be/become будь-яке середовище для будь-якої цілі) з аргументацією Дунга та стисненням STE-100 + Pause-Effect.",
    "installCmd": "pip install git+https://github.com/skupriienko/rostra.git",
    "url": "https://github.com/skupriienko/rostra"
  },
  {
    "name": "taxis",
    "track": "core-protocols",
    "cluster": "agent-protocols",
    "lenses": [
      "all",
      "ai-protocols",
      "python-rust"
    ],
    "hasRust": true,
    "hasMcp": true,
    "isDiamond": false,
    "version": "1.0.0",
    "license": "Apache-2.0",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-07T11:20:00Z",
    "featuredRank": 11,
    "stack": [
      "Python",
      "Safe Rust",
      "MCP"
    ],
    "summary": "28-role orthogonal Subagent Atlas, Rezaei Best-Worst Method (BWM) + Zwicky morphological diversity engine, cognitive phase non-overlap verifier (Discovery != Plan != Execute != Verify, author != verifier, W_i ∩ W_j = ∅), and Agent Orchestration Map compiler.",
    "summaryUk": "Атлас із 28 ортогональних ролей субагентів, рушій BWM (метод найкращого-найгіршого) + морфологічного розмаїття Цвікі, верифікатор неперетину когнітивних фаз та компілятор Карт оркестрування агентів (Python + Safe Rust + MCP).",
    "installCmd": "pip install git+https://github.com/skupriienko/taxis.git",
    "url": "https://github.com/skupriienko/taxis"
  },
  {
    "name": "semver-gate",
    "track": "core-protocols",
    "cluster": "code-ci-gates",
    "lenses": [
      "all",
      "python-rust",
      "appsec-finops"
    ],
    "hasRust": true,
    "hasMcp": true,
    "isDiamond": false,
    "version": "v1.0.0",
    "license": "MIT",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-06T18:00:00Z",
    "featuredRank": 12,
    "stack": [
      "Python 3.11+",
      "Pure Safe Rust",
      "AST API Diff",
      "MCP",
      "0 Deps"
    ],
    "summary": "Deterministic Python & Pure Safe Rust SemVer breaking-change gate, public AST API signature differ, and automated release-bump verifier with Stdio MCP server.",
    "summaryUk": "Детермінований SemVer-гейт несумісних змін на Python і Pure Safe Rust, аналізатор публічного AST API та верифікатор релізів зі Stdio MCP-сервером.",
    "installCmd": "pip install \"git+https://github.com/skupriienko/semver-gate.git\"",
    "url": "https://github.com/skupriienko/semver-gate"
  },
  {
    "name": "ukrainian-stopwords",
    "track": "core-protocols",
    "cluster": "rhetoric-nlp",
    "lenses": [
      "all",
      "nlp-data",
      "python-rust"
    ],
    "hasRust": false,
    "hasMcp": false,
    "isDiamond": false,
    "version": "PyPI / MIT",
    "license": "MIT",
    "stars": 66,
    "forks": 17,
    "updatedAt": "2026-11-16T21:12:47Z",
    "featuredRank": 13,
    "stack": [
      "Python",
      "Ukrainian NLP",
      "0 Deps"
    ],
    "summary": "Curated, categorized Ukrainian stopwords dictionary (~2,000 entries) and zero-dependency Python package widely adopted in NLP and text-cleaning pipelines.",
    "summaryUk": "Курований категоризований словник українських стоп-слів (~2,000 одиниць) і Python-пакет без зовнішніх залежностей для NLP та очищення текстів.",
    "installCmd": "pip install ukrainian-stopwords",
    "url": "https://github.com/skupriienko/ukrainian-stopwords"
  },
  {
    "name": "ukrainian-sentiment",
    "track": "core-protocols",
    "cluster": "rhetoric-nlp",
    "lenses": [
      "all",
      "nlp-data",
      "python-rust"
    ],
    "hasRust": false,
    "hasMcp": false,
    "isDiamond": false,
    "version": "PyPI / MIT",
    "license": "MIT",
    "stars": 15,
    "forks": 5,
    "updatedAt": "2026-11-16T20:31:45Z",
    "featuredRank": 14,
    "stack": [
      "Python",
      "Sentiment",
      "Ukrainian NLP"
    ],
    "summary": "Curated, categorized Ukrainian sentiment lexicon and zero-dependency Python sentiment analyzer for rapid text polarity scoring.",
    "summaryUk": "Курований словник тональності української мови та Python-аналізатор без зовнішніх залежностей для швидкої оцінки полярності текстів.",
    "installCmd": "pip install ukrainian-sentiment",
    "url": "https://github.com/skupriienko/ukrainian-sentiment"
  },
  {
    "name": "toc-flow-profiler",
    "track": "open-core",
    "cluster": "code-ci-gates",
    "lenses": [
      "all",
      "code-ci-gates"
    ],
    "hasRust": true,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 94.5,
    "detSharePct": 97,
    "wave": 1,
    "version": "v1.0.0",
    "license": "Apache-2.0 / Commercial",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-07T12:47:00Z",
    "featuredRank": 15,
    "stack": [
      "Python 3.11+",
      "Pure Safe Rust",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Pure Safe Rust git-log/blame/PR-timeline & Python AST analyzer measuring Goldratt Theory-of-Constraints wait-states (commit->review->merge muda), human bus-factor bottlenecks, orphaned critical modules, tectonic co-change fault lines, and Vitruvian (Firmitas/Utilitas/Venustas) structural health.",
    "summaryUk": "Інструмент аналізу коду та CI-гейт: Vitruvius & TOC Engineering Flow Profiler (MCDA 94.5, 97% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/toc-flow-profiler.git\"",
    "url": "https://github.com/skupriienko/toc-flow-profiler"
  },
  {
    "name": "flake-chaos-gate",
    "track": "open-core",
    "cluster": "code-ci-gates",
    "lenses": [
      "all",
      "code-ci-gates"
    ],
    "hasRust": true,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 93.2,
    "detSharePct": 98,
    "wave": 1,
    "version": "v1.0.0",
    "license": "Apache-2.0 / Commercial",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-07T12:51:11Z",
    "featuredRank": 16,
    "stack": [
      "Python 3.11+",
      "Pure Safe Rust",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Zero-overhead sys.monitoring post-mortem flight recorder for failing CI tests, Rust SplitMix64 deterministic clock/seed/order chaos injector reproducing flaky tests, adversarial boundary falsifier, cold-recovery canary runner, and sandboxed Markdown runbook code-block verifier.",
    "summaryUk": "Інструмент аналізу коду та CI-гейт: Adversarial Pytest, Doc-Test & Flake Chaos Gate (MCDA 93.2, 98% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/flake-chaos-gate.git\"",
    "url": "https://github.com/skupriienko/flake-chaos-gate"
  },
  {
    "name": "conda-polyglot-lock",
    "track": "open-core",
    "cluster": "code-ci-gates",
    "lenses": [
      "all",
      "code-ci-gates"
    ],
    "hasRust": true,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 92.4,
    "detSharePct": 99,
    "wave": 1,
    "version": "v1.0.0",
    "license": "Apache-2.0 / Commercial",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-07T13:15:00Z",
    "featuredRank": 17,
    "stack": [
      "Python 3.11+",
      "Pure Safe Rust",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Bidirectional lockfile translator & drift gate across conda-forge, pyproject.toml, uv/poetry/pdm.lock, and Cargo.lock, paired with Rust transitive license contamination proving (AGPL/SSPL/EU CRA), maintainer bus-factor risk scoring, and safe upgrade pathing.",
    "summaryUk": "Інструмент аналізу коду та CI-гейт: Deterministic Conda/Python/Rust Lockfile & Supply-Chain Gate (MCDA 92.4, 99% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/conda-polyglot-lock.git\"",
    "url": "https://github.com/skupriienko/conda-polyglot-lock"
  },
  {
    "name": "comm-nego-linter",
    "track": "open-core",
    "cluster": "rhetoric-nlp",
    "lenses": [
      "all",
      "rhetoric-nlp"
    ],
    "hasRust": true,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 91.0,
    "detSharePct": 91,
    "wave": 2,
    "version": "v1.0.0",
    "license": "Apache-2.0 / Commercial",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-07T13:19:24Z",
    "featuredRank": 18,
    "stack": [
      "Python 3.11+",
      "Pure Safe Rust",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Local-first pre-flight communication & negotiation analyzer checking BATNA/anchor completeness, hedging/aggression triggers, Giles Communication Accommodation convergence, cognitive-dissonance stance shifts, and calendar meeting-entropy burn rate.",
    "summaryUk": "Риторика, NLP та лінгвістичний аналіз: Pre-Send Rhetorical, Negotiation & Accommodation Linter (MCDA 91.0, 91% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/comm-nego-linter.git\"",
    "url": "https://github.com/skupriienko/comm-nego-linter"
  },
  {
    "name": "agent-ready-completion-gate",
    "track": "oss-diamonds",
    "cluster": "agent-protocols",
    "lenses": [
      "all",
      "agent-protocols"
    ],
    "hasRust": false,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 91.0,
    "detSharePct": 98,
    "wave": 1,
    "version": "v1.0.0",
    "license": "Apache-2.0",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-07T15:45:49Z",
    "featuredRank": 19,
    "stack": [
      "Python 3.11+",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Consolidated 7-idea OSS agent readiness scorer, Proof-of-Done completion gate, AST-to-README drift detector, skill marketplace linter, dependency manifest hygiene, and coupling/complexity KPI tracker.",
    "summaryUk": "Протокол та оркестрація агентів: Agent Readiness & Proof-of-Done Completion Gate (MCDA 91.0, 98% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/agent-ready-completion-gate.git\"",
    "url": "https://github.com/skupriienko/agent-ready-completion-gate"
  },
  {
    "name": "arg-borrow-compiler",
    "track": "oss-diamonds",
    "cluster": "epistemic-logic",
    "lenses": [
      "all",
      "epistemic-logic"
    ],
    "hasRust": true,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 90.4,
    "detSharePct": 95,
    "wave": 2,
    "version": "v1.0.0",
    "license": "Apache-2.0",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-07T13:20:33Z",
    "featuredRank": 20,
    "stack": [
      "Python 3.11+",
      "Pure Safe Rust",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Applies Rust Borrow-Checker ownership, lifetime 'a, mutability, and dangling-reference semantics to formal argument/ADR/policy DAGs, plus deterministic DOI/citation verification and git-blame regulatory amendment diffing.",
    "summaryUk": "Епістемічна логіка та верифікація аргументів: Logos Minor: Rust Borrow-Checker for Arguments & Precedents (MCDA 90.4, 95% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/arg-borrow-compiler.git\"",
    "url": "https://github.com/skupriienko/arg-borrow-compiler"
  },
  {
    "name": "agent-handoff-cascade",
    "track": "oss-diamonds",
    "cluster": "agent-protocols",
    "lenses": [
      "all",
      "agent-protocols"
    ],
    "hasRust": false,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 90.2,
    "detSharePct": 98,
    "wave": 1,
    "version": "v1.0.0",
    "license": "Apache-2.0",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-07T15:45:49Z",
    "featuredRank": 21,
    "stack": [
      "Python 3.11+",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Cryptographically signed HMAC-SHA256 handoff packets, L0-L4 hierarchical token-budget packer with greedy knapsack pruning, deterministic repo-context bundler with secret redaction, and inter-agent state continuity.",
    "summaryUk": "Протокол та оркестрація агентів: Agent Handoff & Context Cascade Suite (MCDA 90.2, 98% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/agent-handoff-cascade.git\"",
    "url": "https://github.com/skupriienko/agent-handoff-cascade"
  },
  {
    "name": "thermo-wavelet-chronos-cache",
    "track": "oss-diamonds",
    "cluster": "code-ci-gates",
    "lenses": [
      "all",
      "code-ci-gates"
    ],
    "hasRust": true,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 89.8,
    "detSharePct": 98,
    "wave": 1,
    "version": "v1.0.0",
    "license": "Apache-2.0",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-07T15:45:49Z",
    "featuredRank": 22,
    "stack": [
      "Python 3.11+",
      "Pure Safe Rust",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Pure Safe Rust + Python Boltzmann free-energy KV/context eviction policy, proactive CLI-output TTL memoizer with hazard decay, Haar discrete wavelet telemetry compressor, and SNR task/prompt filter.",
    "summaryUk": "Інструмент аналізу коду та CI-гейт: Thermodynamic Boltzmann, Wavelet & Chronos Cache (MCDA 89.8, 98% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/thermo-wavelet-chronos-cache.git\"",
    "url": "https://github.com/skupriienko/thermo-wavelet-chronos-cache"
  },
  {
    "name": "shoshin-pr-gate",
    "track": "oss-diamonds",
    "cluster": "appsec-supply",
    "lenses": [
      "all",
      "appsec-supply"
    ],
    "hasRust": true,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 89.6,
    "detSharePct": 96,
    "wave": 2,
    "version": "v1.0.0",
    "license": "Apache-2.0",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-07T13:23:11Z",
    "featuredRank": 23,
    "stack": [
      "Python 3.11+",
      "Pure Safe Rust",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Anonymizes and normalizes an author's own PR diff to defeat self-review blindness, scores Aristotelian Matter-vs-Form type/data bloat, identifies Python AST hot loops ready for Pure Safe Rust worker extraction, and enforces commit-rationale gates.",
    "summaryUk": "Гейт безпеки AppSec і ланцюга постачання: Solomon's PR Anonymizer, Hyle AST Linter & Rustport Advisor (MCDA 89.6, 96% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/shoshin-pr-gate.git\"",
    "url": "https://github.com/skupriienko/shoshin-pr-gate"
  },
  {
    "name": "triz-contradiction-metis-crucible",
    "track": "oss-diamonds",
    "cluster": "strategy-triz",
    "lenses": [
      "all",
      "strategy-triz"
    ],
    "hasRust": false,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 89.5,
    "detSharePct": 98,
    "wave": 4,
    "version": "v1.0.0",
    "license": "Apache-2.0",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-07T15:45:49Z",
    "featuredRank": 24,
    "stack": [
      "Python 3.11+",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "39x39 Altshuller Technical Contradiction Matrix, 40 Inventive Principles & Physical Contradiction separation solver + Ideal Final Result compiler, Metis protocol driver, MVE vertical-slice reducer, and principle linker.",
    "summaryUk": "Стратегічний аналіз, ТРВЗ та антикрихкість: TRIZ 39x39 Contradiction, Metis & IFR Crucible (MCDA 89.5, 98% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/triz-contradiction-metis-crucible.git\"",
    "url": "https://github.com/skupriienko/triz-contradiction-metis-crucible"
  },
  {
    "name": "awesome-python-learning",
    "track": "core-protocols",
    "cluster": "cognitive-focus",
    "lenses": [
      "all",
      "python-rust"
    ],
    "hasRust": false,
    "hasMcp": false,
    "isDiamond": false,
    "version": "Curated",
    "license": "MIT",
    "stars": 47,
    "forks": 20,
    "updatedAt": "2024-06-26T11:04:12Z",
    "featuredRank": 31,
    "stack": [
      "Python",
      "Roadmaps",
      "Library"
    ],
    "summary": "Structured Python engineering learning library covering books, courses, roadmaps, and tooling across fundamentals to production software development.",
    "summaryUk": "Структурована бібліотека ресурсів для вивчення Python: книги, курси, дорожні карти та інструменти від основ до продакшн-розробки.",
    "installCmd": "git clone https://github.com/skupriienko/awesome-python-learning.git",
    "url": "https://github.com/skupriienko/awesome-python-learning"
  },
  {
    "name": "conda-world-cheatsheet",
    "track": "core-protocols",
    "cluster": "code-ci-gates",
    "lenses": [
      "all",
      "python-rust"
    ],
    "hasRust": false,
    "hasMcp": false,
    "isDiamond": false,
    "version": "CC-BY-SA-4.0",
    "license": "CC-BY-SA-4.0",
    "stars": 8,
    "forks": 6,
    "updatedAt": "2022-07-13T17:35:53Z",
    "featuredRank": 33,
    "stack": [
      "Conda",
      "conda-build",
      "Packaging"
    ],
    "summary": "Practical field guide for managing Conda environments, dependency resolution, configuration (.condarc), and reproducible package builds.",
    "summaryUk": "Практичний довідник із керування середовищами Conda, розв'язання залежностей, налаштування .condarc і відтворюваного збирання пакетів.",
    "installCmd": "git clone https://github.com/skupriienko/conda-world-cheatsheet.git",
    "url": "https://github.com/skupriienko/conda-world-cheatsheet"
  },
  {
    "name": "concurrency-gate",
    "track": "core-protocols",
    "cluster": "agent-protocols",
    "lenses": [
      "all",
      "ai-protocols",
      "python-rust"
    ],
    "hasRust": false,
    "hasMcp": false,
    "isDiamond": false,
    "version": "v1.1.0",
    "license": "MIT",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-11-03T22:55:31Z",
    "featuredRank": 34,
    "stack": [
      "Python",
      "Bernstein",
      "Multi-Agent"
    ],
    "summary": "Bernstein condition validator and conflict-free wave scheduler preventing parallel AI coding workers from mutating overlapping files.",
    "summaryUk": "Валідатор умов Бернштейна та безконфліктний планувальник хвиль, що запобігає одночасній перезаписі файлів паралельними ШІ-агентами.",
    "installCmd": "pip install \"git+https://github.com/skupriienko/concurrency-gate.git\"",
    "url": "https://github.com/skupriienko/concurrency-gate"
  },
  {
    "name": "bounded-search",
    "track": "core-protocols",
    "cluster": "agent-protocols",
    "lenses": [
      "all",
      "ai-protocols",
      "python-rust"
    ],
    "hasRust": false,
    "hasMcp": false,
    "isDiamond": false,
    "version": "v1.1.0",
    "license": "MIT",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-11-03T22:55:27Z",
    "featuredRank": 35,
    "stack": [
      "Python",
      "AST/Search",
      "Token Budget"
    ],
    "summary": "Token-capped 4-step search funnel (exists → count → locate → window) and attention protection eliminating context rot in coding agents.",
    "summaryUk": "Обмежена за токенами 4-крокова воронка пошуку (exists → count → locate → window), що усуває деградацію контексту в агентних системах.",
    "installCmd": "pip install \"git+https://github.com/skupriienko/bounded-search.git\"",
    "url": "https://github.com/skupriienko/bounded-search"
  },
  {
    "name": "skill-scanner",
    "track": "core-protocols",
    "cluster": "appsec-supply",
    "lenses": [
      "all",
      "appsec-finops",
      "ai-protocols"
    ],
    "hasRust": false,
    "hasMcp": false,
    "isDiamond": false,
    "version": "v1.1.0",
    "license": "MIT",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-11-03T22:55:44Z",
    "featuredRank": 36,
    "stack": [
      "Python",
      "AppSec",
      "Static Analysis"
    ],
    "summary": "Static security analyzer and prompt-injection vulnerability guard for Agent Skills specifications (agentskills.io).",
    "summaryUk": "Статичний аналізатор безпеки та захист від ін'єкцій підказок для специфікацій Agent Skills.",
    "installCmd": "pip install \"git+https://github.com/skupriienko/skill-scanner.git\"",
    "url": "https://github.com/skupriienko/skill-scanner"
  },
  {
    "name": "code-graph",
    "track": "core-protocols",
    "cluster": "code-ci-gates",
    "lenses": [
      "all",
      "python-rust",
      "ai-protocols"
    ],
    "hasRust": false,
    "hasMcp": false,
    "isDiamond": false,
    "version": "v1.1.0",
    "license": "MIT",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-11-03T22:55:29Z",
    "featuredRank": 37,
    "stack": [
      "Python",
      "AST",
      "Blast Radius"
    ],
    "summary": "Zero-dependency AST call-graph and blast-radius analyzer answering 'What breaks if I modify function X?' before refactoring.",
    "summaryUk": "AST-аналізатор графа викликів і радіуса ураження без залежностей для безпечного рефакторингу Python-коду.",
    "installCmd": "pip install \"git+https://github.com/skupriienko/code-graph.git\"",
    "url": "https://github.com/skupriienko/code-graph"
  },
  {
    "name": "mcp-chaining",
    "track": "core-protocols",
    "cluster": "agent-protocols",
    "lenses": [
      "all",
      "ai-protocols",
      "python-rust"
    ],
    "hasRust": false,
    "hasMcp": true,
    "isDiamond": false,
    "version": "v1.1.0",
    "license": "MIT",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-11-05T20:22:06Z",
    "featuredRank": 38,
    "stack": [
      "Python",
      "NetworkX",
      "FSM",
      "MCP"
    ],
    "summary": "Autonomous tool chaining and sandboxed sub-loop pipelining using NetworkX topological DAGs and finite-state machine sequences.",
    "summaryUk": "Автономне ланцюгування інструментів і підцикли в пісочниці на базі топологічних DAG у NetworkX та скінченних автоматів.",
    "installCmd": "pip install \"git+https://github.com/skupriienko/mcp-chaining.git\"",
    "url": "https://github.com/skupriienko/mcp-chaining"
  },
  {
    "name": "tool-chaining",
    "track": "core-protocols",
    "cluster": "agent-protocols",
    "lenses": [
      "all",
      "ai-protocols",
      "python-rust"
    ],
    "hasRust": false,
    "hasMcp": false,
    "isDiamond": false,
    "version": "v1.0.0",
    "license": "MIT",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-11-05T20:22:42Z",
    "featuredRank": 39,
    "stack": [
      "Python",
      "Meta-Orchestrator",
      "0 Deps"
    ],
    "summary": "Universal meta-orchestrator coordinating 10 fundamental agentic tool classes with sliding-window backward/forward telemetry.",
    "summaryUk": "Універсальний мета-оркестратор для координації 10 класів агентних інструментів зі ковзним вікном телеметрії.",
    "installCmd": "pip install \"git+https://github.com/skupriienko/tool-chaining.git\"",
    "url": "https://github.com/skupriienko/tool-chaining"
  },
  {
    "name": "fuzz-state-machine",
    "track": "core-protocols",
    "cluster": "code-ci-gates",
    "lenses": [
      "all",
      "ai-protocols",
      "appsec-finops"
    ],
    "hasRust": false,
    "hasMcp": false,
    "isDiamond": false,
    "version": "v1.1.0",
    "license": "MIT",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-11-03T22:55:35Z",
    "featuredRank": 40,
    "stack": [
      "Python",
      "FSM",
      "Invariant Fuzzing"
    ],
    "summary": "Deterministic 7-law invariant fuzzer and planning state machine engine verifying AI agent workflows before execution.",
    "summaryUk": "Детермінований фазер 7 інваріантів та рушій скінченних автоматів для верифікації планів ШІ-агентів до виконання.",
    "installCmd": "pip install \"git+https://github.com/skupriienko/fuzz-state-machine.git\"",
    "url": "https://github.com/skupriienko/fuzz-state-machine"
  },
  {
    "name": "expel",
    "track": "core-protocols",
    "cluster": "agent-protocols",
    "lenses": [
      "all",
      "ai-protocols",
      "nlp-data"
    ],
    "hasRust": false,
    "hasMcp": false,
    "isDiamond": false,
    "version": "v1.1.0",
    "license": "MIT",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-11-03T22:55:33Z",
    "featuredRank": 41,
    "stack": [
      "Python",
      "SQLite FTS5",
      "Agent Memory"
    ],
    "summary": "SQLite FTS5 experiential error distillation and self-correction memory persisting verified fixes across agent sessions.",
    "summaryUk": "Емпірична дистиляція помилок і пам'ять самокорекції на базі SQLite FTS5 між сесіями ШІ-агентів.",
    "installCmd": "pip install \"git+https://github.com/skupriienko/expel.git\"",
    "url": "https://github.com/skupriienko/expel"
  },
  {
    "name": "hook-guard",
    "track": "core-protocols",
    "cluster": "appsec-supply",
    "lenses": [
      "all",
      "appsec-finops",
      "python-rust"
    ],
    "hasRust": false,
    "hasMcp": false,
    "isDiamond": false,
    "version": "v1.1.0",
    "license": "MIT",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-11-03T22:55:37Z",
    "featuredRank": 42,
    "stack": [
      "Python",
      "CLI Hooks",
      "SHA-256"
    ],
    "summary": "Streaming output guard and 8,000-character ceiling enforcer preventing silent hook truncation with cryptographic receipts.",
    "summaryUk": "Потоковий обмежувач виводу (8,000 символів), що запобігає прихованому обрізанню хуків із криптографічними квитанціями.",
    "installCmd": "pip install \"git+https://github.com/skupriienko/hook-guard.git\"",
    "url": "https://github.com/skupriienko/hook-guard"
  },
  {
    "name": "ai-native-sdlc",
    "track": "core-protocols",
    "cluster": "code-ci-gates",
    "lenses": [
      "all",
      "ai-protocols",
      "python-rust"
    ],
    "hasRust": false,
    "hasMcp": false,
    "isDiamond": false,
    "version": "v1.1.0",
    "license": "MIT",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-11-03T22:55:25Z",
    "featuredRank": 43,
    "stack": [
      "Python",
      "SDLC",
      "Spec-Driven"
    ],
    "summary": "6-phase artifact loop engine (intent → spec → plan → tasks → tests → gated release) for spec-driven AI engineering.",
    "summaryUk": "6-фазний рушій циклу артефактів (intent → spec → plan → tasks → tests → gated release) для специфікаційної розробки.",
    "installCmd": "pip install \"git+https://github.com/skupriienko/ai-native-sdlc.git\"",
    "url": "https://github.com/skupriienko/ai-native-sdlc"
  },
  {
    "name": "l2-meta-harness",
    "track": "core-protocols",
    "cluster": "code-ci-gates",
    "lenses": [
      "all",
      "ai-protocols",
      "appsec-finops"
    ],
    "hasRust": false,
    "hasMcp": false,
    "isDiamond": false,
    "version": "v1.1.0",
    "license": "MIT",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-11-03T22:55:40Z",
    "featuredRank": 44,
    "stack": [
      "Python",
      "Meta-Testing",
      "Token Budget"
    ],
    "summary": "Level-2 recursive meta-harness auditing agent skills, token budgets (<20k tokens), invariants, and hook ceilings.",
    "summaryUk": "Рекурсивний мета-гарнес рівня L2 для аудиту навичок агентів, бюджетів токенів та інваріантів.",
    "installCmd": "pip install \"git+https://github.com/skupriienko/l2-meta-harness.git\"",
    "url": "https://github.com/skupriienko/l2-meta-harness"
  },
  {
    "name": "ste-writer",
    "track": "core-protocols",
    "cluster": "rhetoric-nlp",
    "lenses": [
      "all",
      "nlp-data",
      "ai-protocols"
    ],
    "hasRust": false,
    "hasMcp": false,
    "isDiamond": false,
    "version": "v1.1.0",
    "license": "MIT",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-11-03T22:55:46Z",
    "featuredRank": 45,
    "stack": [
      "Python",
      "ASD-STE100",
      "Linter"
    ],
    "summary": "ASD-STE100 Issue 9 and anti-AI fluff writing linter keeping technical specifications and prompts crisp and unambiguous.",
    "summaryUk": "Лінтер відповідності ASD-STE100 Issue 9 для чітких технічних специфікацій та інструкцій без води.",
    "installCmd": "pip install \"git+https://github.com/skupriienko/ste-writer.git\"",
    "url": "https://github.com/skupriienko/ste-writer"
  },
  {
    "name": "skill-breed",
    "track": "core-protocols",
    "cluster": "agent-protocols",
    "lenses": [
      "all",
      "ai-protocols"
    ],
    "hasRust": false,
    "hasMcp": false,
    "isDiamond": false,
    "version": "v1.0.0",
    "license": "MIT",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-11-03T23:37:28Z",
    "featuredRank": 46,
    "stack": [
      "Python",
      "Evolutionary",
      "AI Skills"
    ],
    "summary": "Biomimetic 4-allele interspecific cross-breeding and genetic synthesis engine for evolving robust AI Agent Skills.",
    "summaryUk": "Біоміметичний рушій міжвидового схрещування та генетичного синтезу для еволюції навичок ШІ-агентів.",
    "installCmd": "pip install \"git+https://github.com/skupriienko/skill-breed.git\"",
    "url": "https://github.com/skupriienko/skill-breed"
  },
  {
    "name": "python-colab-postgres",
    "track": "core-protocols",
    "cluster": "code-ci-gates",
    "lenses": [
      "all",
      "nlp-data",
      "python-rust"
    ],
    "hasRust": false,
    "hasMcp": false,
    "isDiamond": false,
    "version": "GPL-3.0",
    "license": "GPL-3.0",
    "stars": 4,
    "forks": 8,
    "updatedAt": "2021-05-20T06:41:21Z",
    "featuredRank": 47,
    "stack": [
      "Python",
      "PostgreSQL",
      "Pandas"
    ],
    "summary": "Practical Python, Pandas, SQLAlchemy, and PostgreSQL notebook utilities for rapid data analysis workflows.",
    "summaryUk": "Практичні утиліти на Python, Pandas, SQLAlchemy та PostgreSQL для швидкої аналітики даних.",
    "installCmd": "git clone https://github.com/skupriienko/python-colab-postgres.git",
    "url": "https://github.com/skupriienko/python-colab-postgres"
  },
  {
    "name": "pyxtract",
    "track": "core-protocols",
    "cluster": "code-ci-gates",
    "lenses": [
      "all",
      "nlp-data",
      "python-rust"
    ],
    "hasRust": false,
    "hasMcp": false,
    "isDiamond": false,
    "version": "MIT",
    "license": "MIT",
    "stars": 1,
    "forks": 1,
    "updatedAt": "2021-05-20T06:38:09Z",
    "featuredRank": 48,
    "stack": [
      "Python",
      "PDF",
      "Web Scraping"
    ],
    "summary": "Python module for deterministic text extraction from web URLs and PDF documents for downstream NLP pipelines.",
    "summaryUk": "Python-модуль для детермінованого витягування тексту з веб-URL та PDF-документів для NLP-конвеєрів.",
    "installCmd": "git clone https://github.com/skupriienko/pyxtract.git",
    "url": "https://github.com/skupriienko/pyxtract"
  },
  {
    "name": "lats-bft-consensus-engine",
    "track": "oss-diamonds",
    "cluster": "agent-protocols",
    "lenses": [
      "all",
      "agent-protocols"
    ],
    "hasRust": false,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 89.4,
    "detSharePct": 98,
    "wave": 1,
    "version": "v1.0.0",
    "license": "Apache-2.0",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-07T15:45:49Z",
    "featuredRank": 50,
    "stack": [
      "Python 3.11+",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "UCT Monte-Carlo Language Agent Tree Search, dialectical self-debate engine, decentralized 3f+1 BFT consensus, stigmergic pheromone quorum, and PageRank epistemic reputation weighting.",
    "summaryUk": "Протокол та оркестрація агентів: LATS UCT Tree Search & BFT Multi-Agent Consensus Engine (MCDA 89.4, 98% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/lats-bft-consensus-engine.git\"",
    "url": "https://github.com/skupriienko/lats-bft-consensus-engine"
  },
  {
    "name": "rustport-ffi-architect",
    "track": "open-core",
    "cluster": "code-ci-gates",
    "lenses": [
      "all",
      "code-ci-gates"
    ],
    "hasRust": true,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 89.2,
    "detSharePct": 97,
    "wave": 5,
    "version": "v1.0.0",
    "license": "Apache-2.0 / Commercial",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-07T13:35:33Z",
    "featuredRank": 51,
    "stack": [
      "Python 3.11+",
      "Pure Safe Rust",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Detects Python AST hot loops and CPU-bound bottlenecks suitable for Pure Safe Rust worker extraction and generates zero-copy FFI boundary scaffolds.",
    "summaryUk": "Інструмент аналізу коду та CI-гейт: Rustport AST Hot-Loop & FFI Boundary Architect (MCDA 89.2, 97% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/rustport-ffi-architect.git\"",
    "url": "https://github.com/skupriienko/rustport-ffi-architect"
  },
  {
    "name": "code-stratigraph-tectonics",
    "track": "open-core",
    "cluster": "code-ci-gates",
    "lenses": [
      "all",
      "code-ci-gates"
    ],
    "hasRust": true,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 89.1,
    "detSharePct": 98,
    "wave": 1,
    "version": "v1.0.0",
    "license": "Apache-2.0 / Commercial",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-07T15:45:49Z",
    "featuredRank": 52,
    "stack": [
      "Python 3.11+",
      "Pure Safe Rust",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Pure Safe Rust + Python geological git-history sedimentary layer & fossil-API analyzer, cyclic churn S-N material-fatigue defect predictor, co-change shear-stress detector, and coupling topography.",
    "summaryUk": "Інструмент аналізу коду та CI-гейт: Code Stratigraph & Tectonic Fault-Line Analyzer (MCDA 89.1, 98% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/code-stratigraph-tectonics.git\"",
    "url": "https://github.com/skupriienko/code-stratigraph-tectonics"
  },
  {
    "name": "pyrisk-evopip-kantian-audit",
    "track": "open-core",
    "cluster": "appsec-supply",
    "lenses": [
      "all",
      "appsec-supply"
    ],
    "hasRust": false,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 89.0,
    "detSharePct": 98,
    "wave": 1,
    "version": "v1.0.0",
    "license": "Apache-2.0 / Commercial",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-07T15:45:49Z",
    "featuredRank": 53,
    "stack": [
      "Python 3.11+",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Python dependency abandonment & maintainer bus-factor blast-radius scorer, Pareto-minimal safe SemVer upgrade sequence solver, and Kantian license reciprocity/copyleft taint prover.",
    "summaryUk": "Гейт безпеки AppSec і ланцюга постачання: PyRisk, Evopip & Kantian Supply-Chain Audit (MCDA 89.0, 98% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/pyrisk-evopip-kantian-audit.git\"",
    "url": "https://github.com/skupriienko/pyrisk-evopip-kantian-audit"
  },
  {
    "name": "thymus-api-immune-waf",
    "track": "open-core",
    "cluster": "appsec-supply",
    "lenses": [
      "all",
      "appsec-supply"
    ],
    "hasRust": true,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 88.9,
    "detSharePct": 97,
    "wave": 5,
    "version": "v1.0.0",
    "license": "Apache-2.0 / Commercial",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-07T13:48:07Z",
    "featuredRank": 54,
    "stack": [
      "Python 3.11+",
      "Pure Safe Rust",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Artificial immune system negative-selection detector whitelisting Self API/MCP payload schemas and flagging anomalous non-self mutations.",
    "summaryUk": "Гейт безпеки AppSec і ланцюга постачання: Thymus Negative-Selection API & MCP Immune WAF (MCDA 88.9, 97% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/thymus-api-immune-waf.git\"",
    "url": "https://github.com/skupriienko/thymus-api-immune-waf"
  },
  {
    "name": "epistemic-redteam-anomaly-sentry",
    "track": "open-core",
    "cluster": "appsec-supply",
    "lenses": [
      "all",
      "appsec-supply"
    ],
    "hasRust": false,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 88.9,
    "detSharePct": 98,
    "wave": 2,
    "version": "v1.0.0",
    "license": "Apache-2.0 / Commercial",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-07T15:45:49Z",
    "featuredRank": 55,
    "stack": [
      "Python 3.11+",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Primary-source credibility & citation Geiger counter, deterministic Black-Mirror abuse-case matrix compiler, dormant trigger/backdoor AST scanner, Kuhn paradigm-shift anomaly ledger, and minimax sensitivity scorer.",
    "summaryUk": "Гейт безпеки AppSec і ланцюга постачання: Epistemic Sentry, Red-Team Matrix & Anomaly Archivist (MCDA 88.9, 98% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/epistemic-redteam-anomaly-sentry.git\"",
    "url": "https://github.com/skupriienko/epistemic-redteam-anomaly-sentry"
  },
  {
    "name": "decision-stack-debugger",
    "track": "oss-diamonds",
    "cluster": "epistemic-logic",
    "lenses": [
      "all",
      "epistemic-logic"
    ],
    "hasRust": true,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 88.8,
    "detSharePct": 94,
    "wave": 3,
    "version": "v1.0.0",
    "license": "Apache-2.0",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-07T13:20:58Z",
    "featuredRank": 56,
    "stack": [
      "Python 3.11+",
      "Pure Safe Rust",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "gdb + git-commit for high-stakes decisions: records assumptions as stack frames, enforces Popperian 3-falsifier pre-mortem, runs Kahneman bias & Catuskoti 4-quadrant tetralemma checks, updates Bayesian Brier scores, and prints root-cause traces.",
    "summaryUk": "Епістемічна логіка та верифікація аргументів: Decision Stack Trace, Popper Falsifier & Bayesian Ledger (MCDA 88.8, 94% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/decision-stack-debugger.git\"",
    "url": "https://github.com/skupriienko/decision-stack-debugger"
  },
  {
    "name": "pypod-scriptforge-autopilot",
    "track": "open-core",
    "cluster": "code-ci-gates",
    "lenses": [
      "all",
      "code-ci-gates"
    ],
    "hasRust": false,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 88.7,
    "detSharePct": 98,
    "wave": 1,
    "version": "v1.0.0",
    "license": "Apache-2.0 / Commercial",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-07T15:45:49Z",
    "featuredRank": 57,
    "stack": [
      "Python 3.11+",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Deterministic Python/Rust dev-environment and reproducible manifest security auditor, micro-CLI scaffold/quality gate, and README+AST deterministic launch pack compiler.",
    "summaryUk": "Інструмент аналізу коду та CI-гейт: PyPod Guardian, ScriptForge & Launch Autopilot (MCDA 88.7, 98% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/pypod-scriptforge-autopilot.git\"",
    "url": "https://github.com/skupriienko/pypod-scriptforge-autopilot"
  },
  {
    "name": "lex-blame-citations",
    "track": "open-core",
    "cluster": "appsec-supply",
    "lenses": [
      "all",
      "appsec-supply"
    ],
    "hasRust": true,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 88.6,
    "detSharePct": 96,
    "wave": 5,
    "version": "v1.0.0",
    "license": "Apache-2.0 / Commercial",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-07T13:48:07Z",
    "featuredRank": 58,
    "stack": [
      "Python 3.11+",
      "Pure Safe Rust",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Deterministic DOI/URL/statute citation verifier paired with git-blame semantic diffing for regulatory, legal, and compliance amendments.",
    "summaryUk": "Гейт безпеки AppSec і ланцюга постачання: Lex-Blame Regulatory Diff & Citation Verifier (MCDA 88.6, 96% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/lex-blame-citations.git\"",
    "url": "https://github.com/skupriienko/lex-blame-citations"
  },
  {
    "name": "pytest-blackbox-memento-ci",
    "track": "open-core",
    "cluster": "code-ci-gates",
    "lenses": [
      "all",
      "code-ci-gates"
    ],
    "hasRust": false,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 88.5,
    "detSharePct": 98,
    "wave": 1,
    "version": "v1.0.0",
    "license": "Apache-2.0 / Commercial",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-07T15:45:49Z",
    "featuredRank": 59,
    "stack": [
      "Python 3.11+",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Crash flight-recorder causal log slicer & minimal repro reducer, fenced README code/CLI contract verifier, stoic pre-mortem CI failure-mode injector, and adversarial boundary input synthesizer.",
    "summaryUk": "Інструмент аналізу коду та CI-гейт: Pytest Blackbox Flight-Recorder & Memento-Mori CI (MCDA 88.5, 98% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/pytest-blackbox-memento-ci.git\"",
    "url": "https://github.com/skupriienko/pytest-blackbox-memento-ci"
  },
  {
    "name": "predictive-cohort-funnel-autopilot",
    "track": "open-core",
    "cluster": "strategy-triz",
    "lenses": [
      "all",
      "strategy-triz"
    ],
    "hasRust": false,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 88.4,
    "detSharePct": 98,
    "wave": 2,
    "version": "v1.0.0",
    "license": "Apache-2.0 / Commercial",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-07T15:45:49Z",
    "featuredRank": 60,
    "stack": [
      "Python 3.11+",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Zero-dep deterministic RFM, survival/churn & LTV cohort modeling on CSV/JSON, multi-hop stakeholder persuasion path planner, and audience objection & framing simulator.",
    "summaryUk": "Стратегічний аналіз, ТРВЗ та антикрихкість: Predictive RFM/Churn/LTV Cohort & Influence Autopilot (MCDA 88.4, 98% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/predictive-cohort-funnel-autopilot.git\"",
    "url": "https://github.com/skupriienko/predictive-cohort-funnel-autopilot"
  },
  {
    "name": "pkm-myelin-gc",
    "track": "open-core",
    "cluster": "cognitive-focus",
    "lenses": [
      "all",
      "cognitive-focus"
    ],
    "hasRust": true,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 88.2,
    "detSharePct": 95,
    "wave": 3,
    "version": "v1.0.0",
    "license": "MIT",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-07T13:29:31Z",
    "featuredRank": 61,
    "stack": [
      "Python 3.11+",
      "Pure Safe Rust",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Sub-50ms Pure Safe Rust Markdown/OKF vault engine implementing mark-and-sweep GC from active root goals, Ebbinghaus decay linting, Hebbian edge myelination, Echo-Chamber active-recall gating, and distant-concept Agudeza bisociation collisions.",
    "summaryUk": "Когнітивне навантаження, фокус і PKM: PKM Decay Linter, Myelin Graph & Mark-and-Sweep Knowledge GC (MCDA 88.2, 95% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/pkm-myelin-gc.git\"",
    "url": "https://github.com/skupriienko/pkm-myelin-gc"
  },
  {
    "name": "kredo-constitution-veto-gate",
    "track": "oss-diamonds",
    "cluster": "epistemic-logic",
    "lenses": [
      "all",
      "epistemic-logic"
    ],
    "hasRust": false,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 88.2,
    "detSharePct": 98,
    "wave": 2,
    "version": "v1.0.0",
    "license": "Apache-2.0",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-07T15:45:49Z",
    "featuredRank": 62,
    "stack": [
      "Python 3.11+",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Value-alignment rule linter, social-contract project invariant charter verifier, bicameral separation-of-powers veto gate, Gettier/Gawande anti-lucky-pass preflight prover, and Step-0 principle check.",
    "summaryUk": "Епістемічна логіка та верифікація аргументів: KREDO-LINTER Constitutional Governance & Veto Gate (MCDA 88.2, 98% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/kredo-constitution-veto-gate.git\"",
    "url": "https://github.com/skupriienko/kredo-constitution-veto-gate"
  },
  {
    "name": "strategos-sun-tzu-lencioni",
    "track": "open-core",
    "cluster": "strategy-triz",
    "lenses": [
      "all",
      "strategy-triz"
    ],
    "hasRust": false,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 88.0,
    "detSharePct": 98,
    "wave": 2,
    "version": "v1.0.0",
    "license": "Apache-2.0 / Commercial",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-07T15:45:49Z",
    "featuredRank": 63,
    "stack": [
      "Python 3.11+",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Sun Tzu force-concentration & bottleneck terrain allocator, 5-Dysfunctions team interaction & PR-review health scorer, Conway's-Law communication-to-architecture auditor, and asymmetric counter-positioning solver.",
    "summaryUk": "Стратегічний аналіз, ТРВЗ та антикрихкість: Strategos Force-Concentration, Lencioni & Lumen Suite (MCDA 88.0, 98% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/strategos-sun-tzu-lencioni.git\"",
    "url": "https://github.com/skupriienko/strategos-sun-tzu-lencioni"
  },
  {
    "name": "cicero-flamegraph-advisor",
    "track": "open-core",
    "cluster": "code-ci-gates",
    "lenses": [
      "all",
      "code-ci-gates"
    ],
    "hasRust": true,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 87.9,
    "detSharePct": 96,
    "wave": 6,
    "version": "v1.0.0",
    "license": "Apache-2.0 / Commercial",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-07T13:48:07Z",
    "featuredRank": 64,
    "stack": [
      "Python 3.11+",
      "Pure Safe Rust",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Differential folded-stack flamegraph comparator turning CPU/latency regressions into ranked Ciceronian optimization narratives.",
    "summaryUk": "Інструмент аналізу коду та CI-гейт: Cicero Flamegraph Diff & Performance Narrator (MCDA 87.9, 96% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/cicero-flamegraph-advisor.git\"",
    "url": "https://github.com/skupriienko/cicero-flamegraph-advisor"
  },
  {
    "name": "codeorphan-deadcode-apoptosis",
    "track": "open-core",
    "cluster": "code-ci-gates",
    "lenses": [
      "all",
      "code-ci-gates"
    ],
    "hasRust": false,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 87.9,
    "detSharePct": 98,
    "wave": 1,
    "version": "v1.0.0",
    "license": "Apache-2.0 / Commercial",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-07T15:45:49Z",
    "featuredRank": 65,
    "stack": [
      "Python 3.11+",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Cross-module dead AST symbol, zombie CLI flag & unreferenced env-var hunter, Shannon structural architecture drift delta, dormant repo archival tombstoner, and programmed TTL deprecation marker gate.",
    "summaryUk": "Інструмент аналізу коду та CI-гейт: CodeOrphan Dead-AST, Entropy & Apoptosis Gate (MCDA 87.9, 98% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/codeorphan-deadcode-apoptosis.git\"",
    "url": "https://github.com/skupriienko/codeorphan-deadcode-apoptosis"
  },
  {
    "name": "veteran-api-mdd-archeology",
    "track": "open-core",
    "cluster": "code-ci-gates",
    "lenses": [
      "all",
      "code-ci-gates"
    ],
    "hasRust": false,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 87.8,
    "detSharePct": 98,
    "wave": 4,
    "version": "v1.0.0",
    "license": "Apache-2.0 / Commercial",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-07T15:45:49Z",
    "featuredRank": 66,
    "stack": [
      "Python 3.11+",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Battle-scarred legacy endpoint stability scorer, deprecation sunset header validator & breaking-schema diff guard, Manifesto-Driven Development spec->plan->test->code bijective gate, and cross-language schema parity lock.",
    "summaryUk": "Інструмент аналізу коду та CI-гейт: Veteran-API Stability, MDD Bijection & Polyglot Lock (MCDA 87.8, 98% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/veteran-api-mdd-archeology.git\"",
    "url": "https://github.com/skupriienko/veteran-api-mdd-archeology"
  },
  {
    "name": "cogload-chronos-htop",
    "track": "oss-diamonds",
    "cluster": "cognitive-focus",
    "lenses": [
      "all",
      "cognitive-focus"
    ],
    "hasRust": true,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 87.6,
    "detSharePct": 98,
    "wave": 3,
    "version": "v1.0.0",
    "license": "MIT",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-07T13:27:45Z",
    "featuredRank": 67,
    "stack": [
      "Python 3.11+",
      "Pure Safe Rust",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Single-binary Rust TUI/CLI + Python MCP uniting cognitive-load profiling, Stoic dichotomy-of-control intake filtering (Aurelius Filter), FOCUS-3 working-memory cap, emotional stressor circuit breaker, chronotype allocation, and 2-min Zeigarnik start.",
    "summaryUk": "Когнітивне навантаження, фокус і PKM: cogtop: Cognitive Load Profiler, Stoic Gate & Circuit Breaker (MCDA 87.6, 98% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/cogload-chronos-htop.git\"",
    "url": "https://github.com/skupriienko/cogload-chronos-htop"
  },
  {
    "name": "kintsugi-chaos-neznaiko-resilience",
    "track": "oss-diamonds",
    "cluster": "code-ci-gates",
    "lenses": [
      "all",
      "code-ci-gates"
    ],
    "hasRust": false,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 87.6,
    "detSharePct": 98,
    "wave": 3,
    "version": "v1.0.0",
    "license": "Apache-2.0",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-07T15:45:49Z",
    "featuredRank": 68,
    "stack": [
      "Python 3.11+",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Incident post-mortem Golden Seam verifier proving every historical failure maps to an active invariant test, naive-agent workflow chaos tester, and Via-Negativa destructive shell & idempotency linter.",
    "summaryUk": "Інструмент аналізу коду та CI-гейт: Kintsugi Golden-Seam, Neznaiko Chaos & Bash Negativa (MCDA 87.6, 98% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/kintsugi-chaos-neznaiko-resilience.git\"",
    "url": "https://github.com/skupriienko/kintsugi-chaos-neznaiko-resilience"
  },
  {
    "name": "meeting-entropy-pulse",
    "track": "open-core",
    "cluster": "cognitive-focus",
    "lenses": [
      "all",
      "cognitive-focus"
    ],
    "hasRust": true,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 87.4,
    "detSharePct": 94,
    "wave": 5,
    "version": "v1.0.0",
    "license": "Apache-2.0 / Commercial",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-07T13:48:07Z",
    "featuredRank": 69,
    "stack": [
      "Python 3.11+",
      "Pure Safe Rust",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Computes calendar meeting-entropy burn rate, blind pre-meeting stance dispersion, and async-first agenda readiness gates.",
    "summaryUk": "Когнітивне навантаження, фокус і PKM: Meeting Entropy Burn-Rate & Blind Pre-Meeting Pulse (MCDA 87.4, 94% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/meeting-entropy-pulse.git\"",
    "url": "https://github.com/skupriienko/meeting-entropy-pulse"
  },
  {
    "name": "dialectica-kahneman-solomon",
    "track": "oss-diamonds",
    "cluster": "epistemic-logic",
    "lenses": [
      "all",
      "epistemic-logic"
    ],
    "hasRust": false,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 87.4,
    "detSharePct": 98,
    "wave": 2,
    "version": "v1.0.0",
    "license": "Apache-2.0",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-07T15:45:49Z",
    "featuredRank": 70,
    "stack": [
      "Python 3.11+",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Hegelian Thesis-Antithesis-Synthesis & CBT cognitive distortion deconstructor, System-1 anchoring/framing/sunk-cost text scanner, 3rd-person Illeism self-distancing advisor, and falsifiability criterion compiler.",
    "summaryUk": "Епістемічна логіка та верифікація аргументів: Dialectica, Kahneman Filter & Solomon Mirror (MCDA 87.4, 98% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/dialectica-kahneman-solomon.git\"",
    "url": "https://github.com/skupriienko/dialectica-kahneman-solomon"
  },
  {
    "name": "mycelium-desirepath-gestalt-graph",
    "track": "oss-diamonds",
    "cluster": "agent-protocols",
    "lenses": [
      "all",
      "agent-protocols"
    ],
    "hasRust": false,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 87.3,
    "detSharePct": 98,
    "wave": 3,
    "version": "v1.0.0",
    "license": "Apache-2.0",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-07T15:45:49Z",
    "featuredRank": 71,
    "stack": [
      "Python 3.11+",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Slime-mold pheromone-decay multi-path resilient graph router & knowledge link strengthener, CLI/tool-call Desire Paths sequence miner recommending macro shortcuts, and Gestalt missing-component detector.",
    "summaryUk": "Протокол та оркестрація агентів: Mycelium Pheromone Router, Desire-Path & Gestalt Graph (MCDA 87.3, 98% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/mycelium-desirepath-gestalt-graph.git\"",
    "url": "https://github.com/skupriienko/mycelium-desirepath-gestalt-graph"
  },
  {
    "name": "antifragile-barbell-pascal-ev",
    "track": "open-core",
    "cluster": "strategy-triz",
    "lenses": [
      "all",
      "strategy-triz"
    ],
    "hasRust": false,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 87.2,
    "detSharePct": 98,
    "wave": 2,
    "version": "v1.0.0",
    "license": "Apache-2.0 / Commercial",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-07T15:45:49Z",
    "featuredRank": 72,
    "stack": [
      "Python 3.11+",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Taleb 90/10 barbell capital/time allocator & hormetic stress test, real life-hour opportunity-cost & Pascal expected-value wager gate, loss-aversion milestone escrow verifier, and scarcity constraint solver.",
    "summaryUk": "Стратегічний аналіз, ТРВЗ та антикрихкість: Antifragile Barbell, Pascal Clock & Scarcity Solver (MCDA 87.2, 98% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/antifragile-barbell-pascal-ev.git\"",
    "url": "https://github.com/skupriienko/antifragile-barbell-pascal-ev"
  },
  {
    "name": "fat-tail-crisis-sim",
    "track": "open-core",
    "cluster": "strategy-triz",
    "lenses": [
      "all",
      "strategy-triz"
    ],
    "hasRust": true,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 87.1,
    "detSharePct": 97,
    "wave": 6,
    "version": "v1.0.0",
    "license": "Apache-2.0 / Commercial",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-07T13:48:08Z",
    "featuredRank": 73,
    "stack": [
      "Python 3.11+",
      "Pure Safe Rust",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Deterministic Pareto/Cauchy fat-tail stress-test engine and cascading-failure simulator for SRE budgets and portfolio resilience.",
    "summaryUk": "Стратегічний аналіз, ТРВЗ та антикрихкість: Fat-Tail Antifragile Crisis & Black-Swan Simulator (MCDA 87.1, 97% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/fat-tail-crisis-sim.git\"",
    "url": "https://github.com/skupriienko/fat-tail-crisis-sim"
  },
  {
    "name": "miller-guillotine-paradox-focus",
    "track": "oss-diamonds",
    "cluster": "cognitive-focus",
    "lenses": [
      "all",
      "cognitive-focus"
    ],
    "hasRust": true,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 87.1,
    "detSharePct": 98,
    "wave": 3,
    "version": "v1.0.0",
    "license": "MIT",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-07T15:45:49Z",
    "featuredRank": 74,
    "stack": [
      "Python 3.11+",
      "Pure Safe Rust",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Pure Safe Rust + Python strict 7+/-2 / FOCUS-3 working-memory WIP gate, hard deadline scope-amputation solver, Pareto frontier top-2 reducer, goal-to-spectra optical prism, and Peak-End retrospective scorer.",
    "summaryUk": "Когнітивне навантаження, фокус і PKM: Miller WIP Limiter, Guillotine & Attention Optics Suite (MCDA 87.1, 98% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/miller-guillotine-paradox-focus.git\"",
    "url": "https://github.com/skupriienko/miller-guillotine-paradox-focus"
  },
  {
    "name": "prometheus-doppelganger-stylometry",
    "track": "oss-diamonds",
    "cluster": "rhetoric-nlp",
    "lenses": [
      "all",
      "rhetoric-nlp"
    ],
    "hasRust": false,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 87.0,
    "detSharePct": 98,
    "wave": 4,
    "version": "v1.0.0",
    "license": "Apache-2.0",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-07T15:45:49Z",
    "featuredRank": 75,
    "stack": [
      "Python 3.11+",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Authorial stylometric fingerprint (sentence-length variance, function-word n-grams, lexical richness & AI-slop divergence verifier), 2nd/3rd-order consequence foresight tree builder, and corporate-jargon purifier.",
    "summaryUk": "Риторика, NLP та лінгвістичний аналіз: Prometheus Foresight & Digital Doppelganger Stylometry (MCDA 87.0, 98% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/prometheus-doppelganger-stylometry.git\"",
    "url": "https://github.com/skupriienko/prometheus-doppelganger-stylometry"
  },
  {
    "name": "praemissa-kuleshov-logos-graph",
    "track": "open-core",
    "cluster": "epistemic-logic",
    "lenses": [
      "all",
      "epistemic-logic"
    ],
    "hasRust": false,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 86.9,
    "detSharePct": 98,
    "wave": 2,
    "version": "v1.0.0",
    "license": "Apache-2.0 / Commercial",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-07T15:45:49Z",
    "featuredRank": 76,
    "stack": [
      "Python 3.11+",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Assumption-backed project task DAG with automatic invalidation cascade, Kuleshov rhetorical montage transition analyzer, cross-paragraph contradiction detector, and enthymeme hidden-premise extractor.",
    "summaryUk": "Епістемічна логіка та верифікація аргументів: Praemissa Assumption DAG, Kuleshov Montage & Logos Linter (MCDA 86.9, 98% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/praemissa-kuleshov-logos-graph.git\"",
    "url": "https://github.com/skupriienko/praemissa-kuleshov-logos-graph"
  },
  {
    "name": "habitops-diff",
    "track": "oss-diamonds",
    "cluster": "cognitive-focus",
    "lenses": [
      "all",
      "cognitive-focus"
    ],
    "hasRust": true,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 86.8,
    "detSharePct": 99,
    "wave": 4,
    "version": "v1.0.0",
    "license": "MIT",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-07T13:31:27Z",
    "featuredRank": 77,
    "stack": [
      "Python 3.11+",
      "Pure Safe Rust",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Treats routines as declarative YAML Infrastructure-as-Code (habitops plan/apply/diff): computes streak-shame-free git-diff ideal vs actual behavioral patches, Higuchi fractal stability, domain entropy, and Git/CLI action-vs-identity alignment.",
    "summaryUk": "Когнітивне навантаження, фокус і PKM: HabitOps: Declarative IaC & git-diff for Behavioral Systems (MCDA 86.8, 99% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/habitops-diff.git\"",
    "url": "https://github.com/skupriienko/habitops-diff"
  },
  {
    "name": "hyle-historia-commit-rhetor",
    "track": "oss-diamonds",
    "cluster": "code-ci-gates",
    "lenses": [
      "all",
      "code-ci-gates"
    ],
    "hasRust": false,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 86.8,
    "detSharePct": 98,
    "wave": 1,
    "version": "v1.0.0",
    "license": "Apache-2.0",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-07T15:45:49Z",
    "featuredRank": 78,
    "stack": [
      "Python 3.11+",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Matter-vs-form ceremonial boilerplate-to-essence AST ratio linter, causal architectural narrative changelog synthesizer, commit/ADR rationale triad linter, and fail-fast CI stage cost ordering solver.",
    "summaryUk": "Інструмент аналізу коду та CI-гейт: Hyle AST Boilerplate, Historia Changelog & Commit Rhetor (MCDA 86.8, 98% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/hyle-historia-commit-rhetor.git\"",
    "url": "https://github.com/skupriienko/hyle-historia-commit-rhetor"
  },
  {
    "name": "chronos-ultradian-metabolic-scheduler",
    "track": "oss-diamonds",
    "cluster": "cognitive-focus",
    "lenses": [
      "all",
      "cognitive-focus"
    ],
    "hasRust": true,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 86.7,
    "detSharePct": 98,
    "wave": 3,
    "version": "v1.0.0",
    "license": "MIT",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-07T15:45:49Z",
    "featuredRank": 79,
    "stack": [
      "Python 3.11+",
      "Pure Safe Rust",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Pure Safe Rust + Python chronotype peak/trough task-type matcher, cognitive ATP budget & 90/20 ultradian block packer, progressive stress-recovery calibrator, burnout homeostasis controller, and circadian defect-risk scorer.",
    "summaryUk": "Когнітивне навантаження, фокус і PKM: Chronos Ultradian, Metabolic ATP & Hormesis Scheduler (MCDA 86.7, 98% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/chronos-ultradian-metabolic-scheduler.git\"",
    "url": "https://github.com/skupriienko/chronos-ultradian-metabolic-scheduler"
  },
  {
    "name": "aurelius-stoic-gate",
    "track": "oss-diamonds",
    "cluster": "cognitive-focus",
    "lenses": [
      "all",
      "cognitive-focus"
    ],
    "hasRust": true,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 86.6,
    "detSharePct": 97,
    "wave": 6,
    "version": "v1.0.0",
    "license": "Apache-2.0",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-07T13:48:08Z",
    "featuredRank": 80,
    "stack": [
      "Python 3.11+",
      "Pure Safe Rust",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Deterministic Stoic dichotomy-of-control intake classifier separating controllable actions from external noise with emotional stressor circuit breakers.",
    "summaryUk": "Когнітивне навантаження, фокус і PKM: Aurelius Dichotomy-of-Control & Stressor Circuit Breaker (MCDA 86.6, 97% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/aurelius-stoic-gate.git\"",
    "url": "https://github.com/skupriienko/aurelius-stoic-gate"
  },
  {
    "name": "neural-intent-dere-codec",
    "track": "oss-diamonds",
    "cluster": "epistemic-logic",
    "lenses": [
      "all",
      "epistemic-logic"
    ],
    "hasRust": false,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 86.6,
    "detSharePct": 98,
    "wave": 4,
    "version": "v1.0.0",
    "license": "Apache-2.0",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-07T15:45:49Z",
    "featuredRank": 81,
    "stack": [
      "Python 3.11+",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Compact Fillmore case-grammar semantic-frame codec compressing natural-language agent directives into unambiguous typed slots, plus de re vs de dicto entity/URI binding verifier preventing hallucinated ID substitution.",
    "summaryUk": "Епістемічна логіка та верифікація аргументів: Neural Intent Case-Grammar & De-Re Binding Codec (MCDA 86.6, 98% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/neural-intent-dere-codec.git\"",
    "url": "https://github.com/skupriienko/neural-intent-dere-codec"
  },
  {
    "name": "echo-inverse-luhmann-shoshin",
    "track": "oss-diamonds",
    "cluster": "epistemic-logic",
    "lenses": [
      "all",
      "epistemic-logic"
    ],
    "hasRust": false,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 86.5,
    "detSharePct": 98,
    "wave": 2,
    "version": "v1.0.0",
    "license": "Apache-2.0",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-07T15:45:49Z",
    "featuredRank": 82,
    "stack": [
      "Python 3.11+",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Steelman counter-hypothesis & disconfirming query builder, 2nd-order observation blind-spot & isolated-note detector across Zettelkasten/OKF vaults, prior-free anomaly scanner, and coupling drift monitor.",
    "summaryUk": "Епістемічна логіка та верифікація аргументів: Echo Chamber Inverse, Luhmann Mirror & Shoshin Scanner (MCDA 86.5, 98% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/echo-inverse-luhmann-shoshin.git\"",
    "url": "https://github.com/skupriienko/echo-inverse-luhmann-shoshin"
  },
  {
    "name": "stigmergy-immunoreactive-guard",
    "track": "open-core",
    "cluster": "agent-protocols",
    "lenses": [
      "all",
      "agent-protocols"
    ],
    "hasRust": true,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 86.4,
    "detSharePct": 96,
    "wave": 4,
    "version": "v1.0.0",
    "license": "Apache-2.0 / Commercial",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-07T13:32:12Z",
    "featuredRank": 83,
    "stack": [
      "Python 3.11+",
      "Pure Safe Rust",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "SRE & multi-agent runtime guard detecting silent deadlocks via stigmergic trace decay, negative-selection immune whitelisting of Self API/MCP payloads, programmed TTL apoptosis for stale flags/tokens, Via-Negativa shell traps, and flamegraph diffs.",
    "summaryUk": "Протокол та оркестрація агентів: Stigmergy Deadlock Watchdog, Flamegraph Narrator & API Guard (MCDA 86.4, 96% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/stigmergy-immunoreactive-guard.git\"",
    "url": "https://github.com/skupriienko/stigmergy-immunoreactive-guard"
  },
  {
    "name": "quantum-hypothesis-state-bisector",
    "track": "oss-diamonds",
    "cluster": "code-ci-gates",
    "lenses": [
      "all",
      "code-ci-gates"
    ],
    "hasRust": false,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 86.4,
    "detSharePct": 98,
    "wave": 3,
    "version": "v1.0.0",
    "license": "Apache-2.0",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-07T15:45:49Z",
    "featuredRank": 84,
    "stack": [
      "Python 3.11+",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Parallel hypothesis state-superposition evaluator, logarithmic invariant divergence bisector, and hidden cyclomatic/dataflow contour complexity radar.",
    "summaryUk": "Інструмент аналізу коду та CI-гейт: Quantum Hypothesis State-Bisector & Contour Radar (MCDA 86.4, 98% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/quantum-hypothesis-state-bisector.git\"",
    "url": "https://github.com/skupriienko/quantum-hypothesis-state-bisector"
  },
  {
    "name": "agudeza-bisociation-engine",
    "track": "oss-diamonds",
    "cluster": "strategy-triz",
    "lenses": [
      "all",
      "strategy-triz"
    ],
    "hasRust": true,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 86.2,
    "detSharePct": 95,
    "wave": 6,
    "version": "v1.0.0",
    "license": "Apache-2.0",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-07T13:48:08Z",
    "featuredRank": 85,
    "stack": [
      "Python 3.11+",
      "Pure Safe Rust",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Koestler bisociation and Baltasar Gracian Agudeza engine colliding orthogonal domains across knowledge graphs to surface non-obvious syntheses.",
    "summaryUk": "Стратегічний аналіз, ТРВЗ та антикрихкість: Agudeza Distant-Concept Bisociation & Collision Engine (MCDA 86.2, 95% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/agudeza-bisociation-engine.git\"",
    "url": "https://github.com/skupriienko/agudeza-bisociation-engine"
  },
  {
    "name": "spotcom-tacit-skill-marketplace",
    "track": "open-core",
    "cluster": "strategy-triz",
    "lenses": [
      "all",
      "strategy-triz"
    ],
    "hasRust": false,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 86.2,
    "detSharePct": 98,
    "wave": 4,
    "version": "v1.0.0",
    "license": "Apache-2.0 / Commercial",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-07T15:45:49Z",
    "featuredRank": 86,
    "stack": [
      "Python 3.11+",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Veteran-to-operator tacit-competency & crisis-playbook matching engine paired with SKILL.md security/token-budget/frontmatter scorer, capability-vector indexer, and duplicate detector.",
    "summaryUk": "Стратегічний аналіз, ТРВЗ та антикрихкість: SpotCom Tacit-Skill Transfer & Marketplace Linter (MCDA 86.2, 98% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/spotcom-tacit-skill-marketplace.git\"",
    "url": "https://github.com/skupriienko/spotcom-tacit-skill-marketplace"
  },
  {
    "name": "pals-protege-mnemosyne-pacer",
    "track": "open-core",
    "cluster": "cognitive-focus",
    "lenses": [
      "all",
      "cognitive-focus"
    ],
    "hasRust": false,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 86.1,
    "detSharePct": 98,
    "wave": 3,
    "version": "v1.0.0",
    "license": "Apache-2.0 / Commercial",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-07T15:45:49Z",
    "featuredRank": 87,
    "stack": [
      "Python 3.11+",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Personalized skill-DAG curriculum synthesizer, Protege-Effect Feynman explanation completeness evaluator, Cloze active-recall generator, ZPD difficulty PID controller, and chat/ADR FSRS retention scheduler.",
    "summaryUk": "Когнітивне навантаження, фокус і PKM: PALS Skill-DAG, Protege-Effect & Mnemosyne FSRS Pacer (MCDA 86.1, 98% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/pals-protege-mnemosyne-pacer.git\"",
    "url": "https://github.com/skupriienko/pals-protege-mnemosyne-pacer"
  },
  {
    "name": "blue-ocean-org-radar",
    "track": "open-core",
    "cluster": "strategy-triz",
    "lenses": [
      "all",
      "strategy-triz"
    ],
    "hasRust": true,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 86.0,
    "detSharePct": 95,
    "wave": 4,
    "version": "v1.0.0",
    "license": "Apache-2.0 / Commercial",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-07T13:48:07Z",
    "featuredRank": 88,
    "stack": [
      "Python 3.11+",
      "Pure Safe Rust",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Quantitative Blue-Ocean ERRC feature-overlap & Red-Ocean scanner, Shoshin anti-summarizer surfacing 1% negative outliers erased by LLM averages, Roche-limit org split calculator, blind pre-meeting dispersion pulse, and Rust fat-tail crisis simulator.",
    "summaryUk": "Стратегічний аналіз, ТРВЗ та антикрихкість: Blue Ocean ERRC Navigator, Shoshin Outlier & Crisis Simulator (MCDA 86.0, 95% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/blue-ocean-org-radar.git\"",
    "url": "https://github.com/skupriienko/blue-ocean-org-radar"
  },
  {
    "name": "zeigarnik-phoenix-scent-ignite",
    "track": "oss-diamonds",
    "cluster": "cognitive-focus",
    "lenses": [
      "all",
      "cognitive-focus"
    ],
    "hasRust": false,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 86.0,
    "detSharePct": 98,
    "wave": 3,
    "version": "v1.0.0",
    "license": "MIT",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-07T15:45:49Z",
    "featuredRank": 89,
    "stack": [
      "Python 3.11+",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Zeigarnik open-loop 2-minute frictionless starter, Arrhenius activation-energy barrier decomposer, abandoned-idea & stashed-branch salvage scorer, cognitive breadcrumb snapshotter, and shutdown offload externalizer.",
    "summaryUk": "Когнітивне навантаження, фокус і PKM: Zeigarnik Inertia, Phoenix Salvage & Scent Trail Engine (MCDA 86.0, 98% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/zeigarnik-phoenix-scent-ignite.git\"",
    "url": "https://github.com/skupriienko/zeigarnik-phoenix-scent-ignite"
  },
  {
    "name": "entelechy-imago-arete-compass",
    "track": "oss-diamonds",
    "cluster": "cognitive-focus",
    "lenses": [
      "all",
      "cognitive-focus"
    ],
    "hasRust": false,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 85.9,
    "detSharePct": 98,
    "wave": 2,
    "version": "v1.0.0",
    "license": "MIT",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-07T15:45:49Z",
    "featuredRank": 90,
    "stack": [
      "Python 3.11+",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Personal Atlas of Principles compiler & values-aligned decision scorer, declared priorities vs calendar/git-log behavior drift auditor, Aristotelian virtue micro-choice ledger, and North-Star milestone graph.",
    "summaryUk": "Когнітивне навантаження, фокус і PKM: Entelechy Principles Atlas, Imago Drift & Arete Compass (MCDA 85.9, 98% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/entelechy-imago-arete-compass.git\"",
    "url": "https://github.com/skupriienko/entelechy-imago-arete-compass"
  },
  {
    "name": "tetralemma-sunkcost-gate",
    "track": "oss-diamonds",
    "cluster": "epistemic-logic",
    "lenses": [
      "all",
      "epistemic-logic"
    ],
    "hasRust": true,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 85.8,
    "detSharePct": 96,
    "wave": 7,
    "version": "v1.0.0",
    "license": "Apache-2.0",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-07T13:48:08Z",
    "featuredRank": 91,
    "stack": [
      "Python 3.11+",
      "Pure Safe Rust",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Catuskoti 4-quadrant tetralemma reframer and zero-based sunk-cost eviction gate for projects, features, and commitments.",
    "summaryUk": "Епістемічна логіка та верифікація аргументів: Tetralemma 4-Quadrant & Sunk-Cost Eviction Gate (MCDA 85.8, 96% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/tetralemma-sunkcost-gate.git\"",
    "url": "https://github.com/skupriienko/tetralemma-sunkcost-gate"
  },
  {
    "name": "sq3r-sapir-gardenpath-syntax",
    "track": "oss-diamonds",
    "cluster": "rhetoric-nlp",
    "lenses": [
      "all",
      "rhetoric-nlp"
    ],
    "hasRust": false,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 85.8,
    "detSharePct": 98,
    "wave": 3,
    "version": "v1.0.0",
    "license": "Apache-2.0",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-07T15:45:49Z",
    "featuredRank": 92,
    "stack": [
      "Python 3.11+",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "SQ3R structural pre-reading map & question extractor, Sapir-Whorf agency/precision lexical frame analyzer, Garden-Path syntactic ambiguity detector, and isomorphic mental-model analogy generator.",
    "summaryUk": "Риторика, NLP та лінгвістичний аналіз: SQ3R Map, Sapir-Whorf Lexicon & Garden-Path Syntax Linter (MCDA 85.8, 98% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/sq3r-sapir-gardenpath-syntax.git\"",
    "url": "https://github.com/skupriienko/sq3r-sapir-gardenpath-syntax"
  },
  {
    "name": "kairos-gracian-strategem-oracle",
    "track": "open-core",
    "cluster": "strategy-triz",
    "lenses": [
      "all",
      "strategy-triz"
    ],
    "hasRust": false,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 85.7,
    "detSharePct": 98,
    "wave": 4,
    "version": "v1.0.0",
    "license": "Apache-2.0 / Commercial",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-07T15:45:49Z",
    "featuredRank": 93,
    "stack": [
      "Python 3.11+",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Opportune-window & irreversibility timing simulator paired with structured 300-maxim Balthasar Gracian, Sun Tzu & Machiavelli situational decision matrix CLI/MCP.",
    "summaryUk": "Стратегічний аналіз, ТРВЗ та антикрихкість: Kairos Opportune-Window & Gracian Decision Matrix (MCDA 85.7, 98% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/kairos-gracian-strategem-oracle.git\"",
    "url": "https://github.com/skupriienko/kairos-gracian-strategem-oracle"
  },
  {
    "name": "bwi-shadow-dialectic-cards",
    "track": "open-core",
    "cluster": "epistemic-logic",
    "lenses": [
      "all",
      "epistemic-logic"
    ],
    "hasRust": false,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 85.6,
    "detSharePct": 98,
    "wave": 2,
    "version": "v1.0.0",
    "license": "Apache-2.0 / Commercial",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-07T15:45:49Z",
    "featuredRank": 94,
    "stack": [
      "Python 3.11+",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Consolidated BWI Card Decks engine: adversarial Jungian shadow-assumption challenger, structured card-collision synthesis, controlled stochastic perturbation draw, and stakeholder role-inversion deck.",
    "summaryUk": "Епістемічна логіка та верифікація аргументів: BWI Shadow Twin, Dialectical & Perspective Card Decks (MCDA 85.6, 98% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/bwi-shadow-dialectic-cards.git\"",
    "url": "https://github.com/skupriienko/bwi-shadow-dialectic-cards"
  },
  {
    "name": "life-entropy-fractal-plasticity",
    "track": "oss-diamonds",
    "cluster": "cognitive-focus",
    "lenses": [
      "all",
      "cognitive-focus"
    ],
    "hasRust": true,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 85.5,
    "detSharePct": 98,
    "wave": 3,
    "version": "v1.0.0",
    "license": "MIT",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-07T15:45:49Z",
    "featuredRank": 95,
    "stack": [
      "Python 3.11+",
      "Pure Safe Rust",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Pure Safe Rust + Python Shannon/Boltzmann multi-domain disorder & neglect alerts, self-similar micro/meso/macro habit tree, deliberate-practice myelination curve detector, and Kaizen-Orbit review scheduler.",
    "summaryUk": "Когнітивне навантаження, фокус і PKM: Life Entropy Monitor, Fractal Habit & Neuroplasticity Suite (MCDA 85.5, 98% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/life-entropy-fractal-plasticity.git\"",
    "url": "https://github.com/skupriienko/life-entropy-fractal-plasticity"
  },
  {
    "name": "dehabit-scarcity-focus-firewall",
    "track": "oss-diamonds",
    "cluster": "cognitive-focus",
    "lenses": [
      "all",
      "cognitive-focus"
    ],
    "hasRust": false,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 85.4,
    "detSharePct": 98,
    "wave": 4,
    "version": "v1.0.0",
    "license": "MIT",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-07T15:45:49Z",
    "featuredRank": 96,
    "stack": [
      "Python 3.11+",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Zen dopamine-loop breaker with declarative distraction-domain blocklist, hosts/DNS-zone policy generator & context-switch cooldown timer, plus deterministic bidirectional Markdown vault & frontmatter hash synchronizer.",
    "summaryUk": "Когнітивне навантаження, фокус і PKM: De-Habit Attention Firewall & PKM Vault Syncer (MCDA 85.4, 98% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/dehabit-scarcity-focus-firewall.git\"",
    "url": "https://github.com/skupriienko/dehabit-scarcity-focus-firewall"
  },
  {
    "name": "bwi-council-compass-alchemy",
    "track": "open-core",
    "cluster": "cognitive-focus",
    "lenses": [
      "all",
      "cognitive-focus"
    ],
    "hasRust": false,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 85.3,
    "detSharePct": 98,
    "wave": 4,
    "version": "v1.0.0",
    "license": "Apache-2.0 / Commercial",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-07T15:45:49Z",
    "featuredRank": 97,
    "stack": [
      "Python 3.11+",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Consolidated BWI Card Decks Part 2: multi-archetype internal boardroom debate simulator, trade-off cardinal vector resolver, hero/obstacle story-arc transformer, geodesic path finder, and combinatorial card spark.",
    "summaryUk": "Когнітивне навантаження, фокус і PKM: Inner Council, Values Compass & Narrative Alchemy Decks (MCDA 85.3, 98% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/bwi-council-compass-alchemy.git\"",
    "url": "https://github.com/skupriienko/bwi-council-compass-alchemy"
  },
  {
    "name": "aporia-competency-dag",
    "track": "oss-diamonds",
    "cluster": "cognitive-focus",
    "lenses": [
      "all",
      "cognitive-focus"
    ],
    "hasRust": true,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 85.2,
    "detSharePct": 96,
    "wave": 7,
    "version": "v1.0.0",
    "license": "Apache-2.0",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-07T13:48:08Z",
    "featuredRank": 98,
    "stack": [
      "Python 3.11+",
      "Pure Safe Rust",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Models skill and competency prerequisites as a DAG, pinpointing Socratic aporia gaps and computing minimal learning paths.",
    "summaryUk": "Когнітивне навантаження, фокус і PKM: Aporia Competency DAG & Socratic Prerequisite Gate (MCDA 85.2, 96% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/aporia-competency-dag.git\"",
    "url": "https://github.com/skupriienko/aporia-competency-dag"
  },
  {
    "name": "symbiotic-clinical-protocol-qa",
    "track": "oss-diamonds",
    "cluster": "appsec-supply",
    "lenses": [
      "all",
      "appsec-supply"
    ],
    "hasRust": false,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 85.1,
    "detSharePct": 98,
    "wave": 4,
    "version": "v1.0.0",
    "license": "Apache-2.0",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-07T15:45:49Z",
    "featuredRank": 99,
    "stack": [
      "Python 3.11+",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Strictly non-diagnostic software-QA rule-table verifier for HL7 FHIR PlanDefinition/DetectedIssue contraindication matrices, dosage range boundary checks, and longitudinal recovery milestone FSM consistency.",
    "summaryUk": "Гейт безпеки AppSec і ланцюга постачання: Symbiotic Non-Diagnostic Protocol & Milestone QA Gate (MCDA 85.1, 98% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/symbiotic-clinical-protocol-qa.git\"",
    "url": "https://github.com/skupriienko/symbiotic-clinical-protocol-qa"
  },
  {
    "name": "mirror-emotions-eq-weather",
    "track": "open-core",
    "cluster": "rhetoric-nlp",
    "lenses": [
      "all",
      "rhetoric-nlp"
    ],
    "hasRust": false,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 84.9,
    "detSharePct": 98,
    "wave": 3,
    "version": "v1.0.0",
    "license": "MIT",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-07T15:45:49Z",
    "featuredRank": 100,
    "stack": [
      "Python 3.11+",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "2-4 player conflict-deescalation & NVC card state machine, continuous valence-arousal wave fronts & barometric stress drop monitor, and Communication Accommodation Theory convergence meter.",
    "summaryUk": "Риторика, NLP та лінгвістичний аналіз: Mirror of Emotions NVC & Emotional Weather Station (MCDA 84.9, 98% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/mirror-emotions-eq-weather.git\"",
    "url": "https://github.com/skupriienko/mirror-emotions-eq-weather"
  },
  {
    "name": "curator-bm25-sieve",
    "track": "oss-diamonds",
    "cluster": "rhetoric-nlp",
    "lenses": [
      "all",
      "rhetoric-nlp"
    ],
    "hasRust": true,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 84.8,
    "detSharePct": 98,
    "wave": 7,
    "version": "v1.0.0",
    "license": "Apache-2.0",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-07T13:48:08Z",
    "featuredRank": 101,
    "stack": [
      "Python 3.11+",
      "Pure Safe Rust",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Zero-LLM Pure Safe Rust BM25 + Jaccard/MinHash information sieve filtering redundant feeds, notes, and duplicate research artifacts.",
    "summaryUk": "Риторика, NLP та лінгвістичний аналіз: Curator BM25 Information Sieve & Signal Deduplicator (MCDA 84.8, 98% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/curator-bm25-sieve.git\"",
    "url": "https://github.com/skupriienko/curator-bm25-sieve"
  },
  {
    "name": "cra-csaf-openvex-linter",
    "track": "open-core",
    "cluster": "appsec-supply",
    "lenses": [
      "all",
      "appsec-finops",
      "appsec-supply",
      "python-rust"
    ],
    "hasRust": true,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 92.0,
    "detSharePct": 100,
    "wave": 8,
    "version": "v1.0.0",
    "license": "Apache-2.0 (<200 Free)",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-07T17:40:00Z",
    "featuredRank": 102,
    "stack": [
      "Python 3.11+",
      "Pure Safe Rust",
      "EU CRA",
      "CSAF 2.0",
      "OpenVEX",
      "MCP 2026-07-28"
    ],
    "summary": "Zero-dependency EU CRA (Regulation (EU) 2024/2847) CSAF 2.0, OpenVEX v0.2.0, CycloneDX/SPDX SBOM, live ENISA EUVD matching & 24h Art. 14 SRP pre-filled bundle linter.",
    "summaryUk": "Детермінований CI/CD-лінтер EU CRA (CSAF 2.0, OpenVEX v0.2.0, CycloneDX/SPDX SBOM, ENISA EUVD та 24h Art. 14 SRP бандл, MCDA 92.0, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/cra-csaf-openvex-linter.git\"",
    "url": "https://github.com/skupriienko/cra-csaf-openvex-linter"
  },
  {
    "name": "pci-643-script-sentinel",
    "track": "open-core",
    "cluster": "appsec-supply",
    "lenses": [
      "all",
      "appsec-finops",
      "appsec-supply",
      "python-rust"
    ],
    "hasRust": true,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 91.0,
    "detSharePct": 100,
    "wave": 8,
    "version": "v1.0.0",
    "license": "Apache-2.0 (<200 Free)",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-07T17:40:00Z",
    "featuredRank": 103,
    "stack": [
      "Python 3.11+",
      "Pure Safe Rust",
      "PCI DSS 4.0.1",
      "SRI / CSP",
      "MCP 2026-07-28"
    ],
    "summary": "Automated PCI DSS 4.0.1 6.4.3 & 11.6.1 payment-page script authorization, SRI/CSP header integrity & tamper-evident QSA inventory ledger sentinel.",
    "summaryUk": "Автоматизований вартовий PCI DSS 4.0.1 6.4.3 і 11.6.1 для авторизації скриптів оплати, перевірки SRI/CSP та незмінного реєстру QSA (MCDA 91.0, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/pci-643-script-sentinel.git\"",
    "url": "https://github.com/skupriienko/pci-643-script-sentinel"
  },
  {
    "name": "wbcsd-pact-v3-pcf-gate",
    "track": "open-core",
    "cluster": "code-ci-gates",
    "lenses": [
      "all",
      "code-ci-gates",
      "python-rust"
    ],
    "hasRust": true,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 93.0,
    "detSharePct": 100,
    "wave": 8,
    "version": "v1.0.0",
    "license": "Apache-2.0 (<200 Free)",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-07T17:40:00Z",
    "featuredRank": 104,
    "stack": [
      "Python 3.11+",
      "Pure Safe Rust",
      "PACT v3.0.0",
      "Decimal PCF",
      "MCP 2026-07-28"
    ],
    "summary": "Deterministic WBCSD PACT v3.0.0 Product Carbon Footprint JSON Schema, Decimal biogenic/fossil mass-balance & OpenAPI OIDC/DataEvents pre-flight gate.",
    "summaryUk": "Детермінований pre-flight гейт WBCSD PACT v3.0.0 для ProductFootprint JSON, Decimal-балансу викидів та OpenAPI OIDC/DataEvents (MCDA 93.0, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/wbcsd-pact-v3-pcf-gate.git\"",
    "url": "https://github.com/skupriienko/wbcsd-pact-v3-pcf-gate"
  }
]
);
