<script lang="ts">
  import { buttonVariants } from '#lib/registry/ui/button/index.ts';
  import { cn, type Color } from '#lib/utils.ts';
  import { Dialog as SheetPrimitive } from 'bits-ui';

  let {
    ref = $bindable(null),
    class: className,
    color,
    type = 'button',
    onkeydown,
    ...restProps
  }: SheetPrimitive.CloseProps & {
    color?: Color;
  } = $props();

  // bits-ui cancels the native click on Enter/Space, which would skip the consumer's `onclick`.
  function handleKeydown(event: KeyboardEvent & { currentTarget: EventTarget & HTMLButtonElement }) {
    onkeydown?.(event);
    if (event.defaultPrevented || (event.key !== 'Enter' && event.key !== ' ')) return;
    event.preventDefault();
    event.currentTarget.click();
  }
</script>

<SheetPrimitive.Close
  bind:ref
  data-slot="sheet-close"
  data-pressable
  data-color={color}
  class={cn(buttonVariants(), 'neoretro-clr', className)}
  {type}
  onkeydown={handleKeydown}
  {...restProps}
/>
