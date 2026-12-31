<script lang="ts">
  import { Popover as PopoverPrimitive } from 'bits-ui';

  let { ref = $bindable(null), onkeydown, ...restProps }: PopoverPrimitive.CloseProps = $props();

  // bits-ui cancels the native click on Enter/Space, which would skip the consumer's `onclick`.
  function handleKeydown(event: KeyboardEvent & { currentTarget: EventTarget & HTMLButtonElement }) {
    onkeydown?.(event);
    if (event.defaultPrevented || (event.key !== 'Enter' && event.key !== ' ')) return;
    event.preventDefault();
    event.currentTarget.click();
  }
</script>

<PopoverPrimitive.Close bind:ref data-slot="popover-close" onkeydown={handleKeydown} {...restProps} />
