---
name: chart
title: Chart
type: ui
category: data
import: '#lib/components/ui/chart/index.js'
source: src/lib/registry/ui/chart/
underlying: [layerchart@2.17.2 Chart, Tooltip]
---

# Chart

## Overview

`Chart` is a thin Neo-Retro layer over LayerChart 2. It provides three things:

1. `Chart.Container`: a div that takes a `config` (labels, colors, icons per series), publishes it to
   LayerChart's children through context, and writes `--color-<key>` CSS variables (light and dark).
2. `Chart.Tooltip`: a LayerChart tooltip body styled with Neo-Retro borders, colors and the series
   labels and values from `config`.
3. Helpers: `getPayloadConfigFromPayload` and the `ChartConfig` type.

LayerChart does the drawing (`BarChart`, `LineChart`, `AreaChart`, `PieChart`, or the lower-level
`Chart` with marks). You import those from `layerchart` yourself.

Use it for dashboards and data views with Neo-Retro colors. Use LayerChart directly when you do not need
the config or the theme-aware variables.

## Install

`bun x shadcn-svelte@latest add chart`

npm dependencies: `layerchart@^2.17.2`. LayerChart declares `svelte ^5.57.0` as a peer dependency.
Registry dependencies: none.

## Quick start

```svelte
<script lang="ts">
  import * as Chart from '#lib/components/ui/chart/index.js';
  import { neoretroColors } from '#lib/utils.js';
  import { BarChart } from 'layerchart';

  const config = {
    desktop: { label: 'Desktop', color: neoretroColors.blue },
    mobile: { label: 'Mobile', color: neoretroColors.magenta },
  } satisfies Chart.ChartConfig;

  const data = [
    { month: 'Jan', desktop: 186, mobile: 80 },
    { month: 'Feb', desktop: 305, mobile: 200 },
    { month: 'Mar', desktop: 237, mobile: 120 },
  ];
</script>

<Chart.Container {config} class="h-75 aspect-auto w-full">
  <BarChart
    {data}
    x="month"
    axis="x"
    seriesLayout="group"
    legend
    series={[
      { key: 'desktop', label: config.desktop.label, color: config.desktop.color },
      { key: 'mobile', label: config.mobile.label, color: config.mobile.color },
    ]}
  >
    {#snippet tooltip()}
      <Chart.Tooltip color="white" indicator="dot" />
    {/snippet}
  </BarChart>
</Chart.Container>
```

## Anatomy

```text
Chart.Container            div[data-chart][data-slot="chart"]   (config, color vars)
└── LayerChart preset      BarChart | LineChart | AreaChart | PieChart  (layerchart)
    ├── tooltip snippet
    │   └── Chart.Tooltip  div (LayerChart Tooltip.Root with variant="none")
    └── marks, axes, legend (layerchart)
```

| Part      | Export names                          | Renders                                  | Required? |
| --------- | ------------------------------------- | ---------------------------------------- | --------- |
| Container | `ChartContainer`, `Container`, `Root` | `div` with `data-chart`                  | `config`  |
| Tooltip   | `ChartTooltip`, `Tooltip`             | `div` inside a LayerChart `Tooltip.Root` | `color`   |

The index exports `getPayloadConfigFromPayload`, the `ChartConfig` type, `ChartContainer` (also as `Root` and `Container`), and `ChartTooltip` (also as `Tooltip`).

Not exported from the index: `ChartStyle`, `setChartContext`, `useChart`, `THEMES`, and the `TooltipPayload` type.

## Neo-Retro API

### ChartConfig (type)

```ts
type ChartConfig = {
  [k in string]: { label?: string; icon?: Component } & (
    { color: string; theme?: never } | { color?: never; theme: Record<'light' | 'dark', string> }
  );
};
```

- One entry per series key. Use either `color` (one value for both themes) or `theme` (both `light` and `dark`).
- `label` is the display name in the legend and tooltip. `icon` is a Svelte component shown instead of the dot.
- Values are CSS colors; use `neoretroColors` from `#lib/utils.js` (`var(--color-blue)` etc.).

### getPayloadConfigFromPayload

`getPayloadConfigFromPayload(config: ChartConfig, payload: TooltipPayload, key: string)`: returns the config
entry for `payload.key`, falling back to `config[key]`. Use it in custom tooltip formatters.

