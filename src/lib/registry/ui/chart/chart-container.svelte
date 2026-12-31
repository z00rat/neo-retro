<script lang="ts">
  import { cn, type WithElementRef } from '#lib/utils.ts';
  import type { HTMLAttributes } from 'svelte/elements';

  import ChartStyle from './chart-style.svelte';
  import { setChartContext, type ChartConfig } from './chart-utils.ts';

  const uid = $props.id();

  let {
    ref = $bindable(null),
    id = uid,
    class: className,
    children,
    config,
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLElement>> & {
    config: ChartConfig;
  } = $props();

  const chartId = $derived(`chart-${id || uid.replace(/:/g, '')}`);

  setChartContext({
    get config() {
      return config;
    },
  });
</script>

<div
  bind:this={ref}
  data-chart={chartId}
  data-slot="chart"
  class={cn(
    'aspect-video text-xs flex justify-center overflow-visible',
    // Overrides
    //
    // Stroke around dots/marks when hovering
    '[&_.lc-highlight-point]:stroke-transparent',
    // override the default stroke color of lines
    '[&_.lc-line]:stroke-border [&_.lc-grid-x-rule]:stroke-2 [&_.lc-grid-y-rule]:stroke-2 [&_.lc-line]:stroke-2',

    // by default, layerchart shows a line intersecting the point when hovering, this hides that
    '[&_.lc-highlight-line]:stroke-0',

    '[&_.lc-text]:text-xs [&_.lc-text-svg]:overflow-visible',

    // We don't want the little tick lines between the axis labels and the chart, so we remove
    // the stroke. The alternative is to manually disable `tickMarks` on the x/y axis of every
    // chart.
    '[&_.lc-axis-tick]:stroke-0',

    // We don't want to display the rule on the x/y axis, as there is already going to be
    // a grid line there and rule ends up overlapping the marks because it is rendered after
    // the marks
    '[&_.lc-rule-x-line:not(.lc-grid-x-rule)]:stroke-0 [&_.lc-rule-y-line:not(.lc-grid-y-rule)]:stroke-0',
    '[&_.lc-grid-x-radial-line]:stroke-border',
    '[&_.lc-grid-y-radial-line]:stroke-border [&_.lc-grid-y-radial-circle]:stroke-border',

    // Legend adjustments
    '[&_.lc-legend-swatch-button]:gap-1.5 [&_.lc-legend-swatch-button]:items-center',
    '[&_.lc-legend-swatch-group]:gap-4 [&_.lc-legend-swatch-group]:items-center',
    '[&_.lc-legend-swatch]:size-2.5 [&_.lc-legend-swatch]:rounded-full',

    // Labels
    '[&_.lc-labels-text:not([fill])]:fill-current [&_text]:stroke-transparent',

    // Tick labels on th x/y axes
    '[&_.lc-axis-tick-label]:font-normal [&_.lc-axis-tick-label]:fill-current',
    '[&_.lc-tooltip-rects-g]:fill-transparent',
    '[&_.lc-layout-svg-g]:fill-transparent',
    '[&_.lc-root-container]:w-full',
    className,
  )}
  {...restProps}
>
  <ChartStyle id={chartId} {config} />
  {@render children?.()}
</div>
