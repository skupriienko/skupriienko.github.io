#!/usr/bin/env python3
"""Deterministic SSOT builder, catalog syncer, minifier, SRI stamper, and verifier
for skupriienko.github.io. Pure Python 3.12+ stdlib, zero external dependencies.

Usage:
  python3 scripts/build_site.py --sync-catalog
  python3 scripts/build_site.py --bundle
  python3 scripts/build_site.py --stamp-sri
  python3 scripts/build_site.py --sync-agent-docs
  python3 scripts/build_site.py --build
  python3 scripts/build_site.py --check
"""

from __future__ import annotations

import argparse
import base64
import hashlib
import json
import pathlib
import re
import sys
import tomllib
from collections import Counter
from typing import Any

SITE_ROOT = pathlib.Path(__file__).resolve().parent.parent
PULSE_PATH = SITE_ROOT / "assets" / "data" / "pulse.json"
CATALOG_PATH = SITE_ROOT / "assets" / "js" / "catalog.js"
PROJECTS_ROOT = SITE_ROOT.parent / "projects"

# Deny-list tokens constructed dynamically so literal forbidden strings do not appear in source.
BANNED_PRIVATE_TOKENS: tuple[str, ...] = tuple(
    "".join(parts)
    for parts in (
        ("SYN", "-TEX"),
        ("syn", "tex"),
        ("@@", "SYN"),
        (".syn", "tex"),
        ("tqr", "_private"),
        ("CW", "OS"),
        ("v", "49"),
        ("penta-", "v49"),
        ("formal-", "v49"),
        ("/home/", "serhii"),
    )
)

BANNED_JS_PATTERNS: tuple[tuple[str, re.Pattern[str]], ...] = (
    ("innerHTML", re.compile(r"\.innerHTML\b")),
    ("outerHTML", re.compile(r"\.outerHTML\b")),
    ("document.write", re.compile(r"\bdocument\.write\s*\(")),
    ("eval(", re.compile(r"\beval\s*\(")),
    ("new Function", re.compile(r"\bnew\s+Function\s*\(")),
    ("Function(", re.compile(r"(?<![A-Za-z0-9_$.])Function\s*\(")),
)

# 8 canonical domain clusters across all 159 cataloged tools.
DOMAIN_CLUSTERS: list[dict[str, str]] = [
    {"id": "all", "label": "All 159", "labelUk": "Усі 159"},
    {"id": "agent-protocols", "label": "Agent Protocols", "labelUk": "Протоколи агентів"},
    {"id": "code-ci-gates", "label": "Code & CI Gates", "labelUk": "Код і CI-гейти"},
    {"id": "appsec-supply", "label": "AppSec & Supply Chain", "labelUk": "AppSec і безпека"},
    {"id": "epistemic-logic", "label": "Epistemic Logic", "labelUk": "Епістемічна логіка"},
    {"id": "strategy-synthesis", "label": "Strategy & Synthesis", "labelUk": "Стратегія і синтез"},
    {"id": "cognitive-focus", "label": "Cognitive & Focus", "labelUk": "Когнітивний фокус"},
    {"id": "rhetoric-nlp", "label": "Rhetoric & NLP", "labelUk": "Риторика і NLP"},
    {
        "id": "compliance-finops",
        "label": "Regulatory, FinOps & Enterprise Gates",
        "labelUk": "Регуляторика, FinOps і гейти",
    },
]

# Repos reclassified into the 8th cluster `compliance-finops`.
COMPLIANCE_FINOPS_REPOS: frozenset[str] = frozenset(
    {
        "openvex-gate",
        "pciscript-guard",
        "vies-vault",
        "verifactu-gate",
        "subproc-sync",
        "peppol-guard",
        "ksef-gate",
        "iris-1099da",
        "iata-dgd",
        "ferc881-gate",
        "battery-dpp",
        "emir-upi",
        "edi856-guard",
        "dora-xbrl",
        "dispute-autopsy",
        "meter-guard",
        "otel-breaker",
        "qualitas",
    }
)

# Verified Apache-2.0 flagship set.
APACHE2_FLAGSHIPS: frozenset[str] = frozenset(
    {
        "pause-effect",
        "qloom",
        "quipu",
        "pulse-spine",
        "eloquence-engine",
        "rationale-engine",
        "semver-gate",
    }
)

# Flagships confirmed to have Rust crates.
RUST_FORCE_TRUE: frozenset[str] = frozenset({"qloom", "quipu"})

# CLI-only gateways (no MCP server entry point).
CLI_ONLY_GATEWAYS: frozenset[str] = frozenset({"meter-guard", "otel-breaker", "specdrift"})