### Container

| Prop       | Type                          | Default       | Required | Bindable | Notes                                                                                            |
| ---------- | ----------------------------- | ------------- | -------- | -------- | ------------------------------------------------------------------------------------------------ |
| `config`   | `ChartConfig`                 | none          | yes      | no       | Series labels, colors and icons. Published by context (getter, reactive).                        |
| `id`       | `string`                      | `$props.id()` | no       | no       | Only used to build `data-chart` (`chart-<id>`). It is not set as the DOM `id`.                   |
| `ref`      | `HTMLElement \| null`         | `null`        | no       | yes      |                                                                                                  |
| `class`    | `string`                      | none          | no       | no       | Merged after the built-in classes; use `aspect-auto h-…` to override the default `aspect-video`. |
| `children` | `Snippet`                     | none          | no       | no       | LayerChart components.                                                                           |
| rest       | `HTMLAttributes<HTMLElement>` | none          | no       | no       | Spread on the div.                                                                               |

Set attributes: `data-chart="chart-<id>"`, `data-slot="chart"`. The container also renders a `<style>`
block (via `ChartStyle`) with one `--color-<key>` declaration per themed config entry, scoped by
`[data-chart=…]`; `dark` values use the `.dark` prefix.

Built-in classes target these LayerChart class names: `lc-highlight-point`,
`lc-line`, `lc-highlight-line`, `lc-text`, `lc-axis-tick`, `lc-rule-x-line`, `lc-rule-y-line`,
`lc-grid-x-rule`, `lc-grid-y-rule`, `lc-grid-x-radial-line`, `lc-grid-y-radial-line`,
`lc-legend-swatch-button`, `lc-legend-swatch-group`, `lc-legend-swatch`, `lc-labels-text`,
`lc-axis-tick-label`, `lc-tooltip-rects-g`, `lc-layout-svg-g`, `lc-root-container`.

### Tooltip

| Prop             | Type                                                        | Default         | Required | Bindable | Notes                                                                         |
| ---------------- | ----------------------------------------------------------- | --------------- | -------- | -------- | ----------------------------------------------------------------------------- |
| `color`          | `Color`                                                     | none            | yes      | no       | Set as `data-color` on the tooltip box.                                       |
| `indicator`      | `'line' \| 'dot' \| 'dashed'`                               | `'dot'`         | no       | no       | Shape of the series marker.                                                   |
| `hideIndicator`  | `boolean`                                                   | `false`         | no       | no       | Removes the marker.                                                           |
| `hideLabel`      | `boolean`                                                   | `false`         | no       | no       | Removes the header label.                                                     |
| `label`          | `string`                                                    | none            | no       | no       | Config key whose `label` is shown as the header (when `labelKey` is not set). |
| `labelKey`       | `string`                                                    | none            | no       | no       | Config key used for the header label and the series config.                   |
| `dataLabelKey`   | `string`                                                    | none            | no       | no       | Field of the hovered data row to show as the header (for example `"date"`).   |
| `labelFormatter` | `((value, payload) => string \| number \| Snippet) \| null` | `String(value)` | no       | no       | Set `null` to show the raw value.                                             |
| `labelClassName` | `string`                                                    | none            | no       | no       | Class on the header label.                                                    |
| `formatter`      | `Snippet<[{ value, name, item, index, payload }]>`          | none            | no       | no       | Replaces a row's content (applied when the row has a label).                  |
| `nameKey`        | `string`                                                    | none            | no       | no       | Config key used to find each row's name and config.                           |
| `ref`            | `HTMLDivElement \| null`                                    | `null`          | no       | yes      |                                                                               |
| `class`          | `string`                                                    | none            | no       | no       | Merged with the box classes.                                                  |
| rest             | `WithoutChildren<HTMLAttributes<HTMLDivElement>>`           | none            | no       | no       | Spread on the box, after `data-color`.                                        |

Set attributes: `data-color` (from `color`). Classes: `neoretro-border neoretro-shadow neoretro-clr rounded
px-2.5 py-1.5 text-xs min-w-36 grid`. Row text uses `text-on-clr`; values use `font-mono tabular-nums`.

The wrapper always renders LayerChart's `Tooltip.Root` with `variant="none"`; the
root's own props (`anchor`, `x`, `y`, `variant`) are not reachable from this part. Position and
follow-mode come from the LayerChart preset (`tooltip` props).

