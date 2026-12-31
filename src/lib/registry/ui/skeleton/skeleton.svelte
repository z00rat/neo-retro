<script lang="ts">
  import { cn, type Color, type WithElementRef, type WithoutChildren } from '#lib/utils.ts';
  import type { HTMLAttributes } from 'svelte/elements';

  let {
    ref = $bindable(null),
    class: className,
    color,
    noShadow,
    ...restProps
  }: WithoutChildren<WithElementRef<HTMLAttributes<HTMLDivElement>>> & {
    color: Color;
    noShadow?: boolean;
  } = $props();

  // noShadow uses animate-pulse, which fades with opacity. This is an intentional exception to the no-opacity rule.
</script>

<div
  bind:this={ref}
  data-slot="skeleton"
  data-color={color}
  class={cn(
    'rounded neoretro-border neoretro-clr p-2',
    noShadow
      ? 'animate-pulse motion-reduce:animate-none'
      : 'neoretro-shadow neoretro-shadow-bob motion-reduce:animate-none',
    className,
  )}
  {...restProps}
></div>