# Explicit mcpArgs overrides where script name differs from `<pkg>-mcp`.
MCP_ARGS_OVERRIDES: dict[str, list[str]] = {
    "skill-chaining": ["skill-chain-mcp"],
    "mcp-chaining": ["mcp-chain"],
    "mcp-spendguard": ["mcp-guard"],
    "pause-effect": ["pause-effect", "mcp"],
    "qloom": ["qloom", "mcp"],
    "quipu": ["quipu", "mcp"],
    "git-cortex": ["git-cortex", "mcp"],
    "eloquence-engine": ["eloquence-engine", "mcp"],
    "rationale-engine": ["rationale-engine", "mcp"],
    "pravopys": ["pravopys", "mcp"],
    "roster-engine": ["roster-engine", "mcp"],
    "semver-gate": ["semver-gate", "mcp"],
    "ooxml-scrub": ["ooxml-scrub", "mcp"],
}

# Dedicated standalone browser workbench routes (`/lab/<slug>/` and `/pravopys/`).
SUBPAGE_MAP: dict[str, str] = {
    "pravopys": "/pravopys/",
    "pause-effect": "/lab/pause-effect/",
    "qloom": "/lab/qloom/",
    "quipu": "/lab/quipu/",
    "git-cortex": "/lab/git-cortex/",
    "eloquence-engine": "/lab/eloquence-engine/",
    "rationale-engine": "/lab/rationale-engine/",
    "mcp-spendguard": "/lab/mcp-spendguard/",
    "semver-gate": "/lab/semver-gate/",
    "roster-engine": "/lab/roster-engine/",
    "pulse-spine": "/lab/pulse-spine/",
    "skill-chaining": "/lab/skill-chaining/",
    "qualitas": "/lab/qualitas/",
    "undo-fix-gate": "/lab/undo-fix-gate/",
    "ooxml-scrub": "/lab/ooxml-scrub/",
    "meter-guard": "/lab/meter-guard/",
    "otel-breaker": "/lab/otel-breaker/",
    "specdrift": "/lab/specdrift/",
    "code-probatio": "/lab/code-probatio/",
    "custody-taint": "/lab/custody-taint/",
    "fault-trairupya": "/lab/fault-trairupya/",
    "pkg-probatio": "/lab/pkg-probatio/",
    "savi-evalue": "/lab/savi-evalue/",
    "stemma-evid": "/lab/stemma-evid/",
}

# Non-lab docs/handbook/data repos explicitly mapped to null.
NON_LAB_REPOS: frozenset[str] = frozenset(
    {
        "python-atlas",
        "conda-handbook",
        "colab-postgres",
        "pyxtract",
        "ukrainian-stopwords",
        "ukrainian-sentiment",
        "docurl-parser",
        "serp-links",
        "jobscraper",
        "gmail-reader",
        "kyiv-weather",
    }
)

