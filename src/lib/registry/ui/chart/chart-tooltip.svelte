<script lang="ts">
  import { cn, type Color, type WithElementRef, type WithoutChildren } from '#lib/utils.ts';
  import { getChartContext, Tooltip as TooltipPrimitive } from 'layerchart';
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';

  import { getPayloadConfigFromPayload, useChart, type TooltipPayload } from './chart-utils.ts';

  function defaultFormatter(value: unknown) {
    return String(value);
  }

  let {
    ref = $bindable(null),
    class: className,
    hideLabel = false,
    indicator = 'dot',
    hideIndicator = false,
    labelKey,
    dataLabelKey,
    label,
    labelFormatter = defaultFormatter,
    labelClassName,
    formatter,
    nameKey,
    color,
    ...restProps
  }: WithoutChildren<WithElementRef<HTMLAttributes<HTMLDivElement>>> & {
    hideLabel?: boolean;
    label?: string;
    indicator?: 'line' | 'dot' | 'dashed';
    nameKey?: string;
    labelKey?: string;
    dataLabelKey?: string;
    hideIndicator?: boolean;
    labelClassName?: string;
    color: Color;
    labelFormatter?:
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ((value: any, payload: TooltipPayload[]) => string | number | Snippet) | null;
    formatter?: Snippet<
      [
        {
          value: unknown;
          name: string;
          item: TooltipPayload;
          index: number;
          payload: TooltipPayload[];
        },
      ]
    >;
  } = $props();

  const chart = useChart();
  const tooltipCtx = getChartContext().tooltip;

  // Skip series hidden via the legend and series without a value (gaps are null; item-based charts
  // like Pie/Arc set a value for the hovered item only)
  const visibleSeries = $derived(tooltipCtx.series.filter((s) => s.visible !== false && s.value != null));

  const formattedLabel = $derived.by(() => {
    if (hideLabel || !tooltipCtx.data || !visibleSeries.length) return null;

    const [item] = visibleSeries;
    const key = labelKey ?? item?.key ?? item?.label ?? 'value';

    const itemConfig = (labelKey && chart.config[labelKey]) || getPayloadConfigFromPayload(chart.config, item, key);

    const dataLabel =
      dataLabelKey && tooltipCtx.data && typeof tooltipCtx.data === 'object'
        ? (tooltipCtx.data as Record<string, unknown>)[dataLabelKey]
        : undefined;
    const value =
      dataLabel ??
      (!labelKey && typeof label === 'string'
        ? (chart.config[label as keyof typeof chart.config]?.label ?? label)
        : (itemConfig?.label ?? item.label));

    if (value == null) return null;
    if (!labelFormatter) return value;
    return labelFormatter(value, visibleSeries);
  });

  const nestLabel = $derived(visibleSeries.length === 1 && indicator !== 'dot');
</script>

{#snippet TooltipLabel()}
  {#if formattedLabel || formattedLabel === 0}
    <div class={cn('font-medium', labelClassName)}>
      {#if typeof formattedLabel === 'function'}
        {@render formattedLabel()}
      {:else}
        {formattedLabel}
      {/if}
    </div>
  {/if}
{/snippet}

<TooltipPrimitive.Root variant="none">
  <div
    bind:this={ref}
    class={cn(
      'neoretro-border neoretro-shadow neoretro-clr gap-1.5 rounded px-2.5 py-1.5 text-xs min-w-36 grid items-start',
      className,
    )}
    data-color={color}
    {...restProps}
  >
    {#if !nestLabel}
      {@render TooltipLabel()}
    {/if}
    <div class="gap-1.5 grid">
      {#each visibleSeries as item, i (item.key + i)}
        {const key = $derived(`${nameKey || item.key || 'value'}`)}
        {const itemConfig = $derived(getPayloadConfigFromPayload(chart.config, item, key))}
        {const indicatorColor = $derived(item.config?.color || item.color)}
        <div
          class={cn(
            '[&>svg]:text-foreground gap-2 [&>svg]:size-2.5 flex w-full flex-wrap items-stretch',
            indicator === 'dot' && 'items-center',
          )}
        >
          {#if formatter && item.label}
            {@render formatter({
              value: item.value,
              name: item.label,
              item,
              index: i,
              payload: visibleSeries,
            })}
          {:else}
            {#if itemConfig?.icon}
              <itemConfig.icon />
            {:else if !hideIndicator}
              <div
                style:background-color={indicator === 'dashed' ? 'transparent' : indicatorColor}
                style:border-color={indicatorColor}
                class={cn('shrink-0 border', indicator === 'dot' ? 'rounded-full' : 'rounded', {
                  'size-2.5': indicator === 'dot',
                  'w-1 h-full': indicator === 'line',
                  'w-0 border-[1.5px] border-dashed': indicator === 'dashed',
                  'my-0.5': nestLabel && indicator === 'dashed',
                })}
              ></div>
            {/if}
            <div
              class={cn(
                'gap-4 flex flex-1 shrink-0 justify-between leading-none',
                nestLabel ? 'items-end' : 'items-center',
              )}
            >
              <div class="gap-1.5 grid">
                {#if nestLabel}
                  {@render TooltipLabel()}
                {/if}
                <span class="text-on-clr">
                  {itemConfig?.label || item.label}
                </span>
              </div>
              <span class="text-on-clr font-mono font-medium whitespace-nowrap tabular-nums">
                {item.value.toLocaleString()}
              </span>
            </div>
          {/if}
        </div>
      {/each}
    </div>
  </div>
</TooltipPrimitive.Root>