Must be placed inside a LayerChart chart (for example in the `tooltip` snippet of `BarChart`). It reads
the chart state through `getChartContext()` and the config through `useChart()`.

### Non-component exports

- `ChartConfig` (type), `getPayloadConfigFromPayload` (function).

## Underlying API (layerchart 2.17.2)

The wrapper passes nothing to LayerChart; it only supplies config context, CSS and the tooltip body. Every LayerChart prop
below is therefore passed through unchanged.

### Chart (base)

Key props (`ChartPropsWithoutHTML`): `data`, `x`, `y`, `z`, `r`, `c`, `g`, `fx`, `fy`, `series`,
`seriesLayout` (`SeriesLayout`), `bandPadding`, `groupPadding`, `xScale`, `yScale`, `cScale`, `rScale`,
`xDomain`, `yDomain`, `cDomain`, `xRange`, `yRange`, `cRange`, `xNice`, `yNice`, `xPadding`, `yPadding`,
`xReverse`, `yReverse`, `padding` (`{ top, right, bottom, left }` or one value), `extents`, `width`,
`height`, `ssr`, `lazy`, `placeholder`, `pointerEvents`, `position`, `percentRange`, `debug`, `verbose`,
`xBaseline`, `yBaseline`, `xInterval`, `yInterval`, `valueAxis`, `radial`, `view`, `geo`, `brush`,
`transform`, `tooltipContext`, `context` ($bindable), `ref`, `id`, `group`, `groupOptions`, `clip`,
`motion`, `onResize` (`(detail: { width, height, containerWidth, containerHeight }) => void`), `onTransform`,
`ondragstart`, `ondragend`.

Chart children (`ChartChildrenProps`): snippets `tooltip`, `legend`, `marks`, `aboveMarks`, `belowMarks`,
`aboveContext`, `belowContext`, `children`; components/booleans `axis` (`'x' | 'y' | boolean | props`), `grid`,
`labels`, `points`, `rule`, `highlight`, `legend`; `tooltipContext`, `annotations`, `onTooltipClick`, and
`props` (per-part overrides keyed `area`, `arc`, `bars`, `brush`, `canvas`, `grid`, `group`, `highlight`,
`labels`, `legend`, `line`, `pie`, `spline`, `points`, `rule`, `svg`, `tooltip`, `xAxis`, `yAxis`).

### Presets: BarChart, LineChart, AreaChart, PieChart

- `BarChart`: `data`, `orientation` (`'horizontal' | 'vertical'`), `series` (`SeriesData[]`), `seriesLayout`,
  `bandPadding`, `groupPadding`, `stackPadding`, `onBarClick(event, { data, series })`, `profile`, plus all `ChartProps`.
- `LineChart`: `data`, `orientation`, `series`, `onPointClick(event, { data, series })`, `profile`, plus `ChartProps`.
- `AreaChart`: `data`, `series`, `seriesLayout` (no `'group'`), `onPointClick(event, { point, data })`, `profile`, plus `ChartProps`.
- `PieChart`: `data`, `key`, `label`, `value`, `c`, `series`, `labels` (boolean or config), `range`,
  `innerRadius`, `outerRadius`, `cornerRadius`, `padAngle`, `placement` (`'left' | 'center' | 'right'`),
  `center`, `maxValue`, `pie` and `arc` snippets, `onArcClick(event, { data, series })`, `profile`,
  and `ChartProps` without `axis`, `brush`, `grid`, `highlight`, `labels`, `points`, `rule`.

`series` entries (`SeriesData`): `key` (required), `label`, `value`, `maxValue`, `data`, `color`,
`selected`, `props`.

### Marks and layers (selected)

- `Area`: `data`, `x`, `y0`, `y1`, `z`, `g`, `seriesKey`, `curve`, `defined`, `line` (boolean or Spline props),
  `fill`, `stroke`, `opacity`, `class`, `motion`, plus SVG path attributes.
- `Spline` / `Line`: `Spline` takes `data`, `x`, `y`, `z`, `g`, `seriesKey`, `curve`, `defined`, `stroke`,
  `fill`, `opacity`, `class`, `motion`. `Line` takes `x1`, `y1`, `x2`, `y2`, `z1`, `z2`, `data`, `key`,
  `marker*`, `motion`, `dashArray`.
