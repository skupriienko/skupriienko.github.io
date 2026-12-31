/**
 * Curated public repository catalog for Serhii Kupriienko (@skupriienko).
 * 155 public repositories (153 cataloged engineering tools + 2 Hub repos).
 */

export const DOMAIN_CLUSTERS = Object.freeze([
  { id: "all", label: "All 155", labelUk: "Усі 155" },
  { id: "agent-protocols", label: "Agent Protocols", labelUk: "Протоколи агентів" },
  { id: "code-ci-gates", label: "Code & CI Gates", labelUk: "Код і CI-гейти" },
  { id: "appsec-supply", label: "AppSec & Supply Chain", labelUk: "AppSec і безпека" },
  { id: "epistemic-logic", label: "Epistemic Logic", labelUk: "Епістемічна логіка" },
  { id: "strategy-synthesis", label: "Strategy & Synthesis", labelUk: "Стратегія і синтез" },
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
    "version": "v2.0.5",
    "license": "Apache-2.0",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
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
    "name": "mcp-spendguard",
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
    "version": "v1.0.3",
    "license": "Apache-2.0 (<200 Free)",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 2,
    "stack": [
      "Python",
      "Rust",
      "FastAPI",
      "OWASP MCP03"
    ],
    "summary": "Deterministic L7 MCP proxy (<0.11 ms overhead) enforcing SHA-256 mcp-lock.json pinning, OWASP MCP03:2025 anti-poisoning scans, STDIO sanitization, and a 3-strike token-loop circuit breaker.",
    "summaryUk": "Детермінований L7 MCP-проксі (<0.11 мс) із SHA-256 пінінгом схем mcp-lock.json, сканером OWASP MCP03:2025, очищенням STDIO та 3-кроковим запобіжником зациклень токенів.",
    "installCmd": "pip install \"git+https://github.com/skupriienko/mcp-spendguard.git\"",
    "url": "https://github.com/skupriienko/mcp-spendguard"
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
    "version": "v2.0.5",
    "license": "Apache-2.0",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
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
    "version": "v2.1.3",
    "license": "Apache-2.0",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 4,
    "stack": [
      "Python 3.10+",
      "QUIPU/2.1",
      "MCP",
      "0 Deps"
    ],
    "summary": "Zero-dependency structured data standard with 100% JSON bijection, typed @table grids without key repetition, inline double-entry math (^sum, ^net), T0–T3 taint tiers, and SHA-256 seals.",
    "summaryUk": "Стандарт структурованих даних із нулем залежностей, 100% бієкцією з JSON, типізованими таблицями @table, вбудованою подвійною бухгалтерією та SHA-256 контролем цілісності.",
    "installCmd": "pip install \"git+https://github.com/skupriienko/quipu.git\"",
    "url": "https://github.com/skupriienko/quipu"
  },
  {
    "name": "git-cortex",
    "track": "core-protocols",
    "cluster": "agent-protocols",
    "lenses": [
      "all",
      "ai-protocols",
      "python-rust",
      "nlp-data"
    ],
    "hasRust": true,
    "hasMcp": true,
    "isDiamond": false,
    "version": "v1.0.1",
    "license": "MIT",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-18T20:45:00Z",
    "featuredRank": 5,
    "stack": [
      "Python 3.11+",
      "Pure Safe Rust",
      "Git reftable",
      "SQLite FTS5",
      "MCP (19 Tools)",
      "0 Deps"
    ],
    "summary": "Zero-dependency Git reftable + ?mode=ro SQLite FTS5/2-hop PPR/int8 vector cognitive memory and Cowan 4±1 focus router with Pure Safe Rust (#![forbid(unsafe_code)]) microkernel, 97.2% R@5 / 99.6% R@10 LongMemEval ([vectors]), 94.65% R@10 LoCoMo ([stdlib]), and a 19-tool Stdio MCP server.",
    "summaryUk": "Когнітивна пам’ять і маршрутизатор фокуса Cowan 4±1 без залежностей на базі Git reftable та ?mode=ro SQLite FTS5 / 2-hop PPR / int8-векторів із мікроядром Pure Safe Rust (#![forbid(unsafe_code)]), 97.2% R@5 / 99.6% R@10 на LongMemEval ([vectors]), 94.65% R@10 на LoCoMo ([stdlib]) та 19-інструментним Stdio MCP-сервером.",
    "installCmd": "pip install \"git+https://github.com/skupriienko/git-cortex.git\"",
    "url": "https://github.com/skupriienko/git-cortex"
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
    "version": "v2.5.2",
    "license": "Apache-2.0",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 6,
    "stack": [
      "Python 3.10+",
      "Rust cdylib",
      "MCP (10 Tools)",
      "ASD-STE100",
      "0 Deps"
    ],
    "summary": "Universal Python + Rust C-ABI human-presentation, classical rhetoric, cadence, euphony & anti-slop engine (v2.5.2) featuring context-gated ASD-STE100 Issue 9, a 7-Law Rhetorical FSM + fuzzer, 6-stage deterministic pipeline, 10+ locales, and a 11-tool Stdio MCP server.",
    "summaryUk": "Універсальний рушій людського представлення, класичної риторики, каденсу, милозвучності й антиштампів на Python + Rust C-ABI (v2.5.2) із контекстно-керованим ASD-STE100 Issue 9, 7-законним риторичним FSM, 6-етапним конвеєром, 10+ локалями та 10-інструментним MCP.",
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
    "version": "v2.0.5",
    "license": "Apache-2.0",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 7,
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
    "version": "v1.1.0",
    "license": "Apache-2.0",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-31T08:00:00Z",
    "featuredRank": 8,
    "stack": [
      "Python 3.10+",
      "Safe Rust (0 unsafe)",
      "Browser App",
      "MCP (12 Tools)",
      "LSP",
      "0 Deps"
    ],
    "summary": "Ruff-inspired Ukrainian Orthography 2026 (§§ 1–168 + Покажчик lexicon) linter, idempotent formatter, offline browser app, Stdio LSP server, 7-Law FSM, DOCX adapter, and 12-tool Stdio MCP server with optional Pure Safe Rust (#![forbid(unsafe_code)]) scanner.",
    "summaryUk": "Лінтер та ідемпотентний форматтер чинного українського правопису 2026 (§§ 1–168 + Словник-покажчик) за архітектурою Ruff, локальний вебзастосунок у браузері, Stdio LSP, 7-законний FSM та 12-інструментний MCP із чистим безпечним Rust (#![forbid(unsafe_code)]).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/pravopys.git\"",
    "liveUrl": "pravopys/",
    "liveLabel": "Live App ↗",
    "liveLabelUk": "Онлайн Правопис-2026 ↗",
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
    "version": "v1.1.3",
    "license": "Apache-2.0",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 9,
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
    "version": "v0.1.3",
    "license": "Apache-2.0",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 10,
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
    "version": "v1.2.2",
    "license": "Apache-2.0",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 11,
    "stack": [
      "Python",
      "Safe Rust",
      "MCP"
    ],
    "summary": "English-only 164-rule multi-agent adversarial debate, L1–L5 rationale cross-examination, concurrent code-review tribunal, and Collaborative Multi-Discipline Review Team (be/become any medium for any target) powered by Dung argumentation, Pozner-Dodd probing, and STE-100 + Pause-Effect wire compression.",
    "summaryUk": "Англомовний рушій мультиагентних дебатів (164 правила), перехресної перевірки L1–L5, трибуналу PR-рев'ю та колаборативної мультидисциплінарної команди рев'ю (be/become будь-яке середовище для будь-якої цілі) з аргументацією Дунга та стисненням STE-100 + Pause-Effect.",
    "installCmd": "pip install \"git+https://github.com/skupriienko/rostra.git\"",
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
    "version": "v1.0.4",
    "license": "Apache-2.0",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 12,
    "stack": [
      "Python",
      "Safe Rust",
      "MCP"
    ],
    "summary": "28-role orthogonal Subagent Atlas, Rezaei Best-Worst Method (BWM) + Zwicky morphological diversity engine, cognitive phase non-overlap verifier (Discovery != Plan != Execute != Verify, author != verifier, W_i ∩ W_j = ∅), and Agent Orchestration Map compiler.",
    "summaryUk": "Атлас із 28 ортогональних ролей субагентів, рушій BWM (метод найкращого-найгіршого) + морфологічного розмаїття Цвікі, верифікатор неперетину когнітивних фаз та компілятор Карт оркестрування агентів (Python + Safe Rust + MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/taxis.git\"",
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
    "version": "v1.0.4",
    "license": "Apache-2.0",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 13,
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
    "version": "v2.0.1",
    "license": "MIT",
    "stars": 66,
    "forks": 17,
    "updatedAt": "2026-12-08T09:26:07Z",
    "featuredRank": 14,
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
    "version": "v2.0.1",
    "license": "MIT",
    "stars": 15,
    "forks": 5,
    "updatedAt": "2026-12-08T09:26:19Z",
    "featuredRank": 15,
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
    "name": "flowtoc",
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
    "version": "v1.0.2",
    "license": "Apache-2.0 / Commercial",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 16,
    "stack": [
      "Python 3.11+",
      "Pure Safe Rust",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Pure Safe Rust git-log/blame/PR-timeline & Python AST analyzer measuring Goldratt Theory-of-Constraints wait-states (commit->review->merge muda), human bus-factor bottlenecks, orphaned critical modules, tectonic co-change fault lines, and Vitruvian (Firmitas/Utilitas/Venustas) structural health.",
    "summaryUk": "Інструмент аналізу коду та CI-гейт: Vitruvius & TOC Engineering Flow Profiler (MCDA 94.5, 97% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/flowtoc.git\"",
    "url": "https://github.com/skupriienko/flowtoc"
  },
  {
    "name": "flakegate",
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
    "version": "v1.0.2",
    "license": "Apache-2.0 / Commercial",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 17,
    "stack": [
      "Python 3.11+",
      "Pure Safe Rust",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Zero-overhead sys.monitoring post-mortem flight recorder for failing CI tests, Rust SplitMix64 deterministic clock/seed/order chaos injector reproducing flaky tests, adversarial boundary falsifier, cold-recovery canary runner, and sandboxed Markdown runbook code-block verifier.",
    "summaryUk": "Інструмент аналізу коду та CI-гейт: Adversarial Pytest, Doc-Test & Flake Chaos Gate (MCDA 93.2, 98% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/flakegate.git\"",
    "url": "https://github.com/skupriienko/flakegate"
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
    "version": "v1.0.2",
    "license": "Apache-2.0",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 18,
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
    "name": "negolint",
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
    "version": "v1.0.2",
    "license": "Apache-2.0 / Commercial",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 19,
    "stack": [
      "Python 3.11+",
      "Pure Safe Rust",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Local-first pre-flight communication & negotiation analyzer checking BATNA/anchor completeness, hedging/aggression triggers, Giles Communication Accommodation convergence, cognitive-dissonance stance shifts, and calendar meeting-entropy burn rate.",
    "summaryUk": "Риторика, NLP та лінгвістичний аналіз: Pre-Send Rhetorical, Negotiation & Accommodation Linter (MCDA 91.0, 91% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/negolint.git\"",
    "url": "https://github.com/skupriienko/negolint"
  },
  {
    "name": "donegate",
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
    "version": "v0.1.2",
    "license": "Apache-2.0",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 20,
    "stack": [
      "Python 3.11+",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Consolidated 7-idea OSS agent readiness scorer, Proof-of-Done completion gate, AST-to-README drift detector, skill marketplace linter, dependency manifest hygiene, and coupling/complexity KPI tracker.",
    "summaryUk": "Протокол та оркестрація агентів: Agent Readiness & Proof-of-Done Completion Gate (MCDA 91.0, 98% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/donegate.git\"",
    "url": "https://github.com/skupriienko/donegate"
  },
  {
    "name": "argborrow",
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
    "version": "v1.0.2",
    "license": "Apache-2.0",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 21,
    "stack": [
      "Python 3.11+",
      "Pure Safe Rust",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Applies Rust Borrow-Checker ownership, lifetime 'a, mutability, and dangling-reference semantics to formal argument/ADR/policy DAGs, plus deterministic DOI/citation verification and git-blame regulatory amendment diffing.",
    "summaryUk": "Епістемічна логіка та верифікація аргументів: Logos Minor: Rust Borrow-Checker for Arguments & Precedents (MCDA 90.4, 95% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/argborrow.git\"",
    "url": "https://github.com/skupriienko/argborrow"
  },
  {
    "name": "handoff-pack",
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
    "version": "v1.0.2",
    "license": "Apache-2.0",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 22,
    "stack": [
      "Python 3.11+",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Cryptographically signed HMAC-SHA256 handoff packets, L0-L4 hierarchical token-budget packer with greedy knapsack pruning, deterministic repo-context bundler with secret redaction, and inter-agent state continuity.",
    "summaryUk": "Протокол та оркестрація агентів: Agent Handoff & Context Cascade Suite (MCDA 90.2, 98% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/handoff-pack.git\"",
    "url": "https://github.com/skupriienko/handoff-pack"
  },
  {
    "name": "wavecache",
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
    "version": "v0.1.2",
    "license": "Apache-2.0",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 23,
    "stack": [
      "Python 3.11+",
      "Pure Safe Rust",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Pure Safe Rust + Python Boltzmann free-energy KV/context eviction policy, proactive CLI-output TTL memoizer with hazard decay, Haar discrete wavelet telemetry compressor, and SNR task/prompt filter.",
    "summaryUk": "Інструмент аналізу коду та CI-гейт: Thermodynamic Boltzmann, Wavelet & Chronos Cache (MCDA 89.8, 98% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/wavecache.git\"",
    "url": "https://github.com/skupriienko/wavecache"
  },
  {
    "name": "shoshin-gate",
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
    "version": "v1.0.2",
    "license": "Apache-2.0",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 24,
    "stack": [
      "Python 3.11+",
      "Pure Safe Rust",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Anonymizes and normalizes an author's own PR diff to defeat self-review blindness, scores Aristotelian Matter-vs-Form type/data bloat, identifies Python AST hot loops ready for Pure Safe Rust worker extraction, and enforces commit-rationale gates.",
    "summaryUk": "Гейт безпеки AppSec і ланцюга постачання: Solomon's PR Anonymizer, Hyle AST Linter & Rustport Advisor (MCDA 89.6, 96% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/shoshin-gate.git\"",
    "url": "https://github.com/skupriienko/shoshin-gate"
  },
  {
    "name": "tradeoff-crucible",
    "track": "oss-diamonds",
    "cluster": "strategy-synthesis",
    "lenses": [
      "all",
      "strategy-synthesis"
    ],
    "hasRust": false,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 89.5,
    "detSharePct": 98,
    "wave": 4,
    "version": "v1.0.2",
    "license": "Apache-2.0",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 25,
    "stack": [
      "Python 3.11+",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "39x39 Engineering Contradiction Matrix, 40 Inventive Principles & Physical Contradiction separation solver + Ideal Final Result compiler, Metis protocol driver, MVE vertical-slice reducer, and principle linker.",
    "summaryUk": "Стратегічний аналіз, синтез та антикрихкість: 39x39 Contradiction Matrix, Metis & IFR Crucible (MCDA 89.5, 98% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/tradeoff-crucible.git\"",
    "url": "https://github.com/skupriienko/tradeoff-crucible"
  },
  {
    "name": "python-atlas",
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
    "updatedAt": "2026-12-08T09:02:47Z",
    "featuredRank": 32,
    "stack": [
      "Python",
      "Roadmaps",
      "Library"
    ],
    "summary": "Structured Python engineering learning library covering books, courses, roadmaps, and tooling across fundamentals to production software development.",
    "summaryUk": "Структурована бібліотека ресурсів для вивчення Python: книги, курси, дорожні карти та інструменти від основ до продакшн-розробки.",
    "installCmd": "git clone https://github.com/skupriienko/python-atlas.git",
    "url": "https://github.com/skupriienko/python-atlas"
  },
  {
    "name": "conda-handbook",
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
    "updatedAt": "2026-12-08T09:02:53Z",
    "featuredRank": 34,
    "stack": [
      "Conda",
      "conda-build",
      "Packaging"
    ],
    "summary": "Practical field guide for managing Conda environments, dependency resolution, configuration (.condarc), and reproducible package builds.",
    "summaryUk": "Практичний довідник із керування середовищами Conda, розв'язання залежностей, налаштування .condarc і відтворюваного збирання пакетів.",
    "installCmd": "git clone https://github.com/skupriienko/conda-handbook.git",
    "url": "https://github.com/skupriienko/conda-handbook"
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
    "version": "v1.1.2",
    "license": "MIT",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 35,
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
    "version": "v1.1.2",
    "license": "MIT",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 36,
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
    "version": "v1.1.2",
    "license": "MIT",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 37,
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
    "version": "v1.1.2",
    "license": "MIT",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 38,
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
    "version": "v1.2.2",
    "license": "Apache-2.0",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 39,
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
    "version": "v1.0.2",
    "license": "Apache-2.0",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 40,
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
    "name": "statefuzz",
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
    "version": "v1.1.2",
    "license": "MIT",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 41,
    "stack": [
      "Python",
      "FSM",
      "Invariant Fuzzing"
    ],
    "summary": "Deterministic 7-law invariant fuzzer and planning state machine engine verifying AI agent workflows before execution.",
    "summaryUk": "Детермінований фазер 7 інваріантів та рушій скінченних автоматів для верифікації планів ШІ-агентів до виконання.",
    "installCmd": "pip install \"git+https://github.com/skupriienko/statefuzz.git\"",
    "url": "https://github.com/skupriienko/statefuzz"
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
    "version": "v1.1.2",
    "license": "MIT",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 42,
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
    "version": "v1.1.2",
    "license": "MIT",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 43,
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
    "name": "agent-sdlc",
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
    "version": "v1.1.2",
    "license": "MIT",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 44,
    "stack": [
      "Python",
      "SDLC",
      "Spec-Driven"
    ],
    "summary": "6-phase artifact loop engine (intent → spec → plan → tasks → tests → gated release) for spec-driven AI engineering.",
    "summaryUk": "6-фазний рушій циклу артефактів (intent → spec → plan → tasks → tests → gated release) для специфікаційної розробки.",
    "installCmd": "pip install \"git+https://github.com/skupriienko/agent-sdlc.git\"",
    "url": "https://github.com/skupriienko/agent-sdlc"
  },
  {
    "name": "metaharness",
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
    "version": "v1.1.2",
    "license": "MIT",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 45,
    "stack": [
      "Python",
      "Meta-Testing",
      "Token Budget"
    ],
    "summary": "Level-2 recursive meta-harness auditing agent skills, token budgets (<20k tokens), invariants, and hook ceilings.",
    "summaryUk": "Рекурсивний мета-гарнес рівня L2 для аудиту навичок агентів, бюджетів токенів та інваріантів.",
    "installCmd": "pip install \"git+https://github.com/skupriienko/metaharness.git\"",
    "url": "https://github.com/skupriienko/metaharness"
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
    "version": "v1.1.2",
    "license": "MIT",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 46,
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
    "version": "v1.0.2",
    "license": "Apache-2.0",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 47,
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
    "name": "colab-postgres",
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
    "updatedAt": "2026-12-08T09:01:08Z",
    "featuredRank": 48,
    "stack": [
      "Python",
      "PostgreSQL",
      "Pandas"
    ],
    "summary": "Practical Python, Pandas, SQLAlchemy, and PostgreSQL notebook utilities for rapid data analysis workflows.",
    "summaryUk": "Практичні утиліти на Python, Pandas, SQLAlchemy та PostgreSQL для швидкої аналітики даних.",
    "installCmd": "git clone https://github.com/skupriienko/colab-postgres.git",
    "url": "https://github.com/skupriienko/colab-postgres"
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
    "updatedAt": "2026-12-08T08:58:56Z",
    "featuredRank": 49,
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
    "name": "lats-bft",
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
    "version": "v1.0.2",
    "license": "Apache-2.0",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 51,
    "stack": [
      "Python 3.11+",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "UCT Monte-Carlo Language Agent Tree Search, dialectical self-debate engine, decentralized 3f+1 BFT consensus, stigmergic pheromone quorum, and PageRank epistemic reputation weighting.",
    "summaryUk": "Протокол та оркестрація агентів: LATS UCT Tree Search & BFT Multi-Agent Consensus Engine (MCDA 89.4, 98% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/lats-bft.git\"",
    "url": "https://github.com/skupriienko/lats-bft"
  },
  {
    "name": "rustport",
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
    "version": "v1.0.2",
    "license": "Apache-2.0 / Commercial",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 52,
    "stack": [
      "Python 3.11+",
      "Pure Safe Rust",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Detects Python AST hot loops and CPU-bound bottlenecks suitable for Pure Safe Rust worker extraction and generates zero-copy FFI boundary scaffolds.",
    "summaryUk": "Інструмент аналізу коду та CI-гейт: Rustport AST Hot-Loop & FFI Boundary Architect (MCDA 89.2, 97% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/rustport.git\"",
    "url": "https://github.com/skupriienko/rustport"
  },
  {
    "name": "stratigraph",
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
    "version": "v0.1.2",
    "license": "Apache-2.0 / Commercial",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 53,
    "stack": [
      "Python 3.11+",
      "Pure Safe Rust",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Pure Safe Rust + Python geological git-history sedimentary layer & fossil-API analyzer, cyclic churn S-N material-fatigue defect predictor, co-change shear-stress detector, and coupling topography.",
    "summaryUk": "Інструмент аналізу коду та CI-гейт: Code Stratigraph & Tectonic Fault-Line Analyzer (MCDA 89.1, 98% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/stratigraph.git\"",
    "url": "https://github.com/skupriienko/stratigraph"
  },
  {
    "name": "evopip",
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
    "version": "v1.0.2",
    "license": "Apache-2.0 / Commercial",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 54,
    "stack": [
      "Python 3.11+",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Python dependency abandonment & maintainer bus-factor blast-radius scorer, Pareto-minimal safe SemVer upgrade sequence solver, and Kantian license reciprocity/copyleft taint prover.",
    "summaryUk": "Гейт безпеки AppSec і ланцюга постачання: PyRisk, Evopip & Kantian Supply-Chain Audit (MCDA 89.0, 98% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/evopip.git\"",
    "url": "https://github.com/skupriienko/evopip"
  },
  {
    "name": "thymus-waf",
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
    "version": "v1.0.2",
    "license": "Apache-2.0 / Commercial",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 55,
    "stack": [
      "Python 3.11+",
      "Pure Safe Rust",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Artificial immune system negative-selection detector whitelisting Self API/MCP payload schemas and flagging anomalous non-self mutations.",
    "summaryUk": "Гейт безпеки AppSec і ланцюга постачання: Thymus Negative-Selection API & MCP Immune WAF (MCDA 88.9, 97% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/thymus-waf.git\"",
    "url": "https://github.com/skupriienko/thymus-waf"
  },
  {
    "name": "episentry",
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
    "version": "v0.1.2",
    "license": "Apache-2.0 / Commercial",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 56,
    "stack": [
      "Python 3.11+",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Primary-source credibility & citation Geiger counter, deterministic Black-Mirror abuse-case matrix compiler, dormant trigger/backdoor AST scanner, Kuhn paradigm-shift anomaly ledger, and minimax sensitivity scorer.",
    "summaryUk": "Гейт безпеки AppSec і ланцюга постачання: Epistemic Sentry, Red-Team Matrix & Anomaly Archivist (MCDA 88.9, 98% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/episentry.git\"",
    "url": "https://github.com/skupriienko/episentry"
  },
  {
    "name": "decidestack",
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
    "version": "v1.0.2",
    "license": "Apache-2.0",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 57,
    "stack": [
      "Python 3.11+",
      "Pure Safe Rust",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "gdb + git-commit for high-stakes decisions: records assumptions as stack frames, enforces Popperian 3-falsifier pre-mortem, runs Kahneman bias & Catuskoti 4-quadrant tetralemma checks, updates Bayesian Brier scores, and prints root-cause traces.",
    "summaryUk": "Епістемічна логіка та верифікація аргументів: Decision Stack Trace, Popper Falsifier & Bayesian Ledger (MCDA 88.8, 94% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/decidestack.git\"",
    "url": "https://github.com/skupriienko/decidestack"
  },
  {
    "name": "scriptforge",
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
    "version": "v1.0.2",
    "license": "Apache-2.0 / Commercial",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 58,
    "stack": [
      "Python 3.11+",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Deterministic Python/Rust dev-environment and reproducible manifest security auditor, micro-CLI scaffold/quality gate, and README+AST deterministic launch pack compiler.",
    "summaryUk": "Інструмент аналізу коду та CI-гейт: PyPod Guardian, ScriptForge & Launch Autopilot (MCDA 88.7, 98% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/scriptforge.git\"",
    "url": "https://github.com/skupriienko/scriptforge"
  },
  {
    "name": "lexblame",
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
    "version": "v1.0.2",
    "license": "Apache-2.0 / Commercial",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 59,
    "stack": [
      "Python 3.11+",
      "Pure Safe Rust",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Deterministic DOI/URL/statute citation verifier paired with git-blame semantic diffing for regulatory, legal, and compliance amendments.",
    "summaryUk": "Гейт безпеки AppSec і ланцюга постачання: Lex-Blame Regulatory Diff & Citation Verifier (MCDA 88.6, 96% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/lexblame.git\"",
    "url": "https://github.com/skupriienko/lexblame"
  },
  {
    "name": "memento-ci",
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
    "version": "v0.1.2",
    "license": "Apache-2.0 / Commercial",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 60,
    "stack": [
      "Python 3.11+",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Crash flight-recorder causal log slicer & minimal repro reducer, fenced README code/CLI contract verifier, stoic pre-mortem CI failure-mode injector, and adversarial boundary input synthesizer.",
    "summaryUk": "Інструмент аналізу коду та CI-гейт: Pytest Blackbox Flight-Recorder & Memento-Mori CI (MCDA 88.5, 98% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/memento-ci.git\"",
    "url": "https://github.com/skupriienko/memento-ci"
  },
  {
    "name": "cohortpulse",
    "track": "open-core",
    "cluster": "strategy-synthesis",
    "lenses": [
      "all",
      "strategy-synthesis"
    ],
    "hasRust": false,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 88.4,
    "detSharePct": 98,
    "wave": 2,
    "version": "v0.1.2",
    "license": "Apache-2.0 / Commercial",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 61,
    "stack": [
      "Python 3.11+",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Zero-dep deterministic RFM, survival/churn & LTV cohort modeling on CSV/JSON, multi-hop stakeholder persuasion path planner, and audience objection & framing simulator.",
    "summaryUk": "Стратегічний аналіз, синтез та антикрихкість: Predictive RFM/Churn/LTV Cohort & Influence Autopilot (MCDA 88.4, 98% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/cohortpulse.git\"",
    "url": "https://github.com/skupriienko/cohortpulse"
  },
  {
    "name": "myelingc",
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
    "version": "v1.0.2",
    "license": "MIT",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 62,
    "stack": [
      "Python 3.11+",
      "Pure Safe Rust",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Sub-50ms Pure Safe Rust Markdown/OKF vault engine implementing mark-and-sweep GC from active root goals, Ebbinghaus decay linting, Hebbian edge myelination, Echo-Chamber active-recall gating, and distant-concept Agudeza bisociation collisions.",
    "summaryUk": "Когнітивне навантаження, фокус і PKM: PKM Decay Linter, Myelin Graph & Mark-and-Sweep Knowledge GC (MCDA 88.2, 95% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/myelingc.git\"",
    "url": "https://github.com/skupriienko/myelingc"
  },
  {
    "name": "kredo-gate",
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
    "version": "v0.1.2",
    "license": "Apache-2.0",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 63,
    "stack": [
      "Python 3.11+",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Value-alignment rule linter, social-contract project invariant charter verifier, bicameral separation-of-powers veto gate, Gettier/Gawande anti-lucky-pass preflight prover, and Step-0 principle check.",
    "summaryUk": "Епістемічна логіка та верифікація аргументів: KREDO-LINTER Constitutional Governance & Veto Gate (MCDA 88.2, 98% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/kredo-gate.git\"",
    "url": "https://github.com/skupriienko/kredo-gate"
  },
  {
    "name": "strategos",
    "track": "open-core",
    "cluster": "strategy-synthesis",
    "lenses": [
      "all",
      "strategy-synthesis"
    ],
    "hasRust": false,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 88.0,
    "detSharePct": 98,
    "wave": 2,
    "version": "v0.1.2",
    "license": "Apache-2.0 / Commercial",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 64,
    "stack": [
      "Python 3.11+",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Sun Tzu force-concentration & bottleneck terrain allocator, 5-Dysfunctions team interaction & PR-review health scorer, Conway's-Law communication-to-architecture auditor, and asymmetric counter-positioning solver.",
    "summaryUk": "Стратегічний аналіз, синтез та антикрихкість: Strategos Force-Concentration, Lencioni & Lumen Suite (MCDA 88.0, 98% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/strategos.git\"",
    "url": "https://github.com/skupriienko/strategos"
  },
  {
    "name": "cicerograph",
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
    "version": "v1.0.2",
    "license": "Apache-2.0 / Commercial",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 65,
    "stack": [
      "Python 3.11+",
      "Pure Safe Rust",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Differential folded-stack flamegraph comparator turning CPU/latency regressions into ranked Ciceronian optimization narratives.",
    "summaryUk": "Інструмент аналізу коду та CI-гейт: Cicero Flamegraph Diff & Performance Narrator (MCDA 87.9, 96% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/cicerograph.git\"",
    "url": "https://github.com/skupriienko/cicerograph"
  },
  {
    "name": "apoptosis",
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
    "version": "v1.0.2",
    "license": "Apache-2.0 / Commercial",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 66,
    "stack": [
      "Python 3.11+",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Cross-module dead AST symbol, zombie CLI flag & unreferenced env-var hunter, Shannon structural architecture drift delta, dormant repo archival tombstoner, and programmed TTL deprecation marker gate.",
    "summaryUk": "Інструмент аналізу коду та CI-гейт: CodeOrphan Dead-AST, Entropy & Apoptosis Gate (MCDA 87.9, 98% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/apoptosis.git\"",
    "url": "https://github.com/skupriienko/apoptosis"
  },
  {
    "name": "api-archeology",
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
    "version": "v1.0.2",
    "license": "Apache-2.0 / Commercial",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 67,
    "stack": [
      "Python 3.11+",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Battle-scarred legacy endpoint stability scorer, deprecation sunset header validator & breaking-schema diff guard, Manifesto-Driven Development spec->plan->test->code bijective gate, and cross-language schema parity lock.",
    "summaryUk": "Інструмент аналізу коду та CI-гейт: Veteran-API Stability, MDD Bijection & Polyglot Lock (MCDA 87.8, 98% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/api-archeology.git\"",
    "url": "https://github.com/skupriienko/api-archeology"
  },
  {
    "name": "cogtop",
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
    "version": "v1.0.2",
    "license": "MIT",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 68,
    "stack": [
      "Python 3.11+",
      "Pure Safe Rust",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Single-binary Rust TUI/CLI + Python MCP uniting cognitive-load profiling, Stoic dichotomy-of-control intake filtering (Aurelius Filter), FOCUS-3 working-memory cap, emotional stressor circuit breaker, chronotype allocation, and 2-min Zeigarnik start.",
    "summaryUk": "Когнітивне навантаження, фокус і PKM: cogtop: Cognitive Load Profiler, Stoic Gate & Circuit Breaker (MCDA 87.6, 98% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/cogtop.git\"",
    "url": "https://github.com/skupriienko/cogtop"
  },
  {
    "name": "kintsugi-chaos",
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
    "version": "v1.0.2",
    "license": "Apache-2.0",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 69,
    "stack": [
      "Python 3.11+",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Incident post-mortem Golden Seam verifier proving every historical failure maps to an active invariant test, naive-agent workflow chaos tester, and Via-Negativa destructive shell & idempotency linter.",
    "summaryUk": "Інструмент аналізу коду та CI-гейт: Kintsugi Golden-Seam, Neznaiko Chaos & Bash Negativa (MCDA 87.6, 98% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/kintsugi-chaos.git\"",
    "url": "https://github.com/skupriienko/kintsugi-chaos"
  },
  {
    "name": "meetpulse",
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
    "version": "v1.0.2",
    "license": "Apache-2.0 / Commercial",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 70,
    "stack": [
      "Python 3.11+",
      "Pure Safe Rust",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Computes calendar meeting-entropy burn rate, blind pre-meeting stance dispersion, and async-first agenda readiness gates.",
    "summaryUk": "Когнітивне навантаження, фокус і PKM: Meeting Entropy Burn-Rate & Blind Pre-Meeting Pulse (MCDA 87.4, 94% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/meetpulse.git\"",
    "url": "https://github.com/skupriienko/meetpulse"
  },
  {
    "name": "dialectica",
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
    "version": "v1.0.2",
    "license": "Apache-2.0",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 71,
    "stack": [
      "Python 3.11+",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Hegelian Thesis-Antithesis-Synthesis & CBT cognitive distortion deconstructor, System-1 anchoring/framing/sunk-cost text scanner, 3rd-person Illeism self-distancing advisor, and falsifiability criterion compiler.",
    "summaryUk": "Епістемічна логіка та верифікація аргументів: Dialectica, Kahneman Filter & Solomon Mirror (MCDA 87.4, 98% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/dialectica.git\"",
    "url": "https://github.com/skupriienko/dialectica"
  },
  {
    "name": "desirepath",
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
    "version": "v0.1.2",
    "license": "Apache-2.0",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 72,
    "stack": [
      "Python 3.11+",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Slime-mold pheromone-decay multi-path resilient graph router & knowledge link strengthener, CLI/tool-call Desire Paths sequence miner recommending macro shortcuts, and Gestalt missing-component detector.",
    "summaryUk": "Протокол та оркестрація агентів: Mycelium Pheromone Router, Desire-Path & Gestalt Graph (MCDA 87.3, 98% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/desirepath.git\"",
    "url": "https://github.com/skupriienko/desirepath"
  },
  {
    "name": "barbell-ev",
    "track": "open-core",
    "cluster": "strategy-synthesis",
    "lenses": [
      "all",
      "strategy-synthesis"
    ],
    "hasRust": false,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 87.2,
    "detSharePct": 98,
    "wave": 2,
    "version": "v0.1.2",
    "license": "Apache-2.0 / Commercial",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 73,
    "stack": [
      "Python 3.11+",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Taleb 90/10 barbell capital/time allocator & hormetic stress test, real life-hour opportunity-cost & Pascal expected-value wager gate, loss-aversion milestone escrow verifier, and scarcity constraint solver.",
    "summaryUk": "Стратегічний аналіз, синтез та антикрихкість: Antifragile Barbell, Pascal Clock & Scarcity Solver (MCDA 87.2, 98% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/barbell-ev.git\"",
    "url": "https://github.com/skupriienko/barbell-ev"
  },
  {
    "name": "fattail-sim",
    "track": "open-core",
    "cluster": "strategy-synthesis",
    "lenses": [
      "all",
      "strategy-synthesis"
    ],
    "hasRust": true,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 87.1,
    "detSharePct": 97,
    "wave": 6,
    "version": "v1.0.2",
    "license": "Apache-2.0 / Commercial",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 74,
    "stack": [
      "Python 3.11+",
      "Pure Safe Rust",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Deterministic Pareto/Cauchy fat-tail stress-test engine and cascading-failure simulator for SRE budgets and portfolio resilience.",
    "summaryUk": "Стратегічний аналіз, синтез та антикрихкість: Fat-Tail Antifragile Crisis & Black-Swan Simulator (MCDA 87.1, 97% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/fattail-sim.git\"",
    "url": "https://github.com/skupriienko/fattail-sim"
  },
  {
    "name": "focusblade",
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
    "version": "v1.0.2",
    "license": "MIT",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 75,
    "stack": [
      "Python 3.11+",
      "Pure Safe Rust",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Pure Safe Rust + Python strict 7+/-2 / FOCUS-3 working-memory WIP gate, hard deadline scope-amputation solver, Pareto frontier top-2 reducer, goal-to-spectra optical prism, and Peak-End retrospective scorer.",
    "summaryUk": "Когнітивне навантаження, фокус і PKM: Miller WIP Limiter, Guillotine & Attention Optics Suite (MCDA 87.1, 98% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/focusblade.git\"",
    "url": "https://github.com/skupriienko/focusblade"
  },
  {
    "name": "stylometry",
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
    "version": "v0.1.2",
    "license": "Apache-2.0",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 76,
    "stack": [
      "Python 3.11+",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Authorial stylometric fingerprint (sentence-length variance, function-word n-grams, lexical richness & AI-slop divergence verifier), 2nd/3rd-order consequence foresight tree builder, and corporate-jargon purifier.",
    "summaryUk": "Риторика, NLP та лінгвістичний аналіз: Prometheus Foresight & Digital Doppelganger Stylometry (MCDA 87.0, 98% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/stylometry.git\"",
    "url": "https://github.com/skupriienko/stylometry"
  },
  {
    "name": "praemissa",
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
    "version": "v1.0.2",
    "license": "Apache-2.0 / Commercial",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 77,
    "stack": [
      "Python 3.11+",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Assumption-backed project task DAG with automatic invalidation cascade, Kuleshov rhetorical montage transition analyzer, cross-paragraph contradiction detector, and enthymeme hidden-premise extractor.",
    "summaryUk": "Епістемічна логіка та верифікація аргументів: Praemissa Assumption DAG, Kuleshov Montage & Logos Linter (MCDA 86.9, 98% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/praemissa.git\"",
    "url": "https://github.com/skupriienko/praemissa"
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
    "version": "v1.0.2",
    "license": "MIT",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 78,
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
    "name": "commit-rhetor",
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
    "version": "v0.1.2",
    "license": "Apache-2.0",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 79,
    "stack": [
      "Python 3.11+",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Matter-vs-form ceremonial boilerplate-to-essence AST ratio linter, causal architectural narrative changelog synthesizer, commit/ADR rationale triad linter, and fail-fast CI stage cost ordering solver.",
    "summaryUk": "Інструмент аналізу коду та CI-гейт: Hyle AST Boilerplate, Historia Changelog & Commit Rhetor (MCDA 86.8, 98% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/commit-rhetor.git\"",
    "url": "https://github.com/skupriienko/commit-rhetor"
  },
  {
    "name": "ultradian",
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
    "version": "v0.1.2",
    "license": "MIT",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 80,
    "stack": [
      "Python 3.11+",
      "Pure Safe Rust",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Pure Safe Rust + Python chronotype peak/trough task-type matcher, cognitive ATP budget & 90/20 ultradian block packer, progressive stress-recovery calibrator, burnout homeostasis controller, and circadian defect-risk scorer.",
    "summaryUk": "Когнітивне навантаження, фокус і PKM: Chronos Ultradian, Metabolic ATP & Hormesis Scheduler (MCDA 86.7, 98% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/ultradian.git\"",
    "url": "https://github.com/skupriienko/ultradian"
  },
  {
    "name": "stoic-gate",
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
    "version": "v1.0.2",
    "license": "MIT",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 81,
    "stack": [
      "Python 3.11+",
      "Pure Safe Rust",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Deterministic Stoic dichotomy-of-control intake classifier separating controllable actions from external noise with emotional stressor circuit breakers.",
    "summaryUk": "Когнітивне навантаження, фокус і PKM: Aurelius Dichotomy-of-Control & Stressor Circuit Breaker (MCDA 86.6, 97% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/stoic-gate.git\"",
    "url": "https://github.com/skupriienko/stoic-gate"
  },
  {
    "name": "intentcodec",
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
    "version": "v0.1.2",
    "license": "Apache-2.0",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 82,
    "stack": [
      "Python 3.11+",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Compact Fillmore case-grammar semantic-frame codec compressing natural-language agent directives into unambiguous typed slots, plus de re vs de dicto entity/URI binding verifier preventing hallucinated ID substitution.",
    "summaryUk": "Епістемічна логіка та верифікація аргументів: Neural Intent Case-Grammar & De-Re Binding Codec (MCDA 86.6, 98% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/intentcodec.git\"",
    "url": "https://github.com/skupriienko/intentcodec"
  },
  {
    "name": "zettellink",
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
    "version": "v0.1.2",
    "license": "Apache-2.0",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 83,
    "stack": [
      "Python 3.11+",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Steelman counter-hypothesis & disconfirming query builder, 2nd-order observation blind-spot & isolated-note detector across Zettelkasten/OKF vaults, prior-free anomaly scanner, and coupling drift monitor.",
    "summaryUk": "Епістемічна логіка та верифікація аргументів: Echo Chamber Inverse, Luhmann Mirror & Shoshin Scanner (MCDA 86.5, 98% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/zettellink.git\"",
    "url": "https://github.com/skupriienko/zettellink"
  },
  {
    "name": "stigmergy-guard",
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
    "version": "v1.0.2",
    "license": "Apache-2.0 / Commercial",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 84,
    "stack": [
      "Python 3.11+",
      "Pure Safe Rust",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "SRE & multi-agent runtime guard detecting silent deadlocks via stigmergic trace decay, negative-selection immune whitelisting of Self API/MCP payloads, programmed TTL apoptosis for stale flags/tokens, Via-Negativa shell traps, and flamegraph diffs.",
    "summaryUk": "Протокол та оркестрація агентів: Stigmergy Deadlock Watchdog, Flamegraph Narrator & API Guard (MCDA 86.4, 96% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/stigmergy-guard.git\"",
    "url": "https://github.com/skupriienko/stigmergy-guard"
  },
  {
    "name": "hypobisect",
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
    "version": "v0.1.2",
    "license": "Apache-2.0",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 85,
    "stack": [
      "Python 3.11+",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Parallel hypothesis state-superposition evaluator, logarithmic invariant divergence bisector, and hidden cyclomatic/dataflow contour complexity radar.",
    "summaryUk": "Інструмент аналізу коду та CI-гейт: Quantum Hypothesis State-Bisector & Contour Radar (MCDA 86.4, 98% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/hypobisect.git\"",
    "url": "https://github.com/skupriienko/hypobisect"
  },
  {
    "name": "agudeza",
    "track": "oss-diamonds",
    "cluster": "strategy-synthesis",
    "lenses": [
      "all",
      "strategy-synthesis"
    ],
    "hasRust": true,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 86.2,
    "detSharePct": 95,
    "wave": 6,
    "version": "v1.0.2",
    "license": "Apache-2.0",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 86,
    "stack": [
      "Python 3.11+",
      "Pure Safe Rust",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Koestler bisociation and Baltasar Gracian Agudeza engine colliding orthogonal domains across knowledge graphs to surface non-obvious syntheses.",
    "summaryUk": "Стратегічний аналіз, синтез та антикрихкість: Agudeza Distant-Concept Bisociation & Collision Engine (MCDA 86.2, 95% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/agudeza.git\"",
    "url": "https://github.com/skupriienko/agudeza"
  },
  {
    "name": "tacitmarket",
    "track": "open-core",
    "cluster": "strategy-synthesis",
    "lenses": [
      "all",
      "strategy-synthesis"
    ],
    "hasRust": false,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 86.2,
    "detSharePct": 98,
    "wave": 4,
    "version": "v0.1.2",
    "license": "Apache-2.0 / Commercial",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 87,
    "stack": [
      "Python 3.11+",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Veteran-to-operator tacit-competency & crisis-playbook matching engine paired with SKILL.md security/token-budget/frontmatter scorer, capability-vector indexer, and duplicate detector.",
    "summaryUk": "Стратегічний аналіз, синтез та антикрихкість: SpotCom Tacit-Skill Transfer & Marketplace Linter (MCDA 86.2, 98% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/tacitmarket.git\"",
    "url": "https://github.com/skupriienko/tacitmarket"
  },
  {
    "name": "mnemosyne",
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
    "version": "v0.1.2",
    "license": "Apache-2.0 / Commercial",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 88,
    "stack": [
      "Python 3.11+",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Personalized skill-DAG curriculum synthesizer, Protege-Effect Feynman explanation completeness evaluator, Cloze active-recall generator, ZPD difficulty PID controller, and chat/ADR FSRS retention scheduler.",
    "summaryUk": "Когнітивне навантаження, фокус і PKM: PALS Skill-DAG, Protege-Effect & Mnemosyne FSRS Pacer (MCDA 86.1, 98% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/mnemosyne.git\"",
    "url": "https://github.com/skupriienko/mnemosyne"
  },
  {
    "name": "oceanradar",
    "track": "open-core",
    "cluster": "strategy-synthesis",
    "lenses": [
      "all",
      "strategy-synthesis"
    ],
    "hasRust": true,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 86.0,
    "detSharePct": 95,
    "wave": 4,
    "version": "v1.0.2",
    "license": "Apache-2.0 / Commercial",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 89,
    "stack": [
      "Python 3.11+",
      "Pure Safe Rust",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Quantitative Blue-Ocean ERRC feature-overlap & Red-Ocean scanner, Shoshin anti-summarizer surfacing 1% negative outliers erased by LLM averages, Roche-limit org split calculator, blind pre-meeting dispersion pulse, and Rust fat-tail crisis simulator.",
    "summaryUk": "Стратегічний аналіз, синтез та антикрихкість: Blue Ocean ERRC Navigator, Shoshin Outlier & Crisis Simulator (MCDA 86.0, 95% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/oceanradar.git\"",
    "url": "https://github.com/skupriienko/oceanradar"
  },
  {
    "name": "zeigarnik",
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
    "version": "v0.1.2",
    "license": "MIT",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 90,
    "stack": [
      "Python 3.11+",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Zeigarnik open-loop 2-minute frictionless starter, Arrhenius activation-energy barrier decomposer, abandoned-idea & stashed-branch salvage scorer, cognitive breadcrumb snapshotter, and shutdown offload externalizer.",
    "summaryUk": "Когнітивне навантаження, фокус і PKM: Zeigarnik Inertia, Phoenix Salvage & Scent Trail Engine (MCDA 86.0, 98% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/zeigarnik.git\"",
    "url": "https://github.com/skupriienko/zeigarnik"
  },
  {
    "name": "entelechy",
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
    "version": "v1.0.2",
    "license": "MIT",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 91,
    "stack": [
      "Python 3.11+",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Personal Atlas of Principles compiler & values-aligned decision scorer, declared priorities vs calendar/git-log behavior drift auditor, Aristotelian virtue micro-choice ledger, and North-Star milestone graph.",
    "summaryUk": "Когнітивне навантаження, фокус і PKM: Entelechy Principles Atlas, Imago Drift & Arete Compass (MCDA 85.9, 98% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/entelechy.git\"",
    "url": "https://github.com/skupriienko/entelechy"
  },
  {
    "name": "tetralemma",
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
    "version": "v1.0.2",
    "license": "Apache-2.0",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 92,
    "stack": [
      "Python 3.11+",
      "Pure Safe Rust",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Catuskoti 4-quadrant tetralemma reframer and zero-based sunk-cost eviction gate for projects, features, and commitments.",
    "summaryUk": "Епістемічна логіка та верифікація аргументів: Tetralemma 4-Quadrant & Sunk-Cost Eviction Gate (MCDA 85.8, 96% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/tetralemma.git\"",
    "url": "https://github.com/skupriienko/tetralemma"
  },
  {
    "name": "gardenpath",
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
    "version": "v0.1.2",
    "license": "Apache-2.0",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 93,
    "stack": [
      "Python 3.11+",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "SQ3R structural pre-reading map & question extractor, Sapir-Whorf agency/precision lexical frame analyzer, Garden-Path syntactic ambiguity detector, and isomorphic mental-model analogy generator.",
    "summaryUk": "Риторика, NLP та лінгвістичний аналіз: SQ3R Map, Sapir-Whorf Lexicon & Garden-Path Syntax Linter (MCDA 85.8, 98% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/gardenpath.git\"",
    "url": "https://github.com/skupriienko/gardenpath"
  },
  {
    "name": "kairos-oracle",
    "track": "open-core",
    "cluster": "strategy-synthesis",
    "lenses": [
      "all",
      "strategy-synthesis"
    ],
    "hasRust": false,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 85.7,
    "detSharePct": 98,
    "wave": 4,
    "version": "v0.1.2",
    "license": "Apache-2.0 / Commercial",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 94,
    "stack": [
      "Python 3.11+",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Opportune-window & irreversibility timing simulator paired with structured 300-maxim Balthasar Gracian, Sun Tzu & Machiavelli situational decision matrix CLI/MCP.",
    "summaryUk": "Стратегічний аналіз, синтез та антикрихкість: Kairos Opportune-Window & Gracian Decision Matrix (MCDA 85.7, 98% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/kairos-oracle.git\"",
    "url": "https://github.com/skupriienko/kairos-oracle"
  },
  {
    "name": "shadowcards",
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
    "version": "v1.0.2",
    "license": "Apache-2.0 / Commercial",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 95,
    "stack": [
      "Python 3.11+",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Consolidated Synthesis Card Decks engine: adversarial Jungian shadow-assumption challenger, structured card-collision synthesis, controlled stochastic perturbation draw, and stakeholder role-inversion deck.",
    "summaryUk": "Епістемічна логіка та верифікація аргументів: Shadow Twin, Dialectical & Perspective Synthesis Card Decks (MCDA 85.6, 98% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/shadowcards.git\"",
    "url": "https://github.com/skupriienko/shadowcards"
  },
  {
    "name": "neuroflux",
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
    "version": "v1.0.2",
    "license": "MIT",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 96,
    "stack": [
      "Python 3.11+",
      "Pure Safe Rust",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Pure Safe Rust + Python Shannon/Boltzmann multi-domain disorder & neglect alerts, self-similar micro/meso/macro habit tree, deliberate-practice myelination curve detector, and Kaizen-Orbit review scheduler.",
    "summaryUk": "Когнітивне навантаження, фокус і PKM: Life Entropy Monitor, Fractal Habit & Neuroplasticity Suite (MCDA 85.5, 98% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/neuroflux.git\"",
    "url": "https://github.com/skupriienko/neuroflux"
  },
  {
    "name": "focuswall",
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
    "version": "v1.0.2",
    "license": "MIT",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 97,
    "stack": [
      "Python 3.11+",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Zen dopamine-loop breaker with declarative distraction-domain blocklist, hosts/DNS-zone policy generator & context-switch cooldown timer, plus deterministic bidirectional Markdown vault & frontmatter hash synchronizer.",
    "summaryUk": "Когнітивне навантаження, фокус і PKM: De-Habit Attention Firewall & PKM Vault Syncer (MCDA 85.4, 98% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/focuswall.git\"",
    "url": "https://github.com/skupriienko/focuswall"
  },
  {
    "name": "inner-council",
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
    "version": "v0.1.2",
    "license": "Apache-2.0 / Commercial",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 98,
    "stack": [
      "Python 3.11+",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Consolidated Synthesis Card Decks Part 2: multi-archetype internal boardroom debate simulator, trade-off cardinal vector resolver, hero/obstacle story-arc transformer, geodesic path finder, and combinatorial card spark.",
    "summaryUk": "Когнітивне навантаження, фокус і PKM: Inner Council, Values Compass & Narrative Alchemy Decks (MCDA 85.3, 98% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/inner-council.git\"",
    "url": "https://github.com/skupriienko/inner-council"
  },
  {
    "name": "aporia",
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
    "version": "v1.0.2",
    "license": "MIT",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 99,
    "stack": [
      "Python 3.11+",
      "Pure Safe Rust",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Models skill and competency prerequisites as a DAG, pinpointing Socratic aporia gaps and computing minimal learning paths.",
    "summaryUk": "Когнітивне навантаження, фокус і PKM: Aporia Competency DAG & Socratic Prerequisite Gate (MCDA 85.2, 96% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/aporia.git\"",
    "url": "https://github.com/skupriienko/aporia"
  },
  {
    "name": "clinproto-qa",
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
    "version": "v0.1.2",
    "license": "Apache-2.0",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 100,
    "stack": [
      "Python 3.11+",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Strictly non-diagnostic software-QA rule-table verifier for HL7 FHIR PlanDefinition/DetectedIssue contraindication matrices, dosage range boundary checks, and longitudinal recovery milestone FSM consistency.",
    "summaryUk": "Гейт безпеки AppSec і ланцюга постачання: Symbiotic Non-Diagnostic Protocol & Milestone QA Gate (MCDA 85.1, 98% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/clinproto-qa.git\"",
    "url": "https://github.com/skupriienko/clinproto-qa"
  },
  {
    "name": "eqmirror",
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
    "version": "v1.0.2",
    "license": "MIT",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 101,
    "stack": [
      "Python 3.11+",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "2-4 player conflict-deescalation & NVC card state machine, continuous valence-arousal wave fronts & barometric stress drop monitor, and Communication Accommodation Theory convergence meter.",
    "summaryUk": "Риторика, NLP та лінгвістичний аналіз: Mirror of Emotions NVC & Emotional Weather Station (MCDA 84.9, 98% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/eqmirror.git\"",
    "url": "https://github.com/skupriienko/eqmirror"
  },
  {
    "name": "bm25-sieve",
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
    "version": "v1.0.2",
    "license": "MIT",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 102,
    "stack": [
      "Python 3.11+",
      "Pure Safe Rust",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Zero-LLM Pure Safe Rust BM25 + Jaccard/MinHash information sieve filtering redundant feeds, notes, and duplicate research artifacts.",
    "summaryUk": "Риторика, NLP та лінгвістичний аналіз: Curator BM25 Information Sieve & Signal Deduplicator (MCDA 84.8, 98% детермінованості, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/bm25-sieve.git\"",
    "url": "https://github.com/skupriienko/bm25-sieve"
  },
  {
    "name": "openvex-gate",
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
    "version": "v1.0.2",
    "license": "Apache-2.0 (<200 Free)",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 103,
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
    "installCmd": "pip install \"git+https://github.com/skupriienko/openvex-gate.git\"",
    "url": "https://github.com/skupriienko/openvex-gate"
  },
  {
    "name": "pciscript-guard",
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
    "version": "v1.0.2",
    "license": "Apache-2.0 (<200 Free)",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 104,
    "stack": [
      "Python 3.11+",
      "Pure Safe Rust",
      "PCI DSS 4.0.1",
      "SRI / CSP",
      "MCP 2026-07-28"
    ],
    "summary": "Automated PCI DSS 4.0.1 6.4.3 & 11.6.1 payment-page script authorization, SRI/CSP header integrity & tamper-evident QSA inventory ledger sentinel.",
    "summaryUk": "Автоматизований вартовий PCI DSS 4.0.1 6.4.3 і 11.6.1 для авторизації скриптів оплати, перевірки SRI/CSP та незмінного реєстру QSA (MCDA 91.0, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/pciscript-guard.git\"",
    "url": "https://github.com/skupriienko/pciscript-guard"
  },
  {
    "name": "pact-pcf",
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
    "version": "v1.0.2",
    "license": "Apache-2.0 (<200 Free)",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 105,
    "stack": [
      "Python 3.11+",
      "Pure Safe Rust",
      "PACT v3.0.0",
      "Decimal PCF",
      "MCP 2026-07-28"
    ],
    "summary": "Deterministic WBCSD PACT v3.0.0 Product Carbon Footprint JSON Schema, Decimal biogenic/fossil mass-balance & OpenAPI OIDC/DataEvents pre-flight gate.",
    "summaryUk": "Детермінований pre-flight гейт WBCSD PACT v3.0.0 для ProductFootprint JSON, Decimal-балансу викидів та OpenAPI OIDC/DataEvents (MCDA 93.0, Pure Safe Rust + Stdio MCP).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/pact-pcf.git\"",
    "url": "https://github.com/skupriienko/pact-pcf"
  },
  {
    "name": "wh347-guard",
    "track": "open-core",
    "cluster": "code-ci-gates",
    "lenses": [
      "all",
      "appsec-finops",
      "code-ci-gates"
    ],
    "hasRust": false,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 92.0,
    "detSharePct": 100,
    "wave": 8,
    "version": "v0.1.2",
    "license": "Apache-2.0 (<200 Free)",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 106,
    "stack": [
      "Python 3.11+",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Stop US DOL WH-347 certified payroll rejections and Davis-Bacon back-wage penalties before submission: prevailing wage, fringe benefit credit, CWHSSA overtime, and apprentice ratio guard.",
    "summaryUk": "Зупиняє відхилення сертифікованої звітності US DOL WH-347 та штрафи Davis-Bacon: детермінована перевірка ставок, надурочних, учнівських квот і XML/PDF-атестації до подання.",
    "installCmd": "pip install \"git+https://github.com/skupriienko/wh347-guard.git\"",
    "url": "https://github.com/skupriienko/wh347-guard"
  },
  {
    "name": "vies-vault",
    "track": "open-core",
    "cluster": "appsec-supply",
    "lenses": [
      "all",
      "appsec-finops",
      "appsec-supply"
    ],
    "hasRust": false,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 92.0,
    "detSharePct": 100,
    "wave": 8,
    "version": "v0.1.2",
    "license": "Apache-2.0 (<200 Free)",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 107,
    "stack": [
      "Python 3.11+",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Stop VAT audit clawbacks on zero-rated EU B2B invoices: deterministic VIES receipt verification, fuzzy trader-address matching, and tamper-evident WORM audit vault.",
    "summaryUk": "Захищає від донарахувань ПДВ за нульовою ставкою ЄС B2B: детермінована фіксація квитанцій VIES, перевірка VAT-номерів та незмінний аудит-слід перед перевіркою.",
    "installCmd": "pip install \"git+https://github.com/skupriienko/vies-vault.git\"",
    "url": "https://github.com/skupriienko/vies-vault"
  },
  {
    "name": "verifactu-gate",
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
    "version": "v0.1.2",
    "license": "Apache-2.0 (<200 Free)",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 108,
    "stack": [
      "Python 3.11+",
      "Pure Safe Rust",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Prevent Spain AEAT Veri*factu rejections and broken invoice hash chains—deterministic Alta/Anulacion SHA-256 Huella, NIF/CIF/NIE, and QR XML gate.",
    "summaryUk": "Запобігає відхиленням іспанської AEAT Veri*factu та розривам хеш-ланцюгів інвойсів: детермінована валідація XML Alta/Anulacion, SHA-256 ланцюга та QR-пейлоаду.",
    "installCmd": "pip install \"git+https://github.com/skupriienko/verifactu-gate.git\"",
    "url": "https://github.com/skupriienko/verifactu-gate"
  },
  {
    "name": "ooxml-scrub",
    "track": "open-core",
    "cluster": "appsec-supply",
    "lenses": [
      "all",
      "appsec-supply",
      "appsec-finops",
      "python-rust"
    ],
    "hasRust": true,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 92.0,
    "detSharePct": 100,
    "wave": 8,
    "version": "v1.0.2",
    "license": "Apache-2.0 (<200 Free)",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 109,
    "stack": [
      "Python 3.11+",
      "Pure Safe Rust",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Stop hidden Excel sheets, tracked Word changes, speaker notes, and author metadata from leaking into Virtual Data Rooms—deterministic ECMA-376 / ISO-29500 OOXML sanitizer.",
    "summaryUk": "Блокує витік прихованих аркушів Excel, правок Word, нотаток доповідача та метаданих автора перед VDR-угодами: детермінована санітизація OOXML із криптографічним чеком.",
    "installCmd": "pip install \"git+https://github.com/skupriienko/ooxml-scrub.git\"",
    "url": "https://github.com/skupriienko/ooxml-scrub"
  },
  {
    "name": "mismo-gate",
    "track": "open-core",
    "cluster": "code-ci-gates",
    "lenses": [
      "all",
      "code-ci-gates",
      "appsec-finops"
    ],
    "hasRust": false,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 92.0,
    "detSharePct": 100,
    "wave": 8,
    "version": "v0.1.2",
    "license": "Apache-2.0 (<200 Free)",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 110,
    "stack": [
      "Python 3.11+",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Reject bad Fannie Mae / Freddie Mac UAD 3.6 & UCD MISMO v3.6 appraisal XML before GSE submission—deterministic C1-C6/Q1-Q6, comp adjustment, and cardinality gate.",
    "summaryUk": "Відсіює помилкові XML-звіти оцінки нерухомості Fannie Mae / Freddie Mac UAD 3.6 та UCD MISMO v3.6 до подання в GSE: строга перевірка бізнес-правил, геометрії та XSD.",
    "installCmd": "pip install \"git+https://github.com/skupriienko/mismo-gate.git\"",
    "url": "https://github.com/skupriienko/mismo-gate"
  },
  {
    "name": "eforms-gate",
    "track": "open-core",
    "cluster": "code-ci-gates",
    "lenses": [
      "all",
      "code-ci-gates",
      "appsec-finops"
    ],
    "hasRust": false,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 92.0,
    "detSharePct": 100,
    "wave": 8,
    "version": "v0.1.2",
    "license": "Apache-2.0 (<200 Free)",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 111,
    "stack": [
      "Python 3.11+",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Stop EU TED eForms UBL 2.3 notices from failing portal submission over missing BT-fields, bad CPV check digits, or invalid NUTS codes — zero-dependency Schematron gate.",
    "summaryUk": "Зупиняє відхилення закупівельних повідомлень EU TED eForms UBL 2.3 через відсутні BT-поля чи правила Schematron до публікації на порталі.",
    "installCmd": "pip install \"git+https://github.com/skupriienko/eforms-gate.git\"",
    "url": "https://github.com/skupriienko/eforms-gate"
  },
  {
    "name": "subproc-sync",
    "track": "open-core",
    "cluster": "appsec-supply",
    "lenses": [
      "all",
      "appsec-supply",
      "appsec-finops"
    ],
    "hasRust": false,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 92.0,
    "detSharePct": 100,
    "wave": 8,
    "version": "v0.1.2",
    "license": "Apache-2.0 (<200 Free)",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 112,
    "stack": [
      "Python 3.11+",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Catch undeclared shadow subprocessors in Terraform/OpenTofu plans before deploy — GDPR Art. 28 DPA notice-window timer and Trust-Center diff sync.",
    "summaryUk": "Виявляє незадекларованих тіньових субпроцесорів у планах Terraform/OpenTofu до деплою — автоматична звірка реєстру GDPR ст. 28 із IaC-графом.",
    "installCmd": "pip install \"git+https://github.com/skupriienko/subproc-sync.git\"",
    "url": "https://github.com/skupriienko/subproc-sync"
  },
  {
    "name": "peppol-guard",
    "track": "open-core",
    "cluster": "code-ci-gates",
    "lenses": [
      "all",
      "code-ci-gates",
      "appsec-finops",
      "python-rust"
    ],
    "hasRust": true,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 92.0,
    "detSharePct": 100,
    "wave": 8,
    "version": "v0.1.2",
    "license": "Apache-2.0 (<200 Free)",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 113,
    "stack": [
      "Python 3.11+",
      "Pure Safe Rust",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Stop failing Peppol, EN 16931, and LHDN MyInvois gateways on silent XML/VAT/IBAN errors: deterministic UBL 2.1 & CII compliance guard with Safe Rust parity core and MCP server",
    "summaryUk": "Усуває тихі відмови шлюзів Peppol BIS 3.0, EN 16931 та LHDN MyInvois через помилки XML/VAT/IBAN: детермінована перевірка сум, кодів податків і Schematron.",
    "installCmd": "pip install \"git+https://github.com/skupriienko/peppol-guard.git\"",
    "url": "https://github.com/skupriienko/peppol-guard"
  },
  {
    "name": "ksef-gate",
    "track": "open-core",
    "cluster": "code-ci-gates",
    "lenses": [
      "all",
      "code-ci-gates",
      "appsec-finops"
    ],
    "hasRust": false,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 92.0,
    "detSharePct": 100,
    "wave": 8,
    "version": "v1.0.2",
    "license": "Apache-2.0 (<200 Free)",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 114,
    "stack": [
      "Python 3.11+",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Stop Polish KSeF 2.0 FA(3) e-invoice rejections before submission — zero-dependency XML schema, NIP mod-11, P_13..P_15 VAT arithmetic, and Offline24 QR gate",
    "summaryUk": "Зупиняє відхилення польських е-інвойсів KSeF 2.0 FA(3) до відправки: валідація XML-схеми без зовнішніх залежностей, NIP/PESEL та податкових підсумків.",
    "installCmd": "pip install \"git+https://github.com/skupriienko/ksef-gate.git\"",
    "url": "https://github.com/skupriienko/ksef-gate"
  },
  {
    "name": "cbpr-gate",
    "track": "open-core",
    "cluster": "code-ci-gates",
    "lenses": [
      "all",
      "code-ci-gates",
      "appsec-finops"
    ],
    "hasRust": false,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 92.0,
    "detSharePct": 100,
    "wave": 8,
    "version": "v1.0.2",
    "license": "Apache-2.0 (<200 Free)",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 115,
    "stack": [
      "Python 3.11+",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Stop cross-border wire repairs and SEPA Verification-of-Payee failures before settlement. Validates CBPR+ pacs.008/pain.001 structured addresses, UETR UUIDv4, IBAN mod-97, and EPC VoP matching.",
    "summaryUk": "Зупиняє затримки міжнародних переказів ISO 20022 CBPR+ та збої SEPA Verification-of-Payee до розрахунків: перевірка pacs.008/009, LEI, BIC та структурованих адрес.",
    "installCmd": "pip install \"git+https://github.com/skupriienko/cbpr-gate.git\"",
    "url": "https://github.com/skupriienko/cbpr-gate"
  },
  {
    "name": "iris-1099da",
    "track": "open-core",
    "cluster": "appsec-supply",
    "lenses": [
      "all",
      "appsec-finops",
      "code-ci-gates"
    ],
    "hasRust": false,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 92.0,
    "detSharePct": 100,
    "wave": 8,
    "version": "v0.1.2",
    "license": "Apache-2.0 (<200 Free)",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 116,
    "stack": [
      "Python 3.11+",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Eliminate IRS IRIS Form 1099-DA schema rejections and TIN penalties before tax filing. Validates Pub 5719 XML, TIN/CUSIP/DTI check digits, and cost-basis/gross-proceeds reconciliation.",
    "summaryUk": "Усуває відхилення схем IRS IRIS Form 1099-DA та штрафи за TIN-розбіжності до податкової звітності: валідація цифрових активів, бази вартості та формату подання.",
    "installCmd": "pip install \"git+https://github.com/skupriienko/iris-1099da.git\"",
    "url": "https://github.com/skupriienko/iris-1099da"
  },
  {
    "name": "openbim-gate",
    "track": "open-core",
    "cluster": "code-ci-gates",
    "lenses": [
      "all",
      "code-ci-gates",
      "appsec-finops"
    ],
    "hasRust": false,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 92.0,
    "detSharePct": 100,
    "wave": 8,
    "version": "v1.0.2",
    "license": "Apache-2.0 (<200 Free)",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 117,
    "stack": [
      "Python 3.11+",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Stop BIM handover rejections before site coordination. Verifies IFC 4.3 STEP/XML models against buildingSMART IDS 1.0 Entity, PropertySet, Classification, and Material facets offline.",
    "summaryUk": "Зупиняє відмови при здачі BIM-моделей до координації на майданчику: перевіряє моделі IFC 4.3 STEP/XML на відповідність специфікаціям buildingSMART IDS.",
    "installCmd": "pip install \"git+https://github.com/skupriienko/openbim-gate.git\"",
    "url": "https://github.com/skupriienko/openbim-gate"
  },
  {
    "name": "ics2-gate",
    "track": "open-core",
    "cluster": "code-ci-gates",
    "lenses": [
      "all",
      "code-ci-gates",
      "appsec-finops"
    ],
    "hasRust": false,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 92.0,
    "detSharePct": 100,
    "wave": 8,
    "version": "v1.0.2",
    "license": "Apache-2.0 (<200 Free)",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 118,
    "stack": [
      "Python 3.11+",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Prevent EU ICS2 Release 3 customs holds before cargo loads. Validates ENS XML, EU EORI identifiers, 6-digit WCO HS codes, consignee completeness, and prohibited stop-word descriptions.",
    "summaryUk": "Запобігає митним затримкам EU ICS2 Release 3 до завантаження вантажу: валідація ENS XML, ідентифікаторів EORI, HS-кодів та повноти вантажних описів.",
    "installCmd": "pip install \"git+https://github.com/skupriienko/ics2-gate.git\"",
    "url": "https://github.com/skupriienko/ics2-gate"
  },
  {
    "name": "iata-dgd",
    "track": "open-core",
    "cluster": "code-ci-gates",
    "lenses": [
      "all",
      "code-ci-gates",
      "appsec-finops"
    ],
    "hasRust": false,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 92.0,
    "detSharePct": 100,
    "wave": 8,
    "version": "v0.1.2",
    "license": "Apache-2.0 (<200 Free)",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 119,
    "stack": [
      "Python 3.11+",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Stop air-cargo holds and IATA DGR fines before tendering freight. Validates IATA e-DGD XML, UN 3480/3481/3090 lithium battery <=30% SoC limits, PI 965-970 rules, and Q-value overpacks.",
    "summaryUk": "Зупиняє затримки авіавантажів і штрафи IATA DGR до передачі фрахту: перевіряє декларації IATA e-DGD XML на сумісність небезпечних вантажів і літієвих батарей.",
    "installCmd": "pip install \"git+https://github.com/skupriienko/iata-dgd.git\"",
    "url": "https://github.com/skupriienko/iata-dgd"
  },
  {
    "name": "ferc881-gate",
    "track": "open-core",
    "cluster": "code-ci-gates",
    "lenses": [
      "all",
      "code-ci-gates",
      "appsec-finops"
    ],
    "hasRust": false,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 92.0,
    "detSharePct": 100,
    "wave": 8,
    "version": "v1.0.2",
    "license": "Apache-2.0 (<200 Free)",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 120,
    "stack": [
      "Python 3.11+",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Prevent FERC eForms XBRL rejections and Order 881 transmission-rating compliance gaps. Validates Form 1/2/6/60/714 filings and TROLIE Ambient-Adjusted Rating (AAR) 240-hour horizon curves.",
    "summaryUk": "Запобігає відхиленням FERC eForms XBRL та прогалинам виконання Order 881 щодо рейтингів ліній електропередач: перевіряє таксономію, одиниці та часові ряди.",
    "installCmd": "pip install \"git+https://github.com/skupriienko/ferc881-gate.git\"",
    "url": "https://github.com/skupriienko/ferc881-gate"
  },
  {
    "name": "stirshaken-gate",
    "track": "open-core",
    "cluster": "appsec-supply",
    "lenses": [
      "all",
      "appsec-supply",
      "appsec-finops"
    ],
    "hasRust": false,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 92.0,
    "detSharePct": 100,
    "wave": 8,
    "version": "v0.1.2",
    "license": "Apache-2.0 (<200 Free)",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 121,
    "stack": [
      "Python 3.11+",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Stop carrier call-blocking and FCC RMD enforcement actions before deployment. Validates FCC Robocall Mitigation filings, RFC 8225 PASSporT JWS attestations (A/B/C), and NENA NG911 PIDF-LO XML.",
    "summaryUk": "Зупиняє блокування дзвінків операторами та санкції FCC RMD до релізу: валідація декларацій Robocall Mitigation Database і ланцюгів сертифікатів STIR/SHAKEN.",
    "installCmd": "pip install \"git+https://github.com/skupriienko/stirshaken-gate.git\"",
    "url": "https://github.com/skupriienko/stirshaken-gate"
  },
  {
    "name": "eudr-geojson",
    "track": "open-core",
    "cluster": "code-ci-gates",
    "lenses": [
      "all",
      "code-ci-gates",
      "nlp-data"
    ],
    "hasRust": false,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 92.0,
    "detSharePct": 100,
    "wave": 8,
    "version": "v0.1.2",
    "license": "Apache-2.0 (<200 Free)",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 122,
    "stack": [
      "Python 3.11+",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Eliminate EU TRACES NT polygon rejections before due-diligence filing. Validates WGS84 GeoJSON ring closure, anti-self-intersection, and the 4-hectare polygon vs. point threshold.",
    "summaryUk": "Усуває відхилення полігонів у EU TRACES NT до подання due diligence: перевіряє GeoJSON WGS84 на самоперетини, замикання кілець і відповідність площі вирубки.",
    "installCmd": "pip install \"git+https://github.com/skupriienko/eudr-geojson.git\"",
    "url": "https://github.com/skupriienko/eudr-geojson"
  },
  {
    "name": "battery-dpp",
    "track": "open-core",
    "cluster": "appsec-supply",
    "lenses": [
      "all",
      "appsec-supply",
      "appsec-finops"
    ],
    "hasRust": false,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 92.0,
    "detSharePct": 100,
    "wave": 8,
    "version": "v0.1.2",
    "license": "Apache-2.0 (<200 Free)",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 123,
    "stack": [
      "Python 3.11+",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Prevent EU Battery Regulation (2023/1542) market-access blocks. Validates Digital Product Passport JSON-LD, GS1 Digital Link QR payloads, carbon footprint classes, and recycled-content thresholds.",
    "summaryUk": "Запобігає блокуванню доступу на ринок ЄС за Регламентом батарей (2023/1542): валідує цифрові паспорти продуктів (DPP), вуглецевий слід і частки перероблених матеріалів.",
    "installCmd": "pip install \"git+https://github.com/skupriienko/battery-dpp.git\"",
    "url": "https://github.com/skupriienko/battery-dpp"
  },
  {
    "name": "emir-upi",
    "track": "open-core",
    "cluster": "code-ci-gates",
    "lenses": [
      "all",
      "code-ci-gates",
      "appsec-finops"
    ],
    "hasRust": false,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 92.0,
    "detSharePct": 100,
    "wave": 8,
    "version": "v0.1.2",
    "license": "Apache-2.0 (<200 Free)",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 124,
    "stack": [
      "Python 3.11+",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Stop ESMA/FCA EMIR Refit trade repository rejections before T+1 deadlines. Validates ISO 20022 auth.030 XML, UTI/LEI mod-97, ANNA DSB UPI check digits, and ISDA CDM reconciliation.",
    "summaryUk": "Зупиняє відхилення торгових репозиторіїв ESMA/FCA EMIR Refit до дедлайну T+1: перевіряє звіти ISO 20022 auth.030/099, коди UPI/UTI та правила узгодження полів.",
    "installCmd": "pip install \"git+https://github.com/skupriienko/emir-upi.git\"",
    "url": "https://github.com/skupriienko/emir-upi"
  },
  {
    "name": "edi856-guard",
    "track": "open-core",
    "cluster": "code-ci-gates",
    "lenses": [
      "all",
      "code-ci-gates",
      "appsec-finops",
      "python-rust"
    ],
    "hasRust": true,
    "hasMcp": false,
    "isDiamond": true,
    "mcda": 92.0,
    "detSharePct": 100,
    "wave": 8,
    "version": "v1.0.2",
    "license": "Apache-2.0 (<200 Free)",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 125,
    "stack": [
      "Python 3.11+",
      "Pure Safe Rust",
      "0 Deps"
    ],
    "summary": "Prevent costly retail chargebacks from broken ASC X12 856 ASNs. Enforces GS1 Mod-10 SSCC-18/GTIN check digits, 3-way PO/ASN/Invoice matching, and 824/997 advice parsing.",
    "summaryUk": "Запобігає ритейл-штрафам через пошкоджені ASC X12 856 ASN: забезпечує перевірку контрольної суми GS1 Mod-10 SSCC-18, ієрархії HL та пакувальної структури.",
    "installCmd": "pip install \"git+https://github.com/skupriienko/edi856-guard.git\"",
    "url": "https://github.com/skupriienko/edi856-guard"
  },
  {
    "name": "dora-xbrl",
    "track": "open-core",
    "cluster": "appsec-supply",
    "lenses": [
      "all",
      "appsec-supply",
      "appsec-finops",
      "python-rust"
    ],
    "hasRust": true,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 92.0,
    "detSharePct": 100,
    "wave": 8,
    "version": "v1.0.2",
    "license": "Apache-2.0 (<200 Free)",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 126,
    "stack": [
      "Python 3.11+",
      "Pure Safe Rust",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Catch EU DORA (ITS 2024/2956) 15-table Register of Information failures before NCA submission. Validates xBRL-CSV foreign keys, EUIDs, and ISO 17442 LEI checksums offline.",
    "summaryUk": "Виявляє помилки в 15-табличному Реєстрі інформації EU DORA (ITS 2024/2956) до подання регулятору: валідує xBRL-CSV, ключі LEI та зв'язки критичних ІКТ-провайдерів.",
    "installCmd": "pip install \"git+https://github.com/skupriienko/dora-xbrl.git\"",
    "url": "https://github.com/skupriienko/dora-xbrl"
  },
  {
    "name": "dispute-autopsy",
    "track": "open-core",
    "cluster": "appsec-supply",
    "lenses": [
      "all",
      "appsec-finops",
      "code-ci-gates"
    ],
    "hasRust": false,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 92.0,
    "detSharePct": 100,
    "wave": 8,
    "version": "v0.1.2",
    "license": "Apache-2.0 (<200 Free)",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 127,
    "stack": [
      "Python 3.11+",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Stop losing winnable Visa CE 3.0 chargebacks and silent subscription revenue leaks. Assembles deterministic CE 3.0 evidence bundles and audits Stripe/Adyen ledger leakage.",
    "summaryUk": "Зупиняє втрати виграшних чарджбеків Visa CE 3.0 і тихі витоки підписок: автоматично збирає пакети доказів, виявляє розбіжності білінгу та формує звіт оскарження.",
    "installCmd": "pip install \"git+https://github.com/skupriienko/dispute-autopsy.git\"",
    "url": "https://github.com/skupriienko/dispute-autopsy"
  },
  {
    "name": "ddex-gate",
    "track": "open-core",
    "cluster": "code-ci-gates",
    "lenses": [
      "all",
      "code-ci-gates",
      "appsec-finops",
      "python-rust"
    ],
    "hasRust": true,
    "hasMcp": false,
    "isDiamond": true,
    "mcda": 92.0,
    "detSharePct": 100,
    "wave": 8,
    "version": "v1.0.2",
    "license": "Apache-2.0 (<200 Free)",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 128,
    "stack": [
      "Python 3.11+",
      "Pure Safe Rust",
      "0 Deps"
    ],
    "summary": "Eliminate DSP ingest rejections and royalty-split disputes before delivery. Validates DDEX ERN 4.3/4.3.2 XML, CISAC CWR v2.1/v2.2, publisher shares, and ACK/MSG explanations.",
    "summaryUk": "Усуває відхилення дистрибуції DSP та спори щодо роялті до доставки: валідує релізи DDEX ERN 4.3 та реєстрації творів CWR на цілісність часток і метаданих.",
    "installCmd": "pip install \"git+https://github.com/skupriienko/ddex-gate.git\"",
    "url": "https://github.com/skupriienko/ddex-gate"
  },
  {
    "name": "cdisc-gate",
    "track": "open-core",
    "cluster": "epistemic-logic",
    "lenses": [
      "all",
      "epistemic-logic",
      "code-ci-gates"
    ],
    "hasRust": false,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 92.0,
    "detSharePct": 100,
    "wave": 8,
    "version": "v1.0.2",
    "license": "Apache-2.0 (<200 Free)",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 129,
    "stack": [
      "Python 3.11+",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Stop FDA eCTD Technical Rejection Criteria (TRC) refusals before submission. Validates CDISC Define-XML 2.1, SDTM/ADaM OID cross-references, and Controlled Terminology offline.",
    "summaryUk": "Зупиняє відмови FDA eCTD за Technical Rejection Criteria (TRC) до подання досьє: перевіряє CDISC Define-XML v2.1, перехресні посилання та повноту наборів даних.",
    "installCmd": "pip install \"git+https://github.com/skupriienko/cdisc-gate.git\"",
    "url": "https://github.com/skupriienko/cdisc-gate"
  },
  {
    "name": "kyiv-weather",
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
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-08T08:49:42Z",
    "featuredRank": 130,
    "stack": [
      "Python 3.10+",
      "Heritage",
      "MIT"
    ],
    "summary": "Manually checking weather portals or relying on fragile scripts that execute on import makes scheduled data collection brittle. `kyiv-weather` is a lightweight Python scraper that fetches Kyiv's current temperature from the Ukrainian Hydrometeorological Center",
    "summaryUk": "Автоматизований збирач метеоданих для Києва без крихкого ручного парсингу чи побічних ефектів при імпорті — чистий CLI-інструмент для локальних погодних знімків.",
    "installCmd": "pip install \"git+https://github.com/skupriienko/kyiv-weather.git\"",
    "url": "https://github.com/skupriienko/kyiv-weather"
  },
  {
    "name": "docurl-parser",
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
    "version": "MIT",
    "license": "MIT",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-08T08:50:12Z",
    "featuredRank": 131,
    "stack": [
      "Python 3.10+",
      "Heritage",
      "MIT"
    ],
    "summary": "Extracting clean training or analytics text from mixed PDFs and web articles usually requires juggling brittle regexes, Java-backed parsers, and top-level scripts that fail on import. `docurl-parser` provides a clean Python 3.11+ pipeline that extracts text fr",
    "summaryUk": "Єдиний Python-парсер для витягування чистого тексту з PDF-документів та веб-статей замість розрізнених скриптів для підготовки навчальних і аналітичних датасетів.",
    "installCmd": "pip install \"git+https://github.com/skupriienko/docurl-parser.git\"",
    "url": "https://github.com/skupriienko/docurl-parser"
  },
  {
    "name": "serp-links",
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
    "version": "MIT",
    "license": "MIT",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-08T08:49:53Z",
    "featuredRank": 132,
    "stack": [
      "Python 3.10+",
      "Heritage",
      "MIT"
    ],
    "summary": "Copying SERP URLs manually or parsing raw `/url?q=...` redirect parameters by hand is tedious and error-prone. `serp-links` extracts clean, deduplicated first-page domain URLs from Google SERP HTML and exports them to CSV.",
    "summaryUk": "Детермінований екстрактор чистих URL із результатів пошуку без ручного копіювання та розбору сирих редирект-параметрів /url?q=.",
    "installCmd": "pip install \"git+https://github.com/skupriienko/serp-links.git\"",
    "url": "https://github.com/skupriienko/serp-links"
  },
  {
    "name": "python-reading",
    "track": "core-protocols",
    "cluster": "cognitive-focus",
    "lenses": [
      "all",
      "python-rust"
    ],
    "hasRust": false,
    "hasMcp": false,
    "isDiamond": false,
    "version": "MIT",
    "license": "MIT",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-08T09:01:02Z",
    "featuredRank": 138,
    "stack": [
      "Python 3.10+",
      "Heritage",
      "MIT"
    ],
    "summary": "Finding high-signal Python and data-science reading across years of scattered email digests is noisy and time-consuming. `python-reading` packages a curated, searchable catalog of 2,769 Medium Python articles (`Title`, `Author`, `URL`) in a clean semicolon-del",
    "summaryUk": "Курована база статей про Python і Data Science з багаторічних дайджестів, очищена й структурована для швидкого пошуку без інформаційного шуму.",
    "installCmd": "pip install \"git+https://github.com/skupriienko/python-reading.git\"",
    "url": "https://github.com/skupriienko/python-reading"
  },
  {
    "name": "jobscraper",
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
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-08T08:56:36Z",
    "featuredRank": 134,
    "stack": [
      "Python 3.10+",
      "Heritage",
      "MIT"
    ],
    "summary": "Tracking Python job openings across Ukrainian tech boards manually makes salary, skill, and demand analysis slow and inconsistent. `jobscraper` parses vacancy cards from `jobs.dou.ua` (and optionally `ua.indeed.com`), normalizes descriptions with Ukrainian sto",
    "summaryUk": "Автоматизований моніторинг вакансій Python на українських техбордах із систематизацією вимог, навичок і вилок зарплат.",
    "installCmd": "pip install \"git+https://github.com/skupriienko/jobscraper.git\"",
    "url": "https://github.com/skupriienko/jobscraper"
  },
  {
    "name": "gmail-reader",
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
    "version": "MIT",
    "license": "MIT",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-08T08:52:45Z",
    "featuredRank": 135,
    "stack": [
      "Python 3.10+",
      "Heritage",
      "MIT"
    ],
    "summary": "Digging through hundreds of HTML email digests to copy article links and clean body text by hand wastes hours. `gmail-reader` connects to Gmail via IMAP, parses multipart HTML messages, extracts clean article URLs (Medium, Towards Data Science), and exports st",
    "summaryUk": "Пакетний парсер HTML-дайджестів із поштових скриньок, що автоматично витягує посилання на статті та очищений текст без ручного копіювання.",
    "installCmd": "pip install \"git+https://github.com/skupriienko/gmail-reader.git\"",
    "url": "https://github.com/skupriienko/gmail-reader"
  },
  {
    "name": "agent-ready",
    "track": "core-protocols",
    "cluster": "agent-protocols",
    "lenses": [
      "all",
      "ai-protocols",
      "code-ci-gates",
      "python-rust"
    ],
    "hasRust": true,
    "hasMcp": true,
    "isDiamond": false,
    "version": "v1.0.1",
    "license": "Apache-2.0",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 136,
    "stack": [
      "Python 3.11+",
      "Pure Safe Rust",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "12-pillar static CI/CD and live-URL scanner for AI agent web readiness, llms.txt, RFC 9727/9728, MCP server cards, A2A, WebMCP, and Bot Auth.",
    "summaryUk": "12-компонентний статичний CI/CD та live-URL сканер готовності вебсайтів для AI-агентів: llms.txt, RFC 9727/9728, MCP-картки, A2A, WebMCP та Bot Auth.",
    "installCmd": "pip install \"git+https://github.com/skupriienko/agent-ready.git\"",
    "url": "https://github.com/skupriienko/agent-ready"
  },
  {
    "name": "context-cascade",
    "track": "core-protocols",
    "cluster": "agent-protocols",
    "lenses": [
      "all",
      "ai-protocols",
      "code-ci-gates",
      "python-rust"
    ],
    "hasRust": true,
    "hasMcp": true,
    "isDiamond": false,
    "version": "v1.0.1",
    "license": "Apache-2.0",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 137,
    "stack": [
      "Python 3.11+",
      "Pure Safe Rust",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "5-layer Cascade Context Mapping (L0-L4) token budget linter, KV-cache prefix stability auditor, directive polarity conflict detector, and progressive-disclosure optimizer for AGENTS.md.",
    "summaryUk": "5-шаровий лінтер бюджету токенів Cascade Context Mapping (L0-L4), аудитор стабільності префікса KV-кешу та детектор конфліктів директив у AGENTS.md.",
    "installCmd": "pip install \"git+https://github.com/skupriienko/context-cascade.git\"",
    "url": "https://github.com/skupriienko/context-cascade"
  },
  {
    "name": "percolate-sre",
    "track": "open-core",
    "cluster": "appsec-supply",
    "lenses": [
      "all",
      "appsec-finops",
      "code-ci-gates",
      "python-rust"
    ],
    "hasRust": true,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 91.2,
    "detSharePct": 100,
    "wave": 9,
    "version": "v1.0.1",
    "license": "Apache-2.0 (<200 Free)",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 138,
    "stack": [
      "Python 3.11+",
      "Pure Safe Rust",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Deterministic SplitMix64 percolation cascade simulator, Patient-Zero root-cause ranker, Weber-Fechner alert adapter, and Le Chatelier load-shedder for distributed SRE reliability.",
    "summaryUk": "Детермінований симулятор каскадної перколяції SplitMix64, ранжувальник першопричин Patient-Zero, адаптер сповіщень Вебера-Фехнера та балансувальник навантаження Ле Шательє.",
    "installCmd": "pip install \"git+https://github.com/skupriienko/percolate-sre.git\"",
    "url": "https://github.com/skupriienko/percolate-sre"
  },
  {
    "name": "amdahl-liebig",
    "track": "oss-diamonds",
    "cluster": "code-ci-gates",
    "lenses": [
      "all",
      "code-ci-gates",
      "python-rust"
    ],
    "hasRust": true,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 89.8,
    "detSharePct": 100,
    "wave": 9,
    "version": "v1.0.1",
    "license": "Apache-2.0",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 139,
    "stack": [
      "Python 3.11+",
      "Pure Safe Rust",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Deterministic concurrency scalability and codebase contention profiler combining Amdahl/Gunther USL, Liebig's Barrel bottleneck solver, S-curve plateau, Debye heat, and Critical-Period lock-in.",
    "summaryUk": "Детермінований профайлер масштабованості конкурентності та вузьких місць кодової бази: закон Амдала/Гантера USL, бочка Лібіха, теплота Дебая та аудит раннього блокування.",
    "installCmd": "pip install \"git+https://github.com/skupriienko/amdahl-liebig.git\"",
    "url": "https://github.com/skupriienko/amdahl-liebig"
  },
  {
    "name": "contra-lex",
    "track": "open-core",
    "cluster": "rhetoric-nlp",
    "lenses": [
      "all",
      "epistemic-logic",
      "nlp-data",
      "python-rust"
    ],
    "hasRust": true,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 88.9,
    "detSharePct": 100,
    "wave": 9,
    "version": "v1.0.1",
    "license": "Apache-2.0 (<200 Free)",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 140,
    "stack": [
      "Python 3.11+",
      "Pure Safe Rust",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Deterministic auditor for Contra Proferentem unilateral contract asymmetry, cross-team Semantic Chirality, Zipf-Mandelbrot token profiling, and RFC Abilene-paradox consensus.",
    "summaryUk": "Детермінований аудитор односторонньої асиметрії контрактів Contra Proferentem, міжкомандної семантичної хіральності, профілювання Ципфа та консенсусу RFC.",
    "installCmd": "pip install \"git+https://github.com/skupriienko/contra-lex.git\"",
    "url": "https://github.com/skupriienko/contra-lex"
  },
  {
    "name": "keystone-org",
    "track": "oss-diamonds",
    "cluster": "cognitive-focus",
    "lenses": [
      "all",
      "strategy-synthesis",
      "python-rust"
    ],
    "hasRust": true,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 87.4,
    "detSharePct": 100,
    "wave": 9,
    "version": "v1.0.1",
    "license": "Apache-2.0",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 141,
    "stack": [
      "Python 3.11+",
      "Pure Safe Rust",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Ecological keystone trophic-cascade simulator, Granovetter weak-tie bridge finder, Shannon/KL entropy delegation router, Ricardo opportunity-cost allocator, and axiomatic org analyzer.",
    "summaryUk": "Симулятор трофічного каскаду ключових вузлів Пейна, пошук слабких зв'язків Грановеттера, ентропійний маршрутизатор делегування та аксіоматичний аналізатор команд.",
    "installCmd": "pip install \"git+https://github.com/skupriienko/keystone-org.git\"",
    "url": "https://github.com/skupriienko/keystone-org"
  },
  {
    "name": "causal-do",
    "track": "oss",
    "cluster": "epistemic-logic",
    "lenses": [
      "all",
      "epistemic-logic",
      "python-rust"
    ],
    "hasRust": true,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 92.4,
    "detSharePct": 100,
    "wave": 10,
    "version": "v0.1.1",
    "license": "Apache-2.0",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 142,
    "stack": [
      "Python 3.10+",
      "Pure Safe Rust",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Interventional Causal Twin and Counterfactual Incident Attribution Engine with Pure Safe Rust graph core, do-calculus, d-separation, and Shapley attribution.",
    "summaryUk": "Інтервенційний каузальний двійник і рушій контрафактичної атрибуції інцидентів із графовим ядром на Pure Safe Rust, do-численням, d-розділенням та Шеплі-атрибуцією.",
    "installCmd": "pip install \"git+https://github.com/skupriienko/causal-do.git\"",
    "url": "https://github.com/skupriienko/causal-do"
  },
  {
    "name": "smt-cad",
    "track": "oss",
    "cluster": "code-ci-gates",
    "lenses": [
      "all",
      "code-ci-gates",
      "python-rust"
    ],
    "hasRust": true,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 91.8,
    "detSharePct": 100,
    "wave": 10,
    "version": "v0.1.1",
    "license": "Apache-2.0",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 143,
    "stack": [
      "Python 3.10+",
      "Pure Safe Rust",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Deterministic SMT parametric geometry, compliant flexure synthesis, G-code envelope verification, and Kalman digital-twin residual calibration.",
    "summaryUk": "Детермінована SMT параметрична геометрія, синтез гнучких механізмів, верифікація G-code та калібрування цифрового двійника фільтром Калмана.",
    "installCmd": "pip install \"git+https://github.com/skupriienko/smt-cad.git\"",
    "url": "https://github.com/skupriienko/smt-cad"
  },
  {
    "name": "monosteer",
    "track": "oss",
    "cluster": "epistemic-logic",
    "lenses": [
      "all",
      "epistemic-logic",
      "python-rust"
    ],
    "hasRust": true,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 91.5,
    "detSharePct": 100,
    "wave": 10,
    "version": "v0.1.1",
    "license": "Apache-2.0",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 144,
    "stack": [
      "Python 3.10+",
      "Pure Safe Rust",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Deterministic sparse-feature concept steering, polarity-inversion sycophancy suppressor, MDL via-negativa diff gate, and Gram-Schmidt multi-agent orthogonalizer.",
    "summaryUk": "Детерміноване керування концептами через розріджені ознаки, пригнічувач сикофантії, MDL via-negativa гейт та ортогоналізатор Грама-Шмідта.",
    "installCmd": "pip install \"git+https://github.com/skupriienko/monosteer.git\"",
    "url": "https://github.com/skupriienko/monosteer"
  },
  {
    "name": "operad-capsule",
    "track": "oss",
    "cluster": "appsec-supply",
    "lenses": [
      "all",
      "appsec-supply",
      "python-rust"
    ],
    "hasRust": true,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 92.1,
    "detSharePct": 100,
    "wave": 10,
    "version": "v0.1.1",
    "license": "Apache-2.0",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 145,
    "stack": [
      "Python 3.10+",
      "Pure Safe Rust",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Cryptographic operadic pipeline composition, salted-leaf Merkle redaction capsules, Winternitz post-quantum hash signatures, and monotone capability attenuation.",
    "summaryUk": "Криптографічна операдна композиція конвеєрів, капсули Меркла із сіллю, постквантові підписи Вінтерніца та монотонна атенюація прав.",
    "installCmd": "pip install \"git+https://github.com/skupriienko/operad-capsule.git\"",
    "url": "https://github.com/skupriienko/operad-capsule"
  },
  {
    "name": "zpd-forge",
    "track": "oss",
    "cluster": "strategy-synthesis",
    "lenses": [
      "all",
      "strategy-synthesis",
      "python-rust"
    ],
    "hasRust": true,
    "hasMcp": true,
    "isDiamond": true,
    "mcda": 91.9,
    "detSharePct": 100,
    "wave": 10,
    "version": "v0.1.1",
    "license": "Apache-2.0",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-12T16:44:58Z",
    "featuredRank": 146,
    "stack": [
      "Python 3.10+",
      "Pure Safe Rust",
      "MCP 2026-07-28",
      "0 Deps"
    ],
    "summary": "Open-ended ZPD curriculum generator, MAP-Elites quality-diversity explorer, bounded Kripke invariant checker, and Gittins-index R&D compute allocator.",
    "summaryUk": "Відкритий генератор навчальних траєкторій ZPD, дослідник MAP-Elites, обмежений перевіряльник інваріантів Кріпке та алокатор Гіттінса.",
    "installCmd": "pip install \"git+https://github.com/skupriienko/zpd-forge.git\"",
    "url": "https://github.com/skupriienko/zpd-forge"
  },
  {
    "name": "verbwire",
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
    "version": "v0.1.0",
    "license": "Apache-2.0",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-28T14:15:00Z",
    "featuredRank": 147,
    "stack": [
      "Python 3.10+",
      "Pure Safe Rust",
      "MCP 2024-11-05",
      "0 Deps"
    ],
    "summary": "Compress noisy CLI stdout/stderr into typed uppercase @@TOKEN CPDLC control frames with atomic SHA-256 CAS SPILL/SLICE (85-95% token reduction), Pure Safe Rust worker, and 6-tool Stdio MCP.",
    "summaryUk": "Стиснення галасливого stdout/stderr у типізовані керівні кадри @@TOKEN (CPDLC) з атомарним SHA-256 CAS SPILL/SLICE (85-95% економії токенів), воркером на Pure Safe Rust та 6-інструментним Stdio MCP.",
    "installCmd": "pip install \"git+https://github.com/skupriienko/verbwire.git\"",
    "url": "https://github.com/skupriienko/verbwire"
  },
  {
    "name": "symlease",
    "track": "core-protocols",
    "cluster": "code-ci-gates",
    "lenses": [
      "all",
      "code-ci-gates",
      "python-rust"
    ],
    "hasRust": true,
    "hasMcp": true,
    "isDiamond": false,
    "version": "v0.1.0",
    "license": "Apache-2.0",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-28T14:15:00Z",
    "featuredRank": 148,
    "stack": [
      "Python 3.10+",
      "Pure Safe Rust",
      "SQLite WAL",
      "0 Deps"
    ],
    "summary": "Coordinate zero-copy parallel agent code edits via AST symbol signature vs body hashing (BODY_ONLY_PARALLEL), Cahill SSI rw-antidependency cycle blocking, SQLite-WAL leases, and 6-tool Stdio MCP.",
    "summaryUk": "Координація паралельних редагувань коду агентами без клонування worktree через розділення хешів AST-сигнатур і тіл функцій (BODY_ONLY_PARALLEL), блокування циклів Cahill SSI rw та SQLite-WAL.",
    "installCmd": "pip install \"git+https://github.com/skupriienko/symlease.git\"",
    "url": "https://github.com/skupriienko/symlease"
  },
  {
    "name": "grayck",
    "track": "core-protocols",
    "cluster": "epistemic-logic",
    "lenses": [
      "all",
      "ai-protocols",
      "epistemic-logic",
      "python-rust"
    ],
    "hasRust": true,
    "hasMcp": true,
    "isDiamond": false,
    "version": "v0.1.0",
    "license": "Apache-2.0",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-28T16:40:00Z",
    "featuredRank": 149,
    "stack": [
      "Python 3.10+",
      "Pure Safe Rust",
      "ROBDD 64-var",
      "0 Deps"
    ],
    "summary": "Zero-gray deontic interlingua compiler (P(P(x))=P(x)), gray-token linter, dual-tier binary Boolean partition prover (packed u64 bitset + hash-consed ROBDD up to 64 vars), @rule_contract HD=1 flip-test verifier, Pure Safe Rust worker (13.62x), and 6-tool Stdio MCP.",
    "summaryUk": "Компілятор деонтичної інтерлінгви без сірих зон (P(P(x))=P(x)), лінтер неоднозначних токенів, дворівневий доводчик бінарного розбиття (u64 bitset + ROBDD до 64 змінних), @rule_contract верифікатор HD=1, воркер на Pure Safe Rust (13.62x) та 6-інструментний Stdio MCP.",
    "installCmd": "pip install \"git+https://github.com/skupriienko/grayck.git\"",
    "url": "https://github.com/skupriienko/grayck"
  },
  {
    "name": "trifecta-guard",
    "track": "core-protocols",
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
    "version": "v0.1.0",
    "license": "Apache-2.0",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-28T23:44:00Z",
    "featuredRank": 150,
    "stack": [
      "Python 3.10+",
      "Pure Safe Rust",
      "Dinic Min-Cut",
      "0 Deps"
    ],
    "summary": "Static Denning information-flow lattice prover (U & S & E == 0) with lexicographic Dinic minimum capability cuts and a 6-stratum agent deontic policy compiler (L0..L5).",
    "summaryUk": "Статичний доводчик інформаційних потоків за ґраткою Деннінга (U & S & E == 0) із лексикографічним мінімальним розрізом Дініца та 6-шаровим деонтичним компілятором політик (L0..L5).",
    "installCmd": "pip install \"git+https://github.com/skupriienko/trifecta-guard.git\"",
    "url": "https://github.com/skupriienko/trifecta-guard"
  },
  {
    "name": "idemp-wcet",
    "track": "core-protocols",
    "cluster": "code-ci-gates",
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
    "updatedAt": "2026-12-28T23:44:00Z",
    "featuredRank": 151,
    "stack": [
      "Python 3.10+",
      "Pure Safe Rust",
      "Thompson NFA",
      "0 Deps"
    ],
    "summary": "Algebraic retry idempotence prover (f(f(s)) = f(s)) and linear-time Thompson-NFA ReDoS/WCET Schmitt breaker with minimal attack pump synthesis.",
    "summaryUk": "Алгебричний доводчик ідемпотентності повторів (f(f(s)) = f(s)) та лінійний тригер Шмітта на Thompson-NFA проти ReDoS/WCET з синтезом мінімальних pump-свідків.",
    "installCmd": "pip install \"git+https://github.com/skupriienko/idemp-wcet.git\"",
    "url": "https://github.com/skupriienko/idemp-wcet"
  },
  {
    "name": "exact-lens",
    "track": "core-protocols",
    "cluster": "code-ci-gates",
    "lenses": [
      "all",
      "python-rust"
    ],
    "hasRust": true,
    "hasMcp": true,
    "isDiamond": false,
    "version": "v0.1.0",
    "license": "Apache-2.0",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-28T23:44:00Z",
    "featuredRank": 152,
    "stack": [
      "Python 3.10+",
      "Pure Safe Rust",
      "Galois Lenses",
      "0 Deps"
    ],
    "summary": "Exact Z^8 SI dimensional and rational arithmetic prover paired with bidirectional Galois schema migrations (D(U(x), R(x)) = x) and instant rollback.",
    "summaryUk": "Точний доводчик СІ-розмірностей (Z^8) та раціональної арифметики разом із двоспрямованим верифікатором бієктивних лінз Галуа для міграцій схем.",
    "installCmd": "pip install \"git+https://github.com/skupriienko/exact-lens.git\"",
    "url": "https://github.com/skupriienko/exact-lens"
  },
  {
    "name": "witness-parity",
    "track": "core-protocols",
    "cluster": "code-ci-gates",
    "lenses": [
      "all",
      "python-rust"
    ],
    "hasRust": true,
    "hasMcp": true,
    "isDiamond": false,
    "version": "v0.1.0",
    "license": "Apache-2.0",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-28T23:44:00Z",
    "featuredRank": 153,
    "stack": [
      "Python 3.10+",
      "Pure Safe Rust",
      "ddmin + D-Alg",
      "0 Deps"
    ],
    "summary": "Synchronous Python-vs-Safe-Rust Milner bisimulation verifier across 16 boundary traps with Zeller ddmin shrinking and O(|AST|) D-algorithm test-oracle sensitivity auditing.",
    "summaryUk": "Синхронний диференціальний бісимулятор Python vs Pure Safe Rust на 16 крайових пастках із ddmin-стисненням Целлера та D-алгоритмом чутливості тест-оракулів.",
    "installCmd": "pip install \"git+https://github.com/skupriienko/witness-parity.git\"",
    "url": "https://github.com/skupriienko/witness-parity"
  },
  {
    "name": "hermetic-atom",
    "track": "core-protocols",
    "cluster": "code-ci-gates",
    "lenses": [
      "all",
      "python-rust"
    ],
    "hasRust": true,
    "hasMcp": true,
    "isDiamond": false,
    "version": "v0.1.0",
    "license": "Apache-2.0",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-28T23:44:00Z",
    "featuredRank": 154,
    "stack": [
      "Python 3.10+",
      "Pure Safe Rust",
      "Merkle Bisect",
      "0 Deps"
    ],
    "summary": "7-coordinate hermetic execution envelope with O(log N) Merkle first-byte divergence bisection and crash-only POSIX AtomicTxn barrier (st_dev, fsync, os.replace).",
    "summaryUk": "7-координатний герметичний конверт виконання з O(log N) Merkle-бісекцією першого байта розбіжності та crash-only POSIX транзакційним бар'єром AtomicTxn.",
    "installCmd": "pip install \"git+https://github.com/skupriienko/hermetic-atom.git\"",
    "url": "https://github.com/skupriienko/hermetic-atom"
  }
]
);