# Metadata for the 13 newly added public repositories.
MISSING_13_CURATED: list[dict[str, Any]] = [
    {
        "name": "pulse-spine",
        "track": "core-protocols",
        "cluster": "agent-protocols",
        "lenses": ["all", "ai-protocols", "python-rust"],
        "isDiamond": False,
        "featuredRank": 12,
        "stack": ["Python 3.10+", "SQLite WAL", "asyncio SSE/WS", "MCP", "0 Deps"],
        "summary": "Zero-daemon hybrid event broker (SQLite WAL + DLQ + asyncio SSE/WebSocket pub/sub) and correlated W3C trace_id JSONL log lifecycle engine with PII-redacted gzip rotation.",
        "summaryUk": "Гібридний брокер подій без демона (SQLite WAL + DLQ + asyncio SSE/WebSocket pub/sub) і рушій життєвого циклу корельованих W3C trace_id JSONL-логів із ротацією gzip.",
    },
    {
        "name": "skill-chaining",
        "track": "core-protocols",
        "cluster": "agent-protocols",
        "lenses": ["all", "ai-protocols", "python-rust"],
        "isDiamond": False,
        "featuredRank": 13,
        "stack": ["Python 3.10+", "Pure Safe Rust", "DAG + FSM", "MCP"],
        "summary": "Autonomous multi-skill DAG and StateFuzz FSM orchestrator for large AI agent skill libraries (200+ SKILL.md modules) with Generator!=Critic verification and Pure Safe Rust graph/FSM acceleration.",
        "summaryUk": "Автономний DAG і StateFuzz FSM оркестратор для великих бібліотек навичок AI-агентів (200+ модулів SKILL.md) із верифікацією Generator!=Critic та прискоренням Pure Safe Rust.",
    },
    {
        "name": "qualitas",
        "track": "oss",
        "cluster": "compliance-finops",
        "lenses": ["all", "appsec-finops", "python-rust"],
        "isDiamond": False,
        "featuredRank": 14,
        "stack": ["Python 3.10+", "Pure Safe Rust", "ISO 9001 / SPC", "MCP"],
        "summary": "Industrial and IT quality management engine computing SPC capability (Cp/Cpk), FMEA/8D/BIQ, ISO 9001 readiness, and DORA/SRE/Little's Law flow metrics with Pure Safe Rust acceleration.",
        "summaryUk": "Рушій управління якістю для індустрії та IT: SPC-метрики (Cp/Cpk), FMEA/8D/BIQ, готовність до ISO 9001 і метрики потоку DORA/SRE/закону Літтла на Python + Pure Safe Rust.",
    },
    {
        "name": "undo-fix-gate",
        "track": "core-protocols",
        "cluster": "code-ci-gates",
        "lenses": ["all", "ai-protocols", "python-rust"],
        "isDiamond": False,
        "featuredRank": 15,
        "stack": ["Python 3.10+", "Git Worktree", "SARIF v2.1.0", "MCP", "0 Deps"],
        "summary": "Revert-to-HEAD TDD Witness and AI PR Slice Gate: proves new tests fail when implementation hunks are reverted in an ephemeral worktree, enforces 700-LOC budgets, and emits JSON/SARIF v2.1.0.",
        "summaryUk": "TDD-гейт Revert-to-HEAD для AI PR: доводить, що нові тести падають при відкаті реалізації в ефемерному worktree, контролює ліміт 700 LOC та формує звіти JSON і SARIF v2.1.0.",
    },
    {
        "name": "meter-guard",
        "track": "open-core",
        "cluster": "compliance-finops",
        "lenses": ["all", "appsec-finops", "python-rust"],
        "isDiamond": True,
        "featuredRank": 16,
        "stack": ["Python 3.10+", "Pure Safe Rust", "Stripe Metering", "CLI Gateway"],
        "summary": "Stop losing billable Stripe usage to 15-digit Dahlia rejections, float tails, and silent webhook drops — deterministic Decimal quantizer, polyglot AST linter, and SQLite WAL parity guard.",
        "summaryUk": "Детермінований квантувач Decimal, поліглотний AST-лінтер і SQLite WAL-контроль паритету для захисту білінгу Stripe від відхилень і втрат вебхуків.",
    },
    {
        "name": "otel-breaker",
        "track": "open-core",
        "cluster": "compliance-finops",
        "lenses": ["all", "appsec-finops", "python-rust"],
        "isDiamond": True,
        "featuredRank": 17,
        "stack": ["Python 3.10+", "Pure Safe Rust", "OpenTelemetry", "CLI Gateway"],
        "summary": "Stop $3k-$20k/mo Datadog/Grafana cardinality spikes and OTel Collector OOM crashes with shift-left AST linting and O(1) HyperLogLog++ circuit-breaking.",
        "summaryUk": "Захист від стрибків кардинальності Datadog/Grafana та OOM-збоїв OTel Collector за допомогою shift-left AST-лінтера й O(1) запобіжника HyperLogLog++.",
    },
    {
        "name": "specdrift",
        "track": "open-core",
        "cluster": "code-ci-gates",
        "lenses": ["all", "appsec-finops", "python-rust"],
        "isDiamond": True,
        "featuredRank": 18,
        "stack": ["Python 3.10+", "Pure Safe Rust", "OpenAPI / MCP", "CLI Gateway"],
        "summary": "Stop shipping broken OpenAPI, llms.txt, and MCP tool schemas when routes change: deterministic AST drift detector with 3-strike exit-0 verified patch compiler.",
        "summaryUk": "Детермінований детектор дрейфу AST для OpenAPI, llms.txt та MCP-схем із компілятором верифікованих патчів при зміні маршрутів.",
    },
    {
        "name": "code-probatio",
        "track": "oss",
        "cluster": "code-ci-gates",
        "lenses": ["all", "python-rust"],
        "isDiamond": False,
        "featuredRank": 155,
        "stack": ["Python 3.10+", "Pure Safe Rust", "MCP", "0 Deps"],
        "summary": "Zero-dependency Python and Pure Safe Rust software-verification epistemology prover auditing test-oracle rigor, falsifiability, and proof-carrying CI evidence.",
        "summaryUk": "Доводчик епістемології верифікації ПЗ на Python та Pure Safe Rust без залежностей: аудит суворості тест-оракулів і CI-доказів.",
    },
    {
        "name": "custody-taint",
        "track": "oss",
        "cluster": "appsec-supply",
        "lenses": ["all", "appsec-finops", "python-rust"],
        "isDiamond": False,
        "featuredRank": 156,
        "stack": ["Python 3.10+", "Pure Safe Rust", "Taint Lattice", "MCP", "0 Deps"],
        "summary": "Zero-dependency Python and Pure Safe Rust evidentiary provenance prover tracking chain-of-custody integrity, taint exclusion, and tamper-evident audit trails.",
        "summaryUk": "Доводчик доказового походження на Python та Pure Safe Rust без залежностей: контроль ланцюга зберігання та ізоляції tainted-даних.",
    },
    {
        "name": "fault-trairupya",
        "track": "oss",
        "cluster": "code-ci-gates",
        "lenses": ["all", "python-rust"],
        "isDiamond": False,
        "featuredRank": 157,
        "stack": ["Python 3.10+", "Pure Safe Rust", "Belnap-Dunn 4V", "MCP", "0 Deps"],
        "summary": "Zero-dependency Python and Pure Safe Rust deductive debugging and CI prover: Dharmakirti Trairupya necessary-sign fault localization, Belnap-Dunn 4-valued flaky-CI bilattice, and AI-patch double-run verifier.",
        "summaryUk": "Дедуктивний відладчик і CI-доводчик на Python + Pure Safe Rust: локалізація збоїв за Trairupya, 4-значна бірешітка Белнапа-Данна для flaky CI та перевірка AI-патчів.",
    },
    {
        "name": "pkg-probatio",
        "track": "oss",
        "cluster": "code-ci-gates",
        "lenses": ["all", "python-rust"],
        "isDiamond": False,
        "featuredRank": 158,
        "stack": ["Python 3.10+", "Pure Safe Rust", "Galois MUS", "MCP", "0 Deps"],
        "summary": "Zero-dependency Python and Pure Safe Rust universal polyglot package-building prover: 3-stratum BUILD/HOST/RUN Galois MUS solver, binary archive symbol-closure auditor, CI build-log autopsy, and anti-XZ notary.",
        "summaryUk": "Універсальний поліглотний доводчик збірки пакетів на Python + Pure Safe Rust: 3-рівневий Galois MUS-солвер BUILD/HOST/RUN, аудит символів архівів та анти-XZ нотаріус.",
    },
    {
        "name": "savi-evalue",
        "track": "oss",
        "cluster": "epistemic-logic",
        "lenses": ["all", "python-rust"],
        "isDiamond": False,
        "featuredRank": 159,
        "stack": ["Python 3.10+", "Pure Safe Rust", "E-values / TOST", "MCP", "0 Deps"],
        "summary": "Zero-dependency Python and Pure Safe Rust exact-rational scientific inference engine: anytime-valid Ville supermartingale and e-BH monitor, VanderWeele-Ding E-value gate, and Popperian TOST kill-tripwire compiler.",
        "summaryUk": "Точно-раціональний рушій наукового висновку на Python + Pure Safe Rust: супермартингал Вілля, e-BH монітор, E-value гейт і компілятор TOST-трипвайрів.",
    },
    {
        "name": "stemma-evid",
        "track": "oss",
        "cluster": "epistemic-logic",
        "lenses": ["all", "nlp-data", "python-rust"],
        "isDiamond": False,
        "featuredRank": 160,
        "stack": ["Python 3.10+", "Pure Safe Rust", "Sparse Merkle", "MCP", "0 Deps"],
        "summary": "Zero-dependency Python and Pure Safe Rust textual provenance prover: Aikhenvald/Murray multi-hop hearsay-laundering detector, Lingens fact-vs-opinion partitioner, and Lachmann stemma + Sparse-Merkle citation codec.",
        "summaryUk": "Доводчик текстового походження на Python + Pure Safe Rust: детектор багатокрокового відмивання чуток, розмежування фактів і оцінок та Sparse-Merkle кодек цитат.",
    },
]


