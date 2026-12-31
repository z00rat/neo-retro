<script lang="ts">
  import { cn, type WithElementRef } from '#lib/utils.ts';
  import { getContext } from 'svelte';
  import type { Snippet } from 'svelte';
  import type { HTMLAnchorAttributes } from 'svelte/elements';

  import type { SidebarColorContext } from './context.svelte.ts';

  let {
    ref = $bindable(null),
    children,
    child,
    class: className,
    size = 'md',
    isActive = false,
    ...restProps
  }: WithElementRef<HTMLAnchorAttributes> & {
    child?: Snippet<[{ props: Record<string, unknown> }]>;
    size?: 'sm' | 'md';
    isActive?: boolean;
  } = $props();

  const sidebarColor = getContext<() => SidebarColorContext>('sidebarColor');

  const mergedProps = $derived({
    class: cn(
      'outline-hidden flex min-w-0 -translate-x-px items-center gap-2 overflow-hidden rounded px-2 transition-[color,background-color] focus-visible:neoretro-focus disabled:neoretro-disable [&>span:last-child]:truncate [&>svg]:size-4 [&>svg]:shrink-0 hover:bg-on-clr hover:text-clr group-data-[collapsible=icon]:hidden',
      isActive && 'bg-clr text-on-clr',
      size === 'sm' && 'h-7 text-xs',
      size === 'md' && 'h-10 text-sm',
      className,
    ),
    'data-color': isActive ? sidebarColor().activeColor : sidebarColor().color,
    'data-slot': 'sidebar-menu-sub-button',
    'data-sidebar': 'menu-sub-button',
    'data-size': size,
    'data-active': isActive,
    ...restProps,
  });
</script>

{#if child}
  {@render child({ props: mergedProps })}
{:else}
  <a bind:this={ref} {...mergedProps}>
    {@render children?.()}
  </a>
{/if}
