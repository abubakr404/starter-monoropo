# Charts — Chart.js

Figma: [Charts `41:318`](https://www.figma.com/design/yw5Yit1ljqnVWiWWjDAAlJ/Starter-Monorepo-Design-System?node-id=41-318)  
Repo: `starter-monoropo` · Package: `@starter-monoropo/ui`  
Docs: [Chart.js](https://www.chartjs.org/docs/latest/)

## Library choice (corrected)

| Candidate | Verdict |
|-----------|---------|
| **`chart.js` + `react-chartjs-2`** | **Source of truth** (user correction). Official canvas charts; React wrappers in the UI package. |
| `chart3dcn` (chart3d/cn) | Removed. Earlier pass used it after misreading “chart3d.js”; no longer primary or present. |
| npm `chart3d` (`dist/chart3d.js`) | Still rejected — Three.js stub with no series API. |

Honest note: the first charts commit targeted “chart3d.js”; the user clarified the intended library is **Chart.js** (`https://www.chartjs.org/docs/latest/`).

## Tokens

- `--ui-chart-1` … `--ui-chart-5` → primary / info / success / warning / secondary (light + dark)
- Bare aliases for configs: `--chart-1`…`--chart-5`, `--background`, `--foreground`, `--muted`, `--muted-foreground`, `--border`
- Canvas paints resolve `var(...)` via `getComputedStyle` in `lib/chartjs.ts`

## Wrappers

| Component | Chart.js type | Figma |
|-----------|---------------|-------|
| `ChartShell` | Card chrome | Charts card |
| `ChartLegend` | Side/key swatches | `83:231` |
| `ChartColumn` | `bar` — **six alternating singles** (A/B colors), labels under each bar | `40:152` |
| `ChartBar` | HTML label above track + Chart.js horizontal stacked pill (`indexAxis: "y"`) | `40:187` |
| `ChartLine` | `line` | Optional (not on `41:318`) |
| `ChartPie` | `pie` + side legend (pct labels) | `83:169` |
| `ChartDonut` | `doughnut` + center label + side legend | `83:205` |
| `ChartSparkline` | compact `line` (primary / positive / negative) | `83:211` |

Code Connect helpers: `figma/ChartColumn.figma.ts`, `figma/ChartBar.figma.ts`, `figma/ChartPie.figma.ts`, `figma/ChartDonut.figma.ts`, `figma/ChartSparkline.figma.ts`.

## RTL

- Shell title/legend follow `dir`
- Column/Line: `scales.x.reverse` when Arabic
- Bar: HTML labels above tracks; fills grow from inline-start via `scales.x.reverse`
- Pie/Donut: `flex-row-reverse` + Eastern digits for % in Arabic tooltips/legend

## Dark mode

Canvas colors re-resolve when `html` class/dir changes (`useDocumentThemeKey`) so Series A (`--chart-1`) stays visible after theme flips.

## Demo / QA

- `/qa-charts?theme=light|dark&locale=en|ar` (includes pie / donut / sparkline)
- `/components` → Charts panel
- Capture: `scripts/capture-qa-charts.mjs` · more: `scripts/capture-qa-charts-more.mjs`
- Screenshots: store `media/implement-ds/charts/` (+ `charts-fix/`) · pie/donut/sparkline → `media/implement-ds/charts-more/`
