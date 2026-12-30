<script lang="ts">
  import { cn, type Color, type WithoutChildrenOrChild } from '#lib/utils.ts';
  import { Progress as ProgressPrimitive } from 'bits-ui';

  let {
    ref = $bindable(null),
    class: className,
    max = 100,
    min = 0,
    noShadow,
    value,
    indicatorColor,
    trackColor,
    ...restProps
  }: WithoutChildrenOrChild<ProgressPrimitive.RootProps> & {
    noShadow?: boolean;
    indicatorColor: Color;
    trackColor?: Color;
  } = $props();

  const percent = $derived(Math.min(100, Math.max(0, (100 * ((value ?? min) - min)) / (max - min || 1))));
</script>

<ProgressPrimitive.Root
  bind:ref
  data-slot="progress"
  data-color={trackColor}
  class={cn(
    'h-4 rounded neoretro-border neoretro-clr relative w-full overflow-hidden',
    noShadow ? '' : 'neoretro-shadow',
    className,
  )}
  {value}
  {max}
  {min}
  {...restProps}
>
  <div
    data-slot="progress-indicator"
    data-color={indicatorColor}
    class={cn('inset-0 rounded neoretro-clr absolute transition-all')}
    style="transform: translateX(-{100 - percent}%)"
  ></div>
</ProgressPrimitive.Root>
