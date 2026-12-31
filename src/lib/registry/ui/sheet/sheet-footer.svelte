<script lang="ts">
  import { cn, type Color, type WithElementRef } from '#lib/utils.ts';
  import type { HTMLAttributes } from 'svelte/elements';

  import Close from './sheet-close.svelte';

  let {
    ref = $bindable(null),
    class: className,
    showCloseButton = true,
    closeColor = 'red',
    children,
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLDivElement>> & {
    showCloseButton?: boolean;
    /** `null` gives Cancel no color of its own. */
    closeColor?: Color | null;
  } = $props();
</script>

<div bind:this={ref} data-slot="sheet-footer" class={cn('gap-2 p-4 mt-auto flex flex-col', className)} {...restProps}>
  {#if showCloseButton}
    <Close color={closeColor ?? undefined}>Cancel</Close>
  {/if}
  {@render children?.()}
</div>