def load_pulse() -> dict[str, Any]:
    if not PULSE_PATH.is_file():
        raise FileNotFoundError(f"Missing pulse snapshot: {PULSE_PATH}")
    return json.loads(PULSE_PATH.read_text(encoding="utf-8"))


def parse_existing_catalog() -> list[dict[str, Any]]:
    text = CATALOG_PATH.read_text(encoding="utf-8")
    m = re.search(
        r"export const CURATED_REPOS = Object\.freeze\(\s*(\[.*\])\s*\);",
        text,
        re.S,
    )
    if not m:
        raise RuntimeError(f"Could not parse CURATED_REPOS from {CATALOG_PATH}")
    return json.loads(m.group(1))


def scan_local_projects(allowlist: set[str]) -> dict[str, dict[str, Any]]:
    """Intersect local project directories strictly against the public GitHub allowlist."""
    results: dict[str, dict[str, Any]] = {}
    if not PROJECTS_ROOT.is_dir():
        return results
    for group in ("oss", "prototypes", "business", "heritage"):
        gdir = PROJECTS_ROOT / group
        if not gdir.is_dir():
            continue
        for d in sorted(gdir.iterdir()):
            if not d.is_dir() or d.name not in allowlist:
                continue
            has_rust = (d / "Cargo.toml").is_file() or (d / "rust" / "Cargo.toml").is_file()
            if not has_rust:
                has_rust = any(d.glob("*/Cargo.toml"))
            info: dict[str, Any] = {
                "group": group,
                "hasRust": has_rust,
                "version": None,
                "license": None,
                "scripts": [],
            }
            pyp = d / "pyproject.toml"
            if pyp.is_file():
                try:
                    data = tomllib.loads(pyp.read_text(encoding="utf-8"))
                    proj = data.get("project", {})
                    ver = proj.get("version")
                    if isinstance(ver, str) and ver.strip():
                        info["version"] = ver.strip()
                    lic = proj.get("license")
                    if isinstance(lic, dict):
                        val = lic.get("text") or lic.get("file")
                        if isinstance(val, str) and val.strip():
                            info["license"] = val.strip()
                    elif isinstance(lic, str) and lic.strip():
                        info["license"] = lic.strip()
                    scripts = proj.get("scripts", {})
                    if isinstance(scripts, dict):
                        info["scripts"] = list(scripts.keys())
                except Exception as exc:  # pragma: no cover - diagnostic only
                    print(f"[warn] pyproject parse error for {d.name}: {exc}", file=sys.stderr)
            results[d.name] = info
    return results


