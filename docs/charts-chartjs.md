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
| `ChartColumn` | `bar` (vertical, grouped) | `40:152` |
| `ChartBar` | `bar` + `indexAxis: "y"` (stacked value + muted track) | `40:187` |
| `ChartLine` | `line` | Optional (not on `41:318`) |

Code Connect helpers: `figma/ChartColumn.figma.ts`, `figma/ChartBar.figma.ts`.

## RTL

- Shell title/legend follow `dir`
- Column/Line: `scales.x.reverse` when Arabic
- Bar: `scales.x.reverse` so fills grow from inline-start; category labels stay top-to-bottom

## Demo / QA

- `/qa-charts?theme=light|dark&locale=en|ar`
- Capture: `scripts/capture-qa-charts.mjs`
- Screenshots: store `media/implement-ds/charts/`
