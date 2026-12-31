<script lang="ts">
  import { Collapsible as CollapsiblePrimitive } from 'bits-ui';

  const FOCUSABLE_DESCENDANT =
    'a[href], button, input, select, textarea, iframe, [contenteditable]:not([contenteditable="false"]), [tabindex]:not([tabindex="-1"])';

  let { ref = $bindable(null), child, tabindex, ...restProps }: CollapsiblePrimitive.TriggerProps = $props();

  let hasFocusableDescendant = $state(false);

  // Children can change after mount (for example a conditional control), so re-check on DOM changes.
  $effect(() => {
    const el = ref;
    if (!el) return;

    const update = () => {
      hasFocusableDescendant = el.querySelector(FOCUSABLE_DESCENDANT) != null;
    };
    update();

    const observer = new MutationObserver(update);
    observer.observe(el, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ['tabindex', 'contenteditable', 'href'],
    });
    return () => observer.disconnect();
  });
</script>

<!-- Wrapped controls are the tab stop, so the trigger is skipped. A trigger with no focusable child stays in the tab order. With `child`, the child is the trigger. -->
<CollapsiblePrimitive.Trigger
  bind:ref
  {child}
  tabindex={tabindex ?? (child || !hasFocusableDescendant ? undefined : -1)}
  data-slot="collapsible-trigger"
  {...restProps}
/>