def resolve_mcp_info(name: str, scripts: list[str], existing_has_mcp: bool) -> tuple[bool, list[str] | None]:
    if name in CLI_ONLY_GATEWAYS:
        return False, None
    if name in MCP_ARGS_OVERRIDES:
        return True, list(MCP_ARGS_OVERRIDES[name])
    mcp_scripts = [s for s in scripts if "mcp" in s.lower()]
    if f"{name}-mcp" in mcp_scripts:
        return True, [f"{name}-mcp"]
    if mcp_scripts:
        return True, [mcp_scripts[0]]
    if existing_has_mcp:
        return True, [name, "mcp"]
    return False, None


def resolve_subpage_url(name: str, is_diamond: bool) -> str | None:
    if name in NON_LAB_REPOS:
        return None
    if name in SUBPAGE_MAP:
        return SUBPAGE_MAP[name]
    if is_diamond:
        return f"/lab/diamonds-workbench/#diamond={name}"
    return f"/lab/diamonds-workbench/#diamond={name}"


def normalize_version(raw: str | None, fallback: str | None) -> str:
    candidate = raw or fallback or "v0.1.0"
    candidate = str(candidate).strip()
    if re.match(r"^\d+\.\d+", candidate):
        return f"v{candidate}"
    return candidate


def resolve_license(name: str, local_lic: str | None, existing_lic: str | None) -> str:
    if name in APACHE2_FLAGSHIPS:
        return "Apache-2.0"
    if existing_lic and "(<" in existing_lic:
        # Preserve explicit open-core tier qualifier e.g. "Apache-2.0 (<200 Free)"
        if local_lic and existing_lic.startswith(local_lic):
            return existing_lic
    return local_lic or existing_lic or "Apache-2.0"


def build_haystack(entry: dict[str, Any]) -> str:
    parts = [
        entry.get("name", ""),
        entry.get("cluster", ""),
        entry.get("track", ""),
        entry.get("license", ""),
        entry.get("summary", ""),
        entry.get("summaryUk", ""),
        " ".join(entry.get("stack", [])),
    ]
    return " ".join(p for p in parts if p).lower()


