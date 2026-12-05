# Charts — chart3dcn (chart3d/cn)

Figma: [Charts `41:318`](https://www.figma.com/design/yw5Yit1ljqnVWiWWjDAAlJ/Starter-Monorepo-Design-System?node-id=41-318)  
Repo: `starter-monoropo` · Package: `@starter-monoropo/ui`

## Library choice

| Candidate | Verdict |
|-----------|---------|
| **`chart3dcn` @1.2.0** (brand **chart3d/cn**, built on `d3-3d`) | **Chosen.** Maintained React 19 + Tailwind 4 + shadcn `ChartConfig` API; SVG/canvas renderers; `BarChart3D` / `LineChart3D` / `DonutChart3D` / etc. |
| npm `chart3d` @0.0.6 (`dist/chart3d.js`, Three.js) | Rejected. Ships `chart3d.js` by name but only exposes a stub `Test`/`BasicScene` — no series chart API despite README claims. |

Install (UI package): `pnpm add chart3dcn` → dependency of `@starter-monoropo/ui`.  
Tailwind `@source` includes `chart3dcn/dist` from `packages/ui` and `apps/web`.

## Tokens

CSS vars (light + dark flip with semantic roles):

- `--ui-chart-1` … `--ui-chart-5` → primary / info / success / warning / secondary
- Bare aliases for chart3dcn: `--chart-1`…`--chart-5`, `--background`, `--foreground`, `--muted`, `--muted-foreground`, `--border`

## Wrappers (`packages/ui`)

| Component | Path | Engine | Figma |
|-----------|------|--------|-------|
| `ChartShell` | `organisms/chart-shell.tsx` | Card chrome | Charts card |
| `ChartColumn` | `organisms/chart-column.tsx` | chart3dcn `BarChart3D` | `40:152` |
| `ChartBar` | `organisms/chart-bar.tsx` | **2D CSS fallback** | `40:187` |
| `ChartLine` | `organisms/chart-line.tsx` | chart3dcn `LineChart3D` | Optional (Tour ChartLine; not on `41:318`) |

Code Connect helpers only: `figma/ChartColumn.figma.ts`, `figma/ChartBar.figma.ts`.  
Bridge ids: `ChartsSection` `41:318`, `ChartColumn` `40:152`, `ChartBar` `40:187`.

## Figma coverage vs library

| Figma type on Charts board | Support |
|----------------------------|---------|
| ChartColumn | Supported via `BarChart3D` (3D columns; near-flat default camera) |
| ChartBar (horizontal ranked tracks) | **2D fallback** — chart3dcn has no horizontal progress-bar chart |

Tour DS extras (not on `41:318`): ChartLine → `LineChart3D`; ChartPie/Donut → `DonutChart3D` (not wrapped yet); ChartSparkline → needs 2D sparkline (no chart3dcn sparkline).

## Demo / QA

- Route: `apps/web/src/app/qa-charts` → `/qa-charts?theme=light|dark&locale=en|ar`
- Capture helper: `scripts/capture-qa-charts.mjs` (needs Playwright when run)
- Screenshots: store `media/implement-ds/charts/` (`figma-*`, `impl-*` light/dark × en/ar)

## RTL

- Shell title/legend use document `dir` / `locale` props.
- ChartBar fills from inline-start (CSS `%` width on logical flow).
- 3D axis tick order is library-owned; Arabic titles/labels swap via `titleAr` / `labelAr`.
