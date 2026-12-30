<script lang="ts">
  import { Dialog as DialogPrimitive } from 'bits-ui';

  let { ref = $bindable(null), type = 'button', onkeydown, ...restProps }: DialogPrimitive.CloseProps = $props();

  // bits-ui cancels the native click on Enter/Space, which would skip the consumer's `onclick`.
  function handleKeydown(event: KeyboardEvent & { currentTarget: EventTarget & HTMLButtonElement }) {
    onkeydown?.(event);
    if (event.defaultPrevented || (event.key !== 'Enter' && event.key !== ' ')) return;
    event.preventDefault();
    event.currentTarget.click();
  }
</script>

<DialogPrimitive.Close bind:ref data-slot="dialog-close" {type} onkeydown={handleKeydown} {...restProps} />
