<script lang="ts">
  import type { ToggleVariants } from '#lib/registry/ui/toggle/index.ts';
  import { cn, type Color } from '#lib/utils.ts';
  import { ToggleGroup as ToggleGroupPrimitive } from 'bits-ui';
  import { setContext } from 'svelte';

  let {
    ref = $bindable(null),
    value = $bindable(),
    class: className,
    color,
    size = 'default',
    orientation = 'horizontal',
    noShadow,
    spacing = 0,
    ...restProps
  }: ToggleGroupPrimitive.RootProps &
    ToggleVariants & {
      color: Color;
      orientation?: 'horizontal' | 'vertical';
      noShadow?: boolean;
      spacing?: number;
    } = $props();

  setContext('toggleGroup', () => ({
    size,
    noShadow: noShadow ?? false,
    color,
    orientation,
    spacing,
  }));
</script>

<ToggleGroupPrimitive.Root
  bind:value={value as never}
  bind:ref
  {orientation}
  data-slot="toggle-group"
  data-size={size}
  data-spacing={spacing}
  style={spacing > 0 ? `gap: ${spacing * 0.25}rem` : undefined}
  class={cn(
    'rounded flex w-fit items-center *:relative *:focus-visible:z-20',
    spacing > 0
      ? orientation === 'vertical'
        ? 'flex-col'
        : ''
      : orientation === 'horizontal'
        ? '[&>*:not(:first-child)]:-ml-0.5 [&>*:not(:first-child)]:rounded-s-none [&>*:not(:last-child)]:rounded-e-none'
        : '[&>*:not(:first-child)]:-mt-0.5 flex-col [&>*:not(:first-child)]:rounded-t-none [&>*:not(:last-child)]:rounded-b-none',
    className,
  )}
  {...restProps}
/>
