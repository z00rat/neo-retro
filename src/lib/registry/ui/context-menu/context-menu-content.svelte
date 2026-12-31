<script lang="ts">
  import { cn, type Color } from '#lib/utils.ts';
  import { ContextMenu as ContextMenuPrimitive } from 'bits-ui';
  import { setContext } from 'svelte';

  let {
    ref = $bindable(null),
    color,
    portalProps,
    class: className,
    noShadow = false,
    ...restProps
  }: ContextMenuPrimitive.ContentProps & {
    color: Color;
    portalProps?: ContextMenuPrimitive.PortalProps;
    noShadow?: boolean;
  } = $props();

  setContext('contextMenuColor', () => color);

  setContext('contextMenuNoShadow', () => noShadow);
</script>

<ContextMenuPrimitive.Portal {...portalProps}>
  <ContextMenuPrimitive.Content
    bind:ref
    data-slot="context-menu-content"
    data-color={color}
    class={cn(
      'min-w-32 rounded neoretro-border neoretro-clr p-1 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 neoretro-animate z-50 max-h-(--bits-context-menu-content-available-height) origin-(--bits-context-menu-content-transform-origin) overflow-x-hidden overflow-y-auto outline-none',
      noShadow ? '' : 'neoretro-shadow',
      className,
    )}
    {...restProps}
  />
</ContextMenuPrimitive.Portal>