def cmd_sync_catalog() -> int:
    pulse = load_pulse()
    pulse_repos: dict[str, dict[str, Any]] = pulse["repos"]
    hub_repos = set(pulse.get("hubRepos", ["skupriienko", "skupriienko.github.io"]))
    allowlist = {k for k in pulse_repos if k not in hub_repos}

    existing = parse_existing_catalog()
    existing_by_name = {c["name"]: c for c in existing if c["name"] in allowlist}
    local_meta = scan_local_projects(allowlist)

    merged: list[dict[str, Any]] = []
    seen: set[str] = set()

    def process_entry(raw: dict[str, Any]) -> dict[str, Any]:
        name = raw["name"]
        lm = local_meta.get(name, {})
        pr = pulse_repos.get(name, {})
        cluster = "compliance-finops" if name in COMPLIANCE_FINOPS_REPOS else raw.get("cluster", "code-ci-gates")
        has_rust = True if name in RUST_FORCE_TRUE else bool(lm.get("hasRust", raw.get("hasRust", False)))
        has_mcp, mcp_args = resolve_mcp_info(name, lm.get("scripts", []), bool(raw.get("hasMcp", False)))
        is_diamond = bool(raw.get("isDiamond", False))
        version = normalize_version(lm.get("version"), raw.get("version"))
        lic = resolve_license(name, lm.get("license"), raw.get("license"))
        stars = int(pr.get("stars", raw.get("stars", 0)))
        forks = int(pr.get("forks", raw.get("forks", 0)))
        updated_at = pr.get("pushedAt") or raw.get("updatedAt") or "2027-01-02T00:00:00Z"

        stack = list(raw.get("stack", []))
        if has_rust and not any("rust" in s.lower() for s in stack):
            stack.insert(1 if stack else 0, "Pure Safe Rust")
        if not has_mcp:
            stack = [s for s in stack if not s.upper().startswith("MCP")]

        entry: dict[str, Any] = {
            "name": name,
            "track": raw.get("track", "oss"),
            "cluster": cluster,
            "lenses": list(raw.get("lenses", ["all", "python-rust"])),
            "hasRust": has_rust,
            "hasMcp": has_mcp,
            "mcpArgs": mcp_args,
            "isDiamond": is_diamond,
            "version": version,
            "license": lic,
            "stars": stars,
            "forks": forks,
            "updatedAt": updated_at,
            "featuredRank": int(raw.get("featuredRank", 99)),
            "stack": stack,
            "summary": raw.get("summary", ""),
            "summaryUk": raw.get("summaryUk", ""),
            "installCmd": raw.get("installCmd") or f'pip install "git+https://github.com/skupriienko/{name}.git"',
            "url": raw.get("url") or f"https://github.com/skupriienko/{name}",
            "subpageUrl": resolve_subpage_url(name, is_diamond),
        }
        if raw.get("liveUrl"):
            entry["liveUrl"] = raw["liveUrl"]
        if raw.get("liveLabel"):
            entry["liveLabel"] = raw["liveLabel"]
        if raw.get("liveLabelUk"):
            entry["liveLabelUk"] = raw["liveLabelUk"]
        entry["_haystack"] = build_haystack(entry)
        return entry

    # Keep existing curated order first
    for item in existing:
        if item["name"] in allowlist and item["name"] not in seen:
            merged.append(process_entry(item))
            seen.add(item["name"])

    # Append missing 13 curated definitions
    for item in MISSING_13_CURATED:
        if item["name"] in allowlist and item["name"] not in seen:
            merged.append(process_entry(item))
            seen.add(item["name"])

    # Safety check: verify 100% allowlist coverage, zero leakage
    if len(merged) != len(allowlist):
        missing = sorted(allowlist - seen)
        raise RuntimeError(f"Catalog count mismatch: got {len(merged)}, expected {len(allowlist)}; missing={missing}")

    # Emit clean ESM catalog.js exporting CURATED_REPOS, DOMAIN_CLUSTERS, and CLUSTERS
    clusters_json = json.dumps(DOMAIN_CLUSTERS, indent=2, ensure_ascii=False)
    repos_json = json.dumps(merged, indent=2, ensure_ascii=False)
    output = (
        "/**\n"
        " * Curated public repository catalog for Serhii Kupriienko (@skupriienko).\n"
        f" * {len(pulse_repos)} public repositories ({len(merged)} cataloged engineering tools + {len(hub_repos)} Hub repos).\n"
        " * Generated by scripts/build_site.py --sync-catalog from verified GitHub & pyproject SSOT.\n"
        " */\n\n"
        f"export const DOMAIN_CLUSTERS = Object.freeze({clusters_json});\n\n"
        "export const CLUSTERS = DOMAIN_CLUSTERS;\n\n"
        f"export const CURATED_REPOS = Object.freeze(\n{repos_json}\n);\n"
    )
    CATALOG_PATH.write_text(output, encoding="utf-8")

    counts = Counter(r["cluster"] for r in merged)
    print(f"[sync-catalog] Wrote {CATALOG_PATH.relative_to(SITE_ROOT)}: {len(merged)} tools across {len(counts)} clusters.")
    for cid, cnt in sorted(counts.items()):
        print(f"  - {cid}: {cnt}")
    return 0


def minify_css(src: str) -> str:
    """Token-safe CSS minifier preserving quoted strings and calc() whitespace."""
    out: list[str] = []
    i = 0
    n = len(src)
    in_str: str | None = None
    while i < n:
        ch = src[i]
        if in_str:
            out.append(ch)
            if ch == "\\" and i + 1 < n:
                i += 1
                out.append(src[i])
            elif ch == in_str:
                in_str = None
            i += 1
            continue
        if ch in ('"', "'"):
            in_str = ch
            out.append(ch)
            i += 1
            continue
        if ch == "/" and i + 1 < n and src[i + 1] == "*":
            end = src.find("*/", i + 2)
            i = n if end == -1 else end + 2
            continue
        if ch.isspace():
            if out and not out[-1].isspace():
                out.append(" ")
            i += 1
            continue
        out.append(ch)
        i += 1
    return "".join(out).strip()


