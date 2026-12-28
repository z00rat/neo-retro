<script lang="ts" generics="T = never">
  import { cn } from '#lib/utils.ts';
  import { Tooltip as TooltipPrimitive } from 'bits-ui';

  let {
    ref = $bindable(null),
    class: className,
    child,
    children,
    ...restProps
  }: TooltipPrimitive.TriggerProps<T> = $props();
</script>

<TooltipPrimitive.Trigger
  bind:ref
  data-slot="tooltip-trigger"
  class={cn('neoretro-focus', className)}
  {child}
  {children}
  {...restProps}
/>
