<script lang="ts">
  import { cn, type Color } from '#lib/utils.ts';
  import { Popover as PopoverPrimitive } from 'bits-ui';

  let {
    ref = $bindable(null),
    class: className,
    noShadow = false,
    color,
    sideOffset = 4,
    align = 'center',
    collisionPadding = 8,
    portalProps,
    ...restProps
  }: PopoverPrimitive.ContentProps & {
    color: Color;
    portalProps?: PopoverPrimitive.PortalProps;
    noShadow?: boolean;
  } = $props();
</script>

<PopoverPrimitive.Portal {...portalProps}>
  <PopoverPrimitive.Content
    bind:ref
    data-slot="popover-content"
    {sideOffset}
    {align}
    {collisionPadding}
    data-color={color}
    class={cn(
      'mt-0.5 w-72 rounded neoretro-border neoretro-clr p-4 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 neoretro-animate z-50 origin-(--bits-popover-content-transform-origin) outline-none',
      noShadow ? '' : 'neoretro-shadow',
      className,
    )}
    {...restProps}
  />
</PopoverPrimitive.Portal>
