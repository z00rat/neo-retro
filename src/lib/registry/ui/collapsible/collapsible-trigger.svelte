<script lang="ts">
  import { Collapsible as CollapsiblePrimitive } from 'bits-ui';

  const FOCUSABLE_DESCENDANT =
    'a[href], button, input, select, textarea, iframe, [contenteditable]:not([contenteditable="false"]), [tabindex]:not([tabindex="-1"])';

  let { ref = $bindable(null), child, tabindex, ...restProps }: CollapsiblePrimitive.TriggerProps = $props();

  const hasFocusableDescendant = $derived(ref?.querySelector(FOCUSABLE_DESCENDANT) != null);
</script>

<!-- Wrapped controls are the tab stop, so the trigger is skipped. A trigger with no focusable child stays in the tab order. With `child`, the child is the trigger. -->
<CollapsiblePrimitive.Trigger
  bind:ref
  {child}
  tabindex={tabindex ?? (child || !hasFocusableDescendant ? undefined : -1)}
  data-slot="collapsible-trigger"
  {...restProps}
/>
