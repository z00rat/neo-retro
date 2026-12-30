<script lang="ts">
  import { cn, type Color } from '#lib/utils.ts';
  import { Tooltip as TooltipPrimitive } from 'bits-ui';

  let {
    ref = $bindable(null),
    class: className,
    noShadow = false,
    color,
    sideOffset = 0,
    side = 'top',
    children,
    arrowClasses,
    portalProps,
    ...restProps
  }: TooltipPrimitive.ContentProps & {
    color: Color;
    arrowClasses?: string;
    portalProps?: TooltipPrimitive.PortalProps;
    noShadow?: boolean;
  } = $props();
</script>

<TooltipPrimitive.Portal {...portalProps}>
  <TooltipPrimitive.Content
    bind:ref
    data-slot="tooltip-content"
    {sideOffset}
    {side}
    data-color={color}
    class={cn(
      'm-1 rounded neoretro-border neoretro-clr px-3 py-1.5 text-sm data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 neoretro-animate z-50 origin-(--bits-tooltip-content-transform-origin)',
      noShadow ? '' : 'neoretro-shadow',
      className,
    )}
    {...restProps}
  >
    {@render children?.()}
    <TooltipPrimitive.Arrow>
      {#snippet child({ props })}
        <!-- Like Radix: the wrapper takes the popper transforms, only the inner square rotates. -->
        <div {...props}>
          <div
            data-color={color}
            data-side={props['data-side']}
            class={cn(
              'size-2.5 rounded border-border neoretro-clr z-50 translate-y-[calc(-50%+1px)] rotate-45 border-r-2 border-b-2',
              arrowClasses,
            )}
          ></div>
        </div>
      {/snippet}
    </TooltipPrimitive.Arrow>
  </TooltipPrimitive.Content>
</TooltipPrimitive.Portal>
