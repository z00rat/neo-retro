<script lang="ts">
  import { Skeleton } from '#lib/registry/ui/skeleton/index.ts';
  import { cn, type WithElementRef } from '#lib/utils.ts';
  import { getContext } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';

  import type { SidebarColorContext } from './context.svelte.ts';

  let {
    ref = $bindable(null),
    class: className,
    showIcon = false,
    children,
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLElement>> & {
    showIcon?: boolean;
  } = $props();

  const sidebarColor = getContext<() => SidebarColorContext>('sidebarColor');

  // Width between 50% and 89%, derived from the id so server and client render the same value
  const id = $props.id();
  const hash = Array.from(id).reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 2654435761) >>> 0, 0);
  const width = `${50 + ((hash >>> 16) % 40)}%`;
</script>

<div
  bind:this={ref}
  data-slot="sidebar-menu-skeleton"
  data-sidebar="menu-skeleton"
  class={cn('h-8 gap-2 rounded px-2 flex items-center', className)}
  {...restProps}
>
  {#if showIcon}
    <Skeleton color={sidebarColor().color} class="size-4 rounded" data-sidebar="menu-skeleton-icon" />
  {/if}
  <Skeleton
    color={sidebarColor().color}
    class="h-4 max-w-(--skeleton-width) flex-1"
    data-sidebar="menu-skeleton-text"
    style="--skeleton-width: {width};"
  />
  {@render children?.()}
</div>
