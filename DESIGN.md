# Design System — Elevated Warm Editorial

## 1. Visual Theme & Aesthetic Philosophy
The **Elevated Warm Editorial** design system pairs printed scholarly clarity with deterministic engineering telemetry. Default light mode uses **Warm Paper** (`#F6F4EF`) with crisp **Surface** cards (`#FFFFFF`) and restrained clay/forest semantic accents. Secondary dark mode shifts to **Warm Charcoal** (`#151412`) without pure black glare.

- Zero external font CDNs, zero analytics, zero runtime CSS frameworks.
- Editorial typography establishes authority; monospace `tabular-nums` grounds every metric, digest, and receipt.
- Native HTML5 primitives (`<dialog>`, `<details name="...">`, `<progress>`) replace heavyweight JS widgets.

## 2. Color Palette & Semantic Tokens

| Token | Light Mode (Warm Paper) | Dark Mode (Warm Charcoal) | Usage |
| :--- | :--- | :--- | :--- |
| `--ground` | `#F6F4EF` | `#151412` | Page canvas |
| `--ground-header` | `#FAF9F5` | `#151412` | Header & footer shell |
| `--surface` | `#FFFFFF` | `#1E1D1A` | Primary card & workbench surface |
| `--surface-2` | `#EFECE5` | `#262420` | Segmented controls, tags, sidebar |
| `--code-bg` | `#F3EFE6` | `#171613` | Receipts, terminal output, textareas |
| `--ink` | `#141413` | `#ECE9E2` | Primary headings and body copy |
| `--ink-2` | `#4E4C47` | `#B9B5AB` | Secondary prose & descriptions |
| `--ink-3` | `#6A675F` | `#9D988E` | Muted labels, hints, captions |
| `--line` / `--line-2` | `#E1DDD3` / `#CFC9BC` | `#33312B` / `#46433B` | Hairlines and control borders |
| `--clay-btn` | `#A8401F` | `#C96F51` | Focus rings, accent outlines, CTAs |
| `--live` | `#2F7350` | `#58B884` | Verified gates, CSP posture, live badges |
| `--alert` | `#A9273E` | `#F47A8D` | Blocked payloads, collision hazards |
| `--cert-ink` | `#3E3A6E` | `#C9C6EB` | Community / certification highlights |

All interactive foreground/background pairs meet **WCAG 2.2 AA** contrast (`>= 4.5:1` for normal text, `>= 3:1` for large headings and UI chrome).

## 3. Typography & Font Loading

- **Display / Editorial Serif (`--serif`)**: `"Iowan Old Style", "Palatino Linotype", Georgia, serif` — zero-network system serif stack with crisp high-resolution metrics.
- **UI Sans (`--sans`)**: `"IBM Plex Sans", "IBM Plex Fallback", ui-sans-serif, system-ui, sans-serif` — self-hosted `.woff2` (`400`, `500`, `600`, `700`) paired with metric-matched `"IBM Plex Fallback"` for zero font-swap CLS.
- **Monospace (`--mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace` — self-hosted `.woff2` (`400`, `600`).
- **Numeric Rhythm**: `font-variant-numeric: tabular-nums` is enforced on `.star-pill`, `.badge-mono`, `.metric-value`, `.mono-stat`, `.kpi-val`, and `.lab-receipt-hash`.
- Unused `Unbounded` font subsets (5 `.woff2` files, 11 `@font-face` blocks) were removed to cut font payload and preload latency.

## 4. Layout, Spacing & Modern CSS Primitives

- Container max width: `1120px` with `20px` horizontal padding (`14px` below `420px`).
- Elevation: `--shadow` for resting cards, `--shadow-lg` for hovered cards, drawers, and `<dialog>` modals.
- Radii: `--radius-sm` (`8px`), `--radius-md` (`12px`), `--radius-lg` (`16px`), pill controls (`999px`).
- **Cross-Document View Transitions**: `@view-transition { navigation: auto; }` enabled for smooth navigation across `/`, `/lab/`, `/pravopys/`, and `/lab/<slug>/` (disabled automatically under `prefers-reduced-motion: reduce`).
- **Container Queries**: `.engine-card` and `.bento-card` use `container-type: inline-size` with `@container` adjustments where appropriate.
- **Content Visibility**: Below-fold heavy sections (`#ecosystem`, `#skills-mind`, `#hire-me`, `#theses-media`) apply calibrated `content-visibility: auto` + `contain-intrinsic-size`. `#ai-lab` explicitly **omits** `content-visibility: auto` so its interactive workbench grid and inline quick-preview drawer paint immediately.

## 5. Components & Interaction Patterns

- **Homepage AI Lab Bento Grid (`.ai-lab-grid` / `.engine-card`)**: 6-cluster filterable grid of 23 standalone workbenches. Each card presents title, cluster/runtime badges (`Safe Rust`, `Stdio MCP`, `connect-src 'none'`), 1-line summary, **Quick Preview** button (updates the shared inline `.quick-preview-drawer`), and primary **Open Full Workbench →** link (`/lab/<slug>/`).
- **Receipts (`.lab-receipt`)**: Deterministic proof cards containing `.lab-receipt-head` (engine version + Copy Receipt button) and `.lab-receipt-hash` (`sha256:...` with `overflow-wrap: anywhere` and `tabular-nums`).
- **Native Disclosure & Modals**: Mobile navigation uses native `<details>`; Command Palette (`Ctrl+K` / `Cmd+K`) uses native `<dialog>` with `::backdrop`; accordions group with `<details name="...">`.

## 6. Accessibility & Mobile Zero-Overflow Contract

- Minimum touch target height: `44px` at `@media (max-width: 768px), (pointer: coarse)`.
- At `@media (max-width: 768px)`, `.site-header` switches to `position: static` to maximize readable viewport height and avoid sticky clipping.
- `overflow-wrap: anywhere` is applied to headings, hashes, badges, and URLs so `document.documentElement.scrollWidth <= window.innerWidth` holds at **`320px`**, **`360px`**, and **`390px`** viewports with zero horizontal overflow.
