<script lang="ts">
  import ChevronRightIcon from '@lucide/svelte/icons/chevron-right';
  import { buttonVariants } from '#lib/registry/ui/button/index.ts';
  import { cn } from '#lib/utils.ts';
  import { Pagination as PaginationPrimitive } from 'bits-ui';
  import { getContext } from 'svelte';

  let {
    ref = $bindable(null),
    class: className,
    children,
    ...restProps
  }: PaginationPrimitive.NextButtonProps = $props();

  const getInactiveColor = getContext<() => string>('paginationInactiveColor');
</script>

{#snippet Fallback()}
  <span class="sm:block hidden">Next</span>
  <ChevronRightIcon />
{/snippet}

<PaginationPrimitive.NextButton
  bind:ref
  aria-label="Go to next page"
  data-pressable
  data-color={getInactiveColor()}
  class={cn(buttonVariants({ size: 'default', class: 'gap-1 px-2.5 sm:pr-2.5' }), 'neoretro-clr', className)}
  children={children || Fallback}
  {...restProps}
/>
