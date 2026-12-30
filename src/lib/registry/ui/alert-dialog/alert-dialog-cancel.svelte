<script lang="ts">
  import { buttonVariants } from '#lib/registry/ui/button/index.ts';
  import { cn } from '#lib/utils.ts';
  import { AlertDialog as AlertDialogPrimitive } from 'bits-ui';
  import { getContext } from 'svelte';

  // Never add a `size` prop, including when syncing with upstream shadcn-svelte.
  let {
    ref = $bindable(null),
    class: className,
    type = 'button',
    onkeydown,
    ...restProps
  }: AlertDialogPrimitive.CancelProps = $props();

  const getColor = getContext<() => string>('alertDialogCancelColor');

  // bits-ui cancels the native click on Enter/Space, which would skip the consumer's `onclick`.
  function handleKeydown(event: KeyboardEvent & { currentTarget: EventTarget & HTMLButtonElement }) {
    onkeydown?.(event);
    if (event.defaultPrevented || (event.key !== 'Enter' && event.key !== ' ')) return;
    event.preventDefault();
    event.currentTarget.click();
  }
</script>

<AlertDialogPrimitive.Cancel
  bind:ref
  data-slot="alert-dialog-cancel"
  data-color={getColor()}
  class={cn(buttonVariants(), className)}
  data-pressable
  {type}
  onkeydown={handleKeydown}
  {...restProps}
/>
