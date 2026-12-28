<script lang="ts">
  import { toggleVariants, type ToggleVariants } from '#lib/registry/ui/toggle/index.ts';
  import { cn } from '#lib/utils.ts';
  import { ToggleGroup as ToggleGroupPrimitive } from 'bits-ui';
  import { getContext } from 'svelte';

  let {
    ref = $bindable(null),
    value = $bindable(),
    class: className,
    size,
    ...restProps
  }: ToggleGroupPrimitive.ItemProps & ToggleVariants = $props();

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const getToggleGroup = getContext<() => any>('toggleGroup');
  let ctx = $derived(getToggleGroup());
</script>

<ToggleGroupPrimitive.Item
  bind:ref
  data-slot="toggle-group-item"
  data-size={ctx.size || size}
  data-pressable
  data-color={ctx.color}
  data-spacing={ctx.spacing}
  class={cn(
    'data-[state=on]:bg-clr data-[state=on]:text-on-clr data-[state=on]:selection:bg-on-clr data-[state=on]:selection:text-clr',
    toggleVariants({ size: ctx.size || size, noShadow: ctx.noShadow }),
    ctx.orientation === 'vertical' && 'w-full',
    className,
  )}
  {value}
  {...restProps}
/>
