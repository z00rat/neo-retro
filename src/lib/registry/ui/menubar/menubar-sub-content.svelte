<script lang="ts">
  import { cn, type WithoutChildrenOrChild } from '#lib/utils.ts';
  import { Menubar as MenubarPrimitive } from 'bits-ui';
  import { getContext, type ComponentProps } from 'svelte';

  import MenubarPortal from './menubar-portal.svelte';

  let {
    ref = $bindable(null),
    class: className,
    align = 'start',
    alignOffset = -3,
    portalProps,
    ...restProps
  }: MenubarPrimitive.SubContentProps & {
    portalProps?: WithoutChildrenOrChild<ComponentProps<typeof MenubarPortal>>;
  } = $props();

  const getColor = getContext<() => string>('menubarColor');
</script>

<MenubarPortal {...portalProps}>
  <MenubarPrimitive.SubContent
    bind:ref
    data-slot="menubar-sub-content"
    data-color={getColor()}
    {align}
    {alignOffset}
    class={cn(
      'ml-1 min-w-32 neoretro-shadow rounded neoretro-border neoretro-clr p-1 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 neoretro-animate z-50 origin-(--bits-menubar-content-transform-origin) overflow-hidden',
      className,
    )}
    {...restProps}
  />
</MenubarPortal>
