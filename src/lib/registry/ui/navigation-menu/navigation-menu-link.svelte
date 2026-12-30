<script lang="ts">
  import { cn } from '#lib/utils.ts';
  import { NavigationMenu as NavigationMenuPrimitive } from 'bits-ui';
  import { getContext } from 'svelte';

  let { ref = $bindable(null), class: className, ...restProps }: NavigationMenuPrimitive.LinkProps = $props();

  const getColor = getContext<() => string>('navigationMenuColor');
</script>

<NavigationMenuPrimitive.Link
  bind:ref
  data-slot="navigation-menu-link"
  data-hover-color={getColor()}
  class={cn(
    "gap-1 rounded neoretro-hover p-2 text-sm focus-visible:neoretro-focus data-active:bg-on-clr-hover data-active:text-clr-hover [&_svg:not([class*='size-'])]:size-4 flex flex-col transition-all outline-none",
    className,
  )}
  {...restProps}
/>
