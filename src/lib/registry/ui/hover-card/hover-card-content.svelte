<script lang="ts">
  import { cn, type Color } from '#lib/utils.ts';
  import { LinkPreview as HoverCardPrimitive } from 'bits-ui';

  let {
    ref = $bindable(null),
    class: className,
    noShadow = false,
    color,
    side = 'bottom',
    sideOffset = 4,
    align = 'center',
    collisionPadding = 8,
    portalProps,
    ...restProps
  }: HoverCardPrimitive.ContentProps & {
    color: Color;
    portalProps?: HoverCardPrimitive.PortalProps;
    noShadow?: boolean;
  } = $props();
</script>

<HoverCardPrimitive.Portal {...portalProps}>
  <HoverCardPrimitive.Content
    bind:ref
    data-slot="hover-card-content"
    {side}
    {sideOffset}
    {align}
    {collisionPadding}
    data-color={color}
    class={cn(
      'w-64 rounded neoretro-border neoretro-clr p-4 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 neoretro-animate z-50 origin-(--bits-link-preview-content-transform-origin)',
      noShadow ? '' : 'neoretro-shadow',
      className,
    )}
    {...restProps}
  />
</HoverCardPrimitive.Portal>