- `Bars` / `Bar`: `data`, `key`, `onBarClick`, `seriesKey`, `stackPadding`, `children`; `Bar` SVG props.
- `Axis`: `placement` (required: `'top' | 'bottom' | 'left' | 'right' | 'angle' | 'radius' | 'back'`), `label`,
  `labelPlacement`, `labelProps`, `rule`, `grid`, `ticks`, `tickSpacing`, `tickOcclusion`, `tickMultiline`,
  `tickLength`, `tickMarks`, `format`, `tickLabelProps`, `tickLabel` snippet, `transitionIn`, `facetAll`,
  `scale`, `domain`, `stroke`, `fill`, `classes`, `motion`.
- `Grid`: `x`, `y`, `z` (boolean or line props), `xTicks`, `yTicks`, `zTicks`, `bandAlign`, `radialY`, `stroke`,
  `classes`, `motion`.
- `Highlight`: `data`, `x`, `y`, `z`, `r`, `axis` (`'x' | 'y' | 'both' | 'none'`), `facetAll`, `points`,
  `lines`, `shadows`, `area`, `bar`, `motion`, `opacity`, `onAreaClick`, `onBarClick`, `onPointClick`,
  `onPointEnter`, `onPointLeave`.
- `Rule`: `data`, `x`, `y` (number, Date, boolean, `'$left' | '$right' | '$top' | '$bottom'`, or accessor),
  `xOffset`, `yOffset`, `seriesKey`, plus line props.
- `Points`: `data`, `x`, `y`, `seriesKey`, `r`, `offsetX`, `offsetY`, `children` snippet, plus circle props.
- `Legend`: `scale`, `title`, `width`, `height`, `ticks`, `tickFormat`, `tickValues`, `placement`, `orientation`
  (`'horizontal' | 'vertical'`), `variant` (`'ramp' | 'swatches'`), `selected`, `value`, `classes`, `onclick`,
  `onpointerenter`, `onpointerleave`, `ref`, `children` snippet (`values`, `scale`, `seriesItems`).
- `Svg` and `Canvas`: layer wrappers; `ChartChildren` `props.svg` / `props.canvas` pass their props.

### Tooltip namespace (`layerchart` exports `Tooltip`)

`Tooltip.Root`: `x` (`'pointer' | 'data' | number`), `y`, `data`, `facetAll`, `xOffset`,
`yOffset`, `anchor` (placement), `motion` (default `'spring'`), `fadeDuration` (default 100), `pointerEvents`,
`contained` (`'container' | 'window' | false`), `variant` (`'default' | 'invert' | 'none'`), `classes`
(`root`, `container`, `content`, `header`), `children` snippet (`data`), `rootRef`, `props`
(`root`, `container`, `content`), `portal`, `context`.

`Tooltip.Context`: `mode` (`'bisect-x' | 'bisect-y' | 'band' | 'facet' | 'bisect-band' | 'bounds' | 'voronoi' | 'quadtree' | 'quadtree-x' | 'quadtree-y' | 'manual'`), `findTooltipData`, `raiseTarget`,
`locked`, `touchEvents`, `radius`, `x`, `y`, `debug`, `onclick`, `state`, `hideDelay`, `ref`, `children` snippet (`state`).

`Tooltip.Header`, `Tooltip.Item`, `Tooltip.List`, `Tooltip.Separator`: layout parts for custom tooltip content.

Chart-level tooltip options: `tooltipContext` on the chart, and `props.tooltip` (`context`, `root`, `header`,
`list`, `item`, `separator`, `hideTotal`).

### Additional LayerChart props

The props below are not listed in the sections above. Pass them to the LayerChart component directly; the wrapper does not handle them.

- **Chart, scales per channel.** For each of `x`, `y`, `z`, `r`, `x1`, `y1`, `c`: `<ch>Domain`, `<ch>Nice`,
  `<ch>Padding`, `<ch>Range`, `<ch>Reverse`, `<ch>DomainSort`, `<ch>Scale` (`x1`/`y1` are the sub-band channels used by
  `seriesLayout="group"`). Also `fxDomain` and `fyDomain` (panel order for facets), `flatData` (a flat copy when `data`
  is a hierarchy or Sankey graph), and `meta` (free-form data passed to the chart context).
