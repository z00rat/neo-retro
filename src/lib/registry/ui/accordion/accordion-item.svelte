<script lang="ts">
  // Trigger and content use calc(var(--radius)-2px): the inner corner of the 2px border. Intentional.
  import { cn } from '#lib/utils.ts';
  import { Accordion as AccordionPrimitive } from 'bits-ui';

  let { ref = $bindable(null), class: className, ...restProps }: AccordionPrimitive.ItemProps = $props();
</script>

<AccordionPrimitive.Item
  bind:ref
  data-slot="accordion-item"
  class={cn(
    'group neoretro-shadow neoretro-border first:rounded-t last:rounded-b not-first:-mt-0.5 relative rounded-none',
    className,
  )}
  {...restProps}
/>
