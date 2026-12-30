<script lang="ts">
  import { cn } from '#lib/utils.ts';
  import { NavigationMenu as NavigationMenuPrimitive } from 'bits-ui';
  import { getContext } from 'svelte';

  let { ref = $bindable(null), class: className, ...restProps }: NavigationMenuPrimitive.ViewportProps = $props();

  const getColor = getContext<() => string>('navigationMenuColor');
  const getNoShadow = getContext<() => boolean>('navigationMenuNoShadow');
</script>

<div class={cn('left-0 absolute top-full isolate z-50 flex justify-center')}>
  <NavigationMenuPrimitive.Viewport
    bind:ref
    data-slot="navigation-menu-viewport"
    data-color={getColor()}
    class={cn(
      'mt-1.5 rounded neoretro-border neoretro-clr neoretro-animate md:w-(--bits-navigation-menu-viewport-width) relative z-50 h-(--bits-navigation-menu-viewport-height) w-full overflow-hidden',
      getNoShadow() ? '' : 'neoretro-shadow',
      className,
    )}
    {...restProps}
  />
</div>
