<script lang="ts">
  import { Collapsible as CollapsiblePrimitive } from 'bits-ui';

  let { ref = $bindable(null), child, tabindex, ...restProps }: CollapsiblePrimitive.TriggerProps = $props();
</script>

<!-- Wrapped controls are the tab stop, so the wrapper is skipped. With `child`, the child is the trigger. -->
<CollapsiblePrimitive.Trigger
  bind:ref
  {child}
  tabindex={tabindex ?? (child ? undefined : -1)}
  data-slot="collapsible-trigger"
  {...restProps}
/>
