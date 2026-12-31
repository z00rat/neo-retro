<script lang="ts">
  import CircleCheckIcon from '@lucide/svelte/icons/circle-check';
  import InfoIcon from '@lucide/svelte/icons/info';
  import Loader2Icon from '@lucide/svelte/icons/loader-2';
  import OctagonXIcon from '@lucide/svelte/icons/octagon-x';
  import TriangleAlertIcon from '@lucide/svelte/icons/triangle-alert';
  import { cn, type Color } from '#lib/utils.ts';
  import { mode } from 'mode-watcher';
  import { Toaster as Sonner, type ToasterProps as SonnerProps } from 'svelte-sonner';

  let { color, class: className, toastOptions, ...restProps }: SonnerProps & { color?: Color } = $props();
  const toastStyle = $derived(
    `--normal-bg: ${color ? 'var(--clr)' : 'var(--color-background)'}; --normal-text: ${color ? 'var(--on-clr)' : 'var(--color-foreground)'}; --normal-border: var(--color-border); --border-radius: 4px;`,
  );

  // svelte-sonner's own CSS is unlayered, so overriding it needs `!`.
  const neoretroClasses: Record<string, string> = {
    toast:
      'neoretro-border! neoretro-shadow! focus-visible:outline-ring! focus-visible:outline-4! focus-visible:outline-offset-2! focus-visible:outline-solid! font-sans',
    title: 'text-lg font-bold!',
    description: '!text-[var(--normal-text)] text-sm leading-snug',
    actionButton: 'neoretro-border! rounded text-sm! font-bold!',
    cancelButton: 'neoretro-border! rounded text-sm! font-bold! bg-(--normal-bg)! text-(--normal-text)!',
    closeButton: 'neoretro-border! rounded! text-(--normal-text)!',
  };

  // Caller classes are merged into the Neo-Retro classes per key, so they add to the defaults instead of replacing them.
  const classes = $derived.by(() => {
    const callerClasses = (toastOptions?.classes ?? {}) as Record<string, string | undefined>;
    const merged: Record<string, string | undefined> = { ...callerClasses };
    for (const [key, value] of Object.entries(neoretroClasses)) {
      merged[key] = cn(value, callerClasses[key]);
    }
    return merged;
  });
</script>

<Sonner
  theme={mode.current}
  class={cn('toaster group', className)}
  data-color={color}
  style={toastStyle}
  toastOptions={{ ...toastOptions, classes }}
  {...restProps}
>
  {#snippet loadingIcon()}
    <Loader2Icon class="size-4 animate-spin" />
  {/snippet}
  {#snippet successIcon()}
    <CircleCheckIcon class="size-4" />
  {/snippet}
  {#snippet errorIcon()}
    <OctagonXIcon class="size-4" />
  {/snippet}
  {#snippet infoIcon()}
    <InfoIcon class="size-4" />
  {/snippet}
  {#snippet warningIcon()}
    <TriangleAlertIcon class="size-4" />
  {/snippet}
</Sonner>