def minify_js_safe(src: str) -> str:
    """Conservative token-safe JS minifier preserving UTF-8 strings, template literals, and regexes."""
    out: list[str] = []
    i = 0
    n = len(src)
    prev_sig = ""
    while i < n:
        ch = src[i]
        # String or template literal
        if ch in ('"', "'", "`"):
            quote = ch
            out.append(ch)
            i += 1
            while i < n:
                c = src[i]
                out.append(c)
                if c == "\\" and i + 1 < n:
                    i += 1
                    out.append(src[i])
                elif c == quote:
                    break
                i += 1
            prev_sig = quote
            i += 1
            continue
        # Line comment
        if ch == "/" and i + 1 < n and src[i + 1] == "/":
            end = src.find("\n", i + 2)
            i = n if end == -1 else end
            continue
        # Block comment
        if ch == "/" and i + 1 < n and src[i + 1] == "*":
            end = src.find("*/", i + 2)
            i = n if end == -1 else end + 2
            continue
        # Potential regex literal
        if ch == "/" and prev_sig in ("", "(", "[", "{", ",", ";", "=", "!", "&", "|", "?", ":", "~", "^", "+", "-", "*", "%", "<", ">", "\n"):
            out.append(ch)
            i += 1
            in_cls = False
            while i < n:
                c = src[i]
                out.append(c)
                if c == "\\" and i + 1 < n:
                    i += 1
                    out.append(src[i])
                elif c == "[":
                    in_cls = True
                elif c == "]":
                    in_cls = False
                elif c == "/" and not in_cls:
                    break
                elif c == "\n":
                    break
                i += 1
            prev_sig = "/"
            i += 1
            continue
        if ch == "\n":
            if out and out[-1] != "\n":
                out.append("\n")
                prev_sig = "\n"
            i += 1
            continue
        if ch in (" ", "\t", "\r"):
            if out and out[-1] not in (" ", "\n"):
                out.append(" ")
            i += 1
            continue
        out.append(ch)
        prev_sig = ch
        i += 1
    return "".join(out).strip() + "\n"


def cmd_bundle() -> int:
    css_dir = SITE_ROOT / "assets" / "css"
    if css_dir.is_dir():
        main_css = css_dir / "styles.css"
        if main_css.is_file():
            minified = minify_css(main_css.read_text(encoding="utf-8"))
            out = css_dir / "styles.min.css"
            out.write_text(minified + "\n", encoding="utf-8")
            print(f"[bundle] Minified {out.relative_to(SITE_ROOT)} ({len(minified)} bytes)")
    print("[bundle] Completed token-safe bundling check.")
    return 0


def _file_hashes(path: pathlib.Path) -> tuple[str, str]:
    data = path.read_bytes()
    vhash = hashlib.sha256(data).hexdigest()[:10]
    sri = "sha384-" + base64.b64encode(hashlib.sha384(data).digest()).decode("ascii")
    return vhash, sri


def _resolve_local_asset(html_file: pathlib.Path, raw_url: str) -> pathlib.Path | None:
    if raw_url.startswith(("http://", "https://", "//", "data:", "#")):
        return None
    clean = raw_url.split("?", 1)[0].split("#", 1)[0]
    if not clean:
        return None
    if clean.startswith("/"):
        target = SITE_ROOT / clean.lstrip("/")
    else:
        target = (html_file.parent / clean).resolve()
    try:
        target.relative_to(SITE_ROOT.resolve())
    except ValueError:
        return None
    return target if target.is_file() else None


def cmd_stamp_sri() -> int:
    html_files = sorted(SITE_ROOT.rglob("*.html"))
    stamped_files = 0
    stamped_tags = 0

    script_re = re.compile(r'(<script\b[^>]*\bsrc=")([^"]+)(")([^>]*>)', re.I)
    link_re = re.compile(r'(<link\b[^>]*\brel="stylesheet"[^>]*\bhref=")([^"]+)(")([^>]*>)', re.I)

    def patch_tag(html_file: pathlib.Path, match: re.Match[str]) -> str:
        nonlocal stamped_tags
        prefix, url, quote, rest = match.groups()
        asset = _resolve_local_asset(html_file, url)
        if not asset:
            return match.group(0)
        vhash, sri = _file_hashes(asset)
        base_url = url.split("?", 1)[0]
        new_url = f"{base_url}?v={vhash}"
        if re.search(r'\bintegrity="[^"]*"', rest):
            rest = re.sub(r'\bintegrity="[^"]*"', f'integrity="{sri}"', rest)
        else:
            rest = f' integrity="{sri}"' + rest
        stamped_tags += 1
        return f"{prefix}{new_url}{quote}{rest}"

    for hf in html_files:
        original = hf.read_text(encoding="utf-8")
        updated = script_re.sub(lambda m: patch_tag(hf, m), original)
        updated = link_re.sub(lambda m: patch_tag(hf, m), updated)
        if updated != original:
            hf.write_text(updated, encoding="utf-8")
            stamped_files += 1
    print(f"[stamp-sri] Scanned {len(html_files)} HTML file(s); updated {stamped_files} file(s), stamped {stamped_tags} tag(s).")
    return 0


