<script lang="ts">
  import { cn, type Color } from '#lib/utils.ts';
  import { Tabs as TabsPrimitive } from 'bits-ui';
  import { setContext } from 'svelte';

  let {
    ref = $bindable(null),
    value = $bindable(''),
    class: className,
    activeColor,
    inactiveColor,
    ...restProps
  }: TabsPrimitive.RootProps & {
    activeColor: Color;
    inactiveColor: Color;
  } = $props();

  setContext('tabsState', {
    get activeColor() {
      return activeColor;
    },
    get inactiveColor() {
      return inactiveColor;
    },
    get activeValue() {
      return value;
    },
  });
</script>

<TabsPrimitive.Root bind:ref bind:value data-slot="tabs" class={cn('w-full', className)} {...restProps} />
