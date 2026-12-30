<script lang="ts">
  import { cn, type Color, type WithoutChildrenOrChild } from '#lib/utils.ts';
  import { Dialog as DialogPrimitive } from 'bits-ui';
  import type { Snippet } from 'svelte';

  import * as Dialog from './index.ts';

  let {
    ref = $bindable(null),
    class: className,
    noShadow = false,
    color,
    portalProps,
    children,
    ...restProps
  }: WithoutChildrenOrChild<Omit<DialogPrimitive.ContentProps, 'restoreScrollDelay'>> & {
    color: Color;
    portalProps?: DialogPrimitive.PortalProps;
    noShadow?: boolean;
    children: Snippet;
  } = $props();
</script>

<Dialog.Portal {...portalProps}>
  <Dialog.Overlay />
  <DialogPrimitive.Content
    bind:ref
    data-slot="dialog-content"
    data-color={color}
    class={cn(
      'gap-4 rounded neoretro-border neoretro-clr p-6 neoretro-animate sm:max-w-lg fixed top-[50%] left-[50%] z-50 grid max-h-[calc(100dvh-2rem)] w-full max-w-[calc(100%-2rem)] translate-[-50%] overflow-y-auto',
      noShadow ? '' : 'neoretro-shadow',
      className,
    )}
    {...restProps}
  >
    {@render children?.()}
  </DialogPrimitive.Content>
</Dialog.Portal>