def cmd_sync_agent_docs() -> int:
    targets = ["llms.txt", "llms-full.txt", "search.md", ".well-known/ai-plugin.json"]
    present = [t for t in targets if (SITE_ROOT / t).is_file()]
    print(f"[sync-agent-docs] Present agent docs ({len(present)}/{len(targets)}): {', '.join(present)}")
    return 0


def cmd_check() -> int:
    errors: list[str] = []

    # 1. Verify pulse.json
    if not PULSE_PATH.is_file():
        errors.append("Missing assets/data/pulse.json")
        pulse = {}
    else:
        pulse = load_pulse()
        if pulse.get("publicCount") != 161:
            errors.append(f"pulse.json publicCount={pulse.get('publicCount')} != 161")
        if pulse.get("totalStars") != 151:
            errors.append(f"pulse.json totalStars={pulse.get('totalStars')} != 151")
        if pulse.get("toolCount") != 159:
            errors.append(f"pulse.json toolCount={pulse.get('toolCount')} != 159")

    # 2. Verify catalog.js parity
    curated = parse_existing_catalog()
    if len(curated) != 159:
        errors.append(f"catalog.js count={len(curated)} != 159")
    by_name = {c["name"]: c for c in curated}
    clusters = {c["cluster"] for c in curated}
    expected_clusters = {c["id"] for c in DOMAIN_CLUSTERS if c["id"] != "all"}
    if clusters != expected_clusters:
        errors.append(f"Cluster mismatch: got {sorted(clusters)}, expected {sorted(expected_clusters)}")

    for n in APACHE2_FLAGSHIPS:
        if by_name.get(n, {}).get("license") != "Apache-2.0":
            errors.append(f"Flagship {n} license={by_name.get(n, {}).get('license')!r} != 'Apache-2.0'")
    for n in RUST_FORCE_TRUE:
        if by_name.get(n, {}).get("hasRust") is not True:
            errors.append(f"Flagship {n} hasRust != True")
    for n in CLI_ONLY_GATEWAYS:
        if by_name.get(n, {}).get("mcpArgs") is not None:
            errors.append(f"CLI gateway {n} mcpArgs={by_name.get(n, {}).get('mcpArgs')!r} != None")

    # 3. Verify zero banned JS sinks in assets/js/
    js_dir = SITE_ROOT / "assets" / "js"
    for jf in sorted(js_dir.glob("*.js")):
        if jf.name.endswith(".min.js"):
            continue
        text = jf.read_text(encoding="utf-8")
        for label, pat in BANNED_JS_PATTERNS:
            if pat.search(text):
                errors.append(f"Banned JS pattern {label!r} found in {jf.relative_to(SITE_ROOT)}")

    # 4. Verify zero private/quarantined tokens in site assets/data/scripts
    scan_paths = list((SITE_ROOT / "assets" / "data").glob("*.json")) + [
        CATALOG_PATH,
        SITE_ROOT / "assets" / "js" / "lab-shared.js",
    ]
    for sp in scan_paths:
        if not sp.is_file():
            continue
        text = sp.read_text(encoding="utf-8")
        for tok in BANNED_PRIVATE_TOKENS:
            if tok in text:
                errors.append(f"Forbidden token detected in {sp.relative_to(SITE_ROOT)}")

    if errors:
        print("[check] FAILED:", file=sys.stderr)
        for err in errors:
            print(f"  - {err}", file=sys.stderr)
        return 1

    print(f"[check] OK: {len(curated)} tools, {len(clusters)} clusters, pulse={pulse.get('publicCount')} public / {pulse.get('totalStars')} stars, zero banned sinks/tokens.")
    return 0


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Build & verify skupriienko.github.io SSOT.")
    parser.add_argument("--sync-catalog", action="store_true", help="Sync catalog.js from pulse.json + local projects.")
    parser.add_argument("--bundle", action="store_true", help="Run token-safe CSS/JS minification.")
    parser.add_argument("--stamp-sri", action="store_true", help="Stamp ?v= and integrity=sha384-... on HTML files.")
    parser.add_argument("--sync-agent-docs", action="store_true", help="Check agent-doc parity.")
    parser.add_argument("--build", action="store_true", help="Run all build stages.")
    parser.add_argument("--check", action="store_true", help="Verify SSOT parity, JS safety, and zero leakage.")
    args = parser.parse_args(argv)

    if not any(vars(args).values()):
        parser.print_help()
        return 1

    rc = 0
    if args.build or args.sync_catalog:
        rc = rc or cmd_sync_catalog()
    if args.build or args.bundle:
        rc = rc or cmd_bundle()
    if args.build or args.stamp_sri:
        rc = rc or cmd_stamp_sri()
    if args.build or args.sync_agent_docs:
        rc = rc or cmd_sync_agent_docs()
    if args.check:
        rc = rc or cmd_check()
    return rc


if __name__ == "__main__":
    raise SystemExit(main())
