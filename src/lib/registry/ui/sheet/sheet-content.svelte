<script lang="ts">
  import { cn, type Color, type WithoutChildrenOrChild } from '#lib/utils.ts';
  import { Dialog as SheetPrimitive } from 'bits-ui';
  import type { Snippet } from 'svelte';

  import SheetOverlay from './sheet-overlay.svelte';

  let {
    ref = $bindable(null),
    class: className,
    noShadow = false,
    color,
    side = 'right',
    portalProps,
    children,
    ...restProps
  }: WithoutChildrenOrChild<Omit<SheetPrimitive.ContentProps, 'restoreScrollDelay'>> & {
    color: Color;
    portalProps?: SheetPrimitive.PortalProps;
    side?: 'top' | 'right' | 'bottom' | 'left';
    noShadow?: boolean;
    children: Snippet;
  } = $props();
</script>

<SheetPrimitive.Portal {...portalProps}>
  <SheetOverlay />
  <SheetPrimitive.Content
    bind:ref
    data-slot="sheet-content"
    data-color={color}
    data-side={side}
    class={cn(
      'gap-4 rounded neoretro-border neoretro-clr ease-in-out data-[state=closed]:animate-out data-[state=open]:animate-in fixed z-50 flex max-h-dvh flex-col overflow-y-auto transition duration-200',
      noShadow ? '' : 'neoretro-shadow',
      side === 'top' &&
        'inset-x-0 top-0 data-[state=closed]:slide-out-to-top data-[state=open]:slide-in-from-top h-auto',
      side === 'right' &&
        'inset-y-0 right-0 data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right sm:max-w-sm h-full w-3/4',
      side === 'bottom' &&
        'inset-x-0 bottom-0 data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom h-auto',
      side === 'left' &&
        'inset-y-0 left-0 data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left sm:max-w-sm h-full w-3/4',
      className,
    )}
    {...restProps}
  >
    {@render children?.()}
  </SheetPrimitive.Content>
</SheetPrimitive.Portal>
