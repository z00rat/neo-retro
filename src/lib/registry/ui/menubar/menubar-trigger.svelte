<script lang="ts">
  import { cn } from '#lib/utils.ts';
  import { Menubar as MenubarPrimitive } from 'bits-ui';
  import { getContext } from 'svelte';

  let { ref = $bindable(null), class: className, ...restProps }: MenubarPrimitive.TriggerProps = $props();

  const getColor = getContext<() => string>('menubarColor');
</script>

<MenubarPrimitive.Trigger
  bind:ref
  data-slot="menubar-trigger"
  data-highlighted-color={getColor()}
  class={cn(
    'neoretro-focus rounded neoretro-highlighted px-2 py-1 text-sm font-bold data-disabled:neoretro-disable flex cursor-pointer items-center outline-hidden select-none',
    className,
  )}
  {...restProps}
/>
