<script lang="ts">
  import { cn } from '#lib/utils.ts';
  import { Label as LabelPrimitive } from 'bits-ui';

  let { ref = $bindable(null), class: className, ...restProps }: LabelPrimitive.RootProps = $props();
</script>

<LabelPrimitive.Root
  bind:ref
  data-slot="label"
  class={cn(
    'text-sm font-medium peer-disabled:neoretro-disable leading-none',
    (restProps.for || restProps.onclick) && 'cursor-pointer',
    className,
  )}
  {...restProps}
/>