- **Chart, facets.** `fx`, `fy`, `facet` (`FacetOptions`), `fxDomain`, `fyDomain`; each panel shares the scales.
- **Labels.** `links` (leader lines with `layout="voronoi"`), `occlude` (hide overlapping labels, `{ padding }`).
- **Svg layer.** `defs` (snippet inside `<defs>`), `innerRef` (inner `<g>`), `viewBox`, `zIndex`, `ignoreTransform`
  (`true | 'x' | 'y'`, keeps a layer still under pan/zoom or isometric view; use it for legends).
- **Legend.** `tickFontSize` (default 10). Default `width` is 320, `height` is 10, and `ticks` is `width / 64`.
- **Axis and Grid.** `transitionInParams` (default `{ easing: cubicIn }`) alongside `transitionIn`.
- **Highlight.** `axis` takes `'x' | 'y' | 'both' | 'none'`; `'none'` hides the lines even when `lines` is on.
- **Chart, rendering.** `lazy` (`true` or `{ rootMargin, threshold }`, default `rootMargin` is `200px`), `placeholder`,
  `padding="auto"` (fit to axis labels and titles), `pointerEvents`, `position`, `percentRange`, `valueAxis`, `clip`,
  `motion`, `onResize`. Charts also honor `setSettings({ lazy: true })` for every chart on a page.

## Recipes

- **Themed colors.** `config: { views: { theme: { light: '#…', dark: '#…' }, label: 'Views' } }` (both keys required by the type).
- **Icons in the legend and tooltip.** `config: { mobile: { label: 'Mobile', icon: Smartphone, color: … } }`.
- **Stacked area.** `<AreaChart seriesLayout="stack" series={[...]} />` with `<Chart.Tooltip indicator="dashed" />`.
- **Line with a legend.** `<LineChart legend series={[...]} />`, and `<Chart.Tooltip indicator="line" />`.
- **Date labels in the tooltip.** `<Chart.Tooltip dataLabelKey="date" labelFormatter={(d) => d.toLocaleDateString()} />`.
- **Raw numbers.** `<Chart.Tooltip labelFormatter={null} />`.
- **Custom row formatter.** `{#snippet formatter({ value, name })}…{/snippet}` on `Chart.Tooltip`.
- **Pie with labels and legend.** `<PieChart data key="key" label="label" value="value" c="color" labels legend />`.
- **Radial bars.** `<BarChart radial … />` with `cScale`/`cRange` for color scales.
- **Click handlers.** `onBarClick={(e, { data, series }) => …}` on `BarChart`; `onPointClick` on `LineChart`.
- **Responsive size.** Use a Tailwind height class on `Chart.Container` (`h-75 aspect-auto w-full`); observe size with `onResize`.
- **Dark mode.** Add `.dark` to an ancestor; the `dark` theme values apply automatically.
- **Hover-only highlight.** Keep the default `highlight` (`Highlight` marks the hovered point).
- **Fit padding to labels.** `<BarChart padding="auto" .../>` sizes each side to the tick labels and axis title.
  Add to one side with `padding={{ left: (auto) => auto + 16 }}`.
- **Lazy charts on long pages.** `<LineChart lazy .../>` builds the chart once it is within 200px of the viewport. Add
  `placeholder` for a loading state. Use `lazy={{ rootMargin: '600px' }}` to start earlier.
- **Select text inside a chart.** Charts set `user-select: none` on `.lc-root-container`. Set `--lc-user-select: text` on
  a wrapper to allow selection again.

## Styling and theming

- Series colors come from `config` (CSS variables `--color-<key>`) or `series[].color`. Use `neoretroColors`
  or `var(--color-…)` strings so they follow the theme.
- Tooltip box: `neoretro-border neoretro-shadow neoretro-clr`, colored through `data-color`.
- Container classes override default LayerChart colors: strokes for `.lc-line` use `stroke-border`, axis
  ticks are hidden (`stroke-0`), legend swatches are round (`rounded-full`), grid radial lines use `stroke-border`.
- `aspect-video` is the default container ratio; pass `aspect-auto` plus a height class to override.
- Do not override tooltip colors or borders with `class`; `class` is for layout.

## Accessibility and keyboard

