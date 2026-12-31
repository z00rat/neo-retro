<script lang="ts">
  import { cn, type WithElementRef } from '#lib/utils.ts';
  import type { HTMLAttributes } from 'svelte/elements';

  let {
    ref = $bindable(null),
    class: className,
    children,
    align = 'inline-start',
    onclick,
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLDivElement>> & {
    align?: 'inline-start' | 'inline-end' | 'block-start' | 'block-end';
  } = $props();
</script>

<div
  bind:this={ref}
  role="group"
  data-slot="input-group-addon"
  data-align={align}
  class={cn(
    "*:is(svg):not([class*='size-']):size-4 gap-2 py-1.5 text-sm font-medium group-data-[disabled=true]/input-group:neoretro-disable group-has-[[data-slot=input-group-control]:disabled]/input-group:neoretro-disable flex h-auto cursor-text items-center justify-center select-none",
    align === 'inline-start' && 'ps-3 order-first has-[>button]:ms-[-0.45rem] has-[>kbd]:ms-[-0.35rem]',
    align === 'inline-end' && 'pe-3 order-last has-[>button]:me-[-0.45rem] has-[>kbd]:me-[-0.35rem]',
    align === 'block-start' &&
      'px-3 pt-3 group-has-[>input]/input-group:pt-2.5 [.border-b]:pb-3 order-first w-full justify-start',
    align === 'block-end' &&
      'px-3 pb-3 group-has-[>input]/input-group:pb-2.5 [.border-t]:pt-3 order-last w-full justify-start',
    className,
  )}
  onclick={(e) => {
    onclick?.(e);
    if (e.defaultPrevented) {
      return;
    }
    if ((e.target as HTMLElement).closest('button')) {
      return;
    }
    e.currentTarget.parentElement?.querySelector<HTMLElement>('input, textarea')?.focus();
  }}
  {...restProps}
>
  {@render children?.()}
</div>
