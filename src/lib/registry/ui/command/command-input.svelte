<script lang="ts">
  import SearchIcon from '@lucide/svelte/icons/search';
  import { cn } from '#lib/utils.ts';
  import { Command as CommandPrimitive } from 'bits-ui';
  import { getContext } from 'svelte';

  let {
    ref = $bindable(null),
    class: className,
    value = $bindable(''),
    ...restProps
  }: CommandPrimitive.InputProps = $props();
  const getColor = getContext<() => string>('commandColor');
</script>

<div class="gap-2 px-4 h-10 flex shrink-0 items-center" data-slot="command-input-wrapper">
  <SearchIcon class="size-4 shrink-0" />
  <CommandPrimitive.Input
    data-slot="command-input"
    data-color={getColor()}
    class={cn(
      'rounded neoretro-clr disabled:neoretro-disable flex size-full border-none outline-none placeholder:text-current/50',
      className,
    )}
    bind:ref
    {...restProps}
    bind:value
  />
</div>
