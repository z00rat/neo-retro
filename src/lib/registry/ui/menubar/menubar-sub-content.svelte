<script lang="ts">
  import { cn, type WithoutChildrenOrChild } from '#lib/utils.ts';
  import { Menubar as MenubarPrimitive } from 'bits-ui';
  import { getContext, type ComponentProps } from 'svelte';

  import MenubarPortal from './menubar-portal.svelte';

  let {
    ref = $bindable(null),
    class: className,
    noShadow,
    align = 'start',
    alignOffset = -3,
    portalProps,
    ...restProps
  }: MenubarPrimitive.SubContentProps & {
    portalProps?: WithoutChildrenOrChild<ComponentProps<typeof MenubarPortal>>;
    noShadow?: boolean;
  } = $props();

  const getColor = getContext<() => string>('menubarColor');
  const getNoShadow = getContext<() => boolean | undefined>('menubarNoShadow');
</script>

<MenubarPortal {...portalProps}>
  <MenubarPrimitive.SubContent
    bind:ref
    data-slot="menubar-sub-content"
    data-color={getColor()}
    {align}
    {alignOffset}
    class={cn(
      'm-1 min-w-32 rounded neoretro-border neoretro-clr p-1 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 neoretro-animate z-50 max-h-(--bits-menu-content-available-height) origin-(--bits-menu-content-transform-origin) overflow-x-hidden overflow-y-auto outline-none',
      (noShadow ?? getNoShadow()) ? '' : 'neoretro-shadow',
      className,
    )}
    {...restProps}
  />
</MenubarPortal>
