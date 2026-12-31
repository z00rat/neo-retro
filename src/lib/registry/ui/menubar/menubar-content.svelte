<script lang="ts">
  import { cn } from '#lib/utils.ts';
  import { Menubar as MenubarPrimitive } from 'bits-ui';
  import { getContext, setContext } from 'svelte';

  let {
    ref = $bindable(null),
    class: className,
    noShadow = false,
    sideOffset = 8,
    alignOffset = -4,
    align = 'start',
    side = 'bottom',
    portalProps,
    ...restProps
  }: MenubarPrimitive.ContentProps & {
    portalProps?: MenubarPrimitive.PortalProps;
    noShadow?: boolean;
  } = $props();

  const getColor = getContext<() => string>('menubarColor');

  setContext('menubarNoShadow', () => noShadow);
</script>

<MenubarPrimitive.Portal {...portalProps}>
  <MenubarPrimitive.Content
    bind:ref
    data-slot="menubar-content"
    {sideOffset}
    {align}
    {alignOffset}
    {side}
    data-color={getColor()}
    class={cn(
      'mt-0.5 min-w-32 rounded neoretro-border neoretro-clr p-1 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 neoretro-animate z-50 max-h-(--bits-menubar-content-available-height) origin-(--bits-menubar-content-transform-origin) overflow-x-hidden overflow-y-auto outline-none',
      noShadow ? '' : 'neoretro-shadow',
      className,
    )}
    {...restProps}
  />
</MenubarPrimitive.Portal>
