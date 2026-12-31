<script lang="ts">
  import { cn, type WithoutChildrenOrChild } from '#lib/utils.ts';
  import { RadioGroup as RadioGroupPrimitive } from 'bits-ui';
  import { getContext } from 'svelte';

  let {
    ref = $bindable(null),
    class: className,
    ...restProps
  }: WithoutChildrenOrChild<RadioGroupPrimitive.ItemProps> = $props();

  let getColor = getContext<() => string>('radioGroupColor');
</script>

<RadioGroupPrimitive.Item
  bind:ref
  data-slot="radio-group-item"
  data-color={getColor()}
  class={cn(
    'peer after:-inset-x-3 after:-inset-y-1 size-4 neoretro-border focus-visible:neoretro-focus disabled:neoretro-disable aria-invalid:border-red data-[state=checked]:bg-clr data-[state=checked]:text-on-clr data-[state=checked]:selection:bg-on-clr data-[state=checked]:selection:text-clr relative aspect-square cursor-pointer rounded-full bg-transparent after:absolute disabled:border-current',
    className,
  )}
  {...restProps}
/>
