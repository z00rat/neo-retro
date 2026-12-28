<script lang="ts">
  import { cn, type WithElementRef } from '#lib/utils.ts';
  import type { HTMLAttributes } from 'svelte/elements';

  let {
    ref = $bindable(null),
    class: className,
    children,
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLSpanElement>> = $props();
</script>

<span
  bind:this={ref}
  data-slot="avatar-badge"
  class={cn(
    'neoretro-clr neoretro-border right-0 bottom-0 size-2.5 absolute z-10 inline-flex items-center justify-center rounded-full',
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</span>
