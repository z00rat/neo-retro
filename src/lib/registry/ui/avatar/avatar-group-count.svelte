<script lang="ts">
  import { cn, type WithElementRef } from '#lib/utils.ts';
  import type { HTMLAttributes } from 'svelte/elements';

  let {
    ref = $bindable(null),
    class: className,
    children,
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLDivElement>> = $props();
</script>

<div
  bind:this={ref}
  data-slot="avatar-group-count"
  class={cn(
    'neoretro-clr neoretro-border size-8 rounded text-sm [&>svg]:size-4 relative flex shrink-0 items-center justify-center',
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</div>
