<script lang="ts">
  import { cn, type WithElementRef } from '#lib/utils.ts';
  import { getContext } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';

  let {
    ref = $bindable(null),
    class: className,
    children,
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLTableRowElement>> = $props();

  const getRowColor = getContext<() => string>('tableRowColor');
</script>

<tr
  bind:this={ref}
  data-slot="table-row"
  data-color={getRowColor()}
  data-hover-color={getRowColor()}
  class={cn('border-border neoretro-clr neoretro-hover border-b-2 transition-colors', className)}
  {...restProps}
>
  {@render children?.()}
</tr>
