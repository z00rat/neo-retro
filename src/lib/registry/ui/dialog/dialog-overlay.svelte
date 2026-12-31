<script lang="ts">
  import { cn } from '#lib/utils.ts';
  import { Dialog as DialogPrimitive } from 'bits-ui';

  // Intentional exception to the no-opacity rule: the overlay is a see-through, blurred backdrop (`neoretro-overlay`).
  let { ref = $bindable(null), class: className, ...restProps }: DialogPrimitive.OverlayProps = $props();
</script>

<DialogPrimitive.Overlay bind:ref data-slot="dialog-overlay" class={cn('neoretro-overlay', className)} {...restProps} />
