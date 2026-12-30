<script lang="ts">
  import { LinkPreview as HoverCardPrimitive } from 'bits-ui';

  let { open = $bindable(false), ...restProps }: Omit<HoverCardPrimitive.RootProps, 'ignoreNonKeyboardFocus'> =
    $props();
</script>

<HoverCardPrimitive.Root bind:open {...restProps} />
