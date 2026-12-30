<script lang="ts">
  import { cn, type WithoutChild, type WithoutChildrenOrChild } from '#lib/utils.ts';
  import { AlertDialog as AlertDialogPrimitive } from 'bits-ui';
  import { getContext, type ComponentProps } from 'svelte';

  import AlertDialogOverlay from './alert-dialog-overlay.svelte';
  import AlertDialogPortal from './alert-dialog-portal.svelte';

  // Never add a `size` prop, including when syncing with upstream shadcn-svelte.
  let {
    ref = $bindable(null),
    class: className,
    noShadow = false,
    portalProps,
    ...restProps
  }: WithoutChild<Omit<AlertDialogPrimitive.ContentProps, 'restoreScrollDelay'>> & {
    portalProps?: WithoutChildrenOrChild<ComponentProps<typeof AlertDialogPortal>>;
    noShadow?: boolean;
  } = $props();

  const getColor = getContext<() => string>('alertDialogColor');
</script>

<AlertDialogPortal {...portalProps}>
  <AlertDialogOverlay />
  <AlertDialogPrimitive.Content
    bind:ref
    data-slot="alert-dialog-content"
    data-color={getColor()}
    class={cn(
      'gap-4 rounded neoretro-border neoretro-clr p-6 neoretro-animate sm:max-w-lg fixed inset-s-[50%] top-[50%] z-50 grid max-h-[calc(100dvh-2rem)] w-full max-w-[calc(100%-2rem)] translate-[-50%] overflow-y-auto',
      noShadow ? '' : 'neoretro-shadow',
      className,
    )}
    {...restProps}
  />
</AlertDialogPortal>