- The charts are SVG/Canvas drawings. The wrapper adds no ARIA roles or labels. Provide a text summary or a data table next to the chart.
- Information is encoded by color; the legend, indicator shapes (`dot`, `line`, `dashed`) and labels help
  distinguish series. Keep contrast in mind when choosing theme colors.
- Tooltips are pointer-driven (`pointerEvents`, touch via `touchEvents`). Keyboard users get no tooltip
  unless you add focus handling.
- Legend items: LayerChart's `Legend` takes `onclick`, `onpointerenter` and `onpointerleave`.

## Pitfalls

- **Tooltip needs a chart.** `Chart.Tooltip` calls `useChart()` and `getChartContext()`. Used outside
  `Chart.Container` and a LayerChart chart, it has no context and fails.
- **`id` does not reach the DOM.** `id` only sets `data-chart`.
- **Tooltip variant is fixed.** The wrapper hard-codes `variant="none"` on `Tooltip.Root`; you cannot choose `default` or `invert`.
- **Default series color is not a Neo-Retro color.** `BarChart`, `LineChart` and `AreaChart` default `series` to
  `color: 'var(--color-primary)'`. The Neo-Retro theme does not define `--color-primary`, so an un-configured series gets no theme color. Always pass `series`
  colors from `config` or `neoretroColors`.
- **Required `color` on the tooltip.** `Chart.Tooltip` needs `color` (TypeScript).
- **`theme` needs both modes.** A `theme` entry must include `light` and `dark`; use `color` for a single value.
- **Internals are not exported.** `ChartStyle`, `useChart`, `setChartContext` and `THEMES` are not in the index.
- **Use the LayerChart 2.17.2 API.** Docs for other LayerChart versions can describe different props (for example implicit series).
- **Deviation from shadcn-svelte.** shadcn-svelte's chart uses Recharts-style APIs; this one uses LayerChart 2
  presets and `Chart.Container`/`Chart.Tooltip` with Neo-Retro colors.

## Playground spec

```json
{
  "component": "chart",
  "events": [
    {
      "name": "onBarClick",
      "part": "BarChart",
      "signature": "(event: MouseEvent, detail: { data: any; series: SeriesData }) => void"
    }
  ],
  "parts": [
    {
      "part": "Chart.Container",
      "props": [
        {
          "name": "config",
          "type": "ChartConfig",
          "control": "json",
          "default": null,
          "required": true,
          "bindable": false,
          "description": "Series labels, colors and icons. Use color or theme per key."
        },
        {
          "name": "class",
          "type": "string",
          "control": "text",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Layout classes such as h-75 aspect-auto w-full."
        }
      ]
    },
    {
      "part": "Chart.Tooltip",
      "props": [
        {
          "name": "color",
          "type": "Color",
          "control": "select",
          "options": "$colors",
          "default": null,
          "required": true,
          "bindable": false,
          "description": "Color of the tooltip box."
        },
        {
          "name": "indicator",
          "type": "'line' | 'dot' | 'dashed'",
          "control": "select",
          "options": ["dot", "line", "dashed"],
          "default": "dot",
          "required": false,
          "bindable": false,
          "description": "Shape of the series marker."
        },
        {
          "name": "hideIndicator",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Hide the series marker."
        },
        {
          "name": "hideLabel",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Hide the header label."
        },
        {
          "name": "labelKey",
          "type": "string",
          "control": "text",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Config key for the header label."
        },
        {
          "name": "dataLabelKey",
          "type": "string",
          "control": "text",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Data field shown as the header."
        },
        {
          "name": "nameKey",
          "type": "string",
          "control": "text",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Config key for each row's name."
        }
      ]
    },
    {
      "part": "BarChart",
      "props": [
        {
          "name": "seriesLayout",
          "type": "SeriesLayout",
          "control": "text",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Series layout, for example group or stack."
        },
        {
          "name": "legend",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Show the legend."
        }
      ]
    }
  ],
  "presets": [
    {
      "name": "default",
      "props": {
        "Chart.Container": {
          "config": { "desktop": { "label": "Desktop", "color": "var(--color-blue)" } },
          "class": "h-75 aspect-auto w-full"
        },
        "Chart.Tooltip": { "color": "white", "indicator": "dot", "hideLabel": false, "hideIndicator": false },
        "BarChart": { "seriesLayout": "group", "legend": true }
      }
    }
  ],
  "slots": []
}
```
