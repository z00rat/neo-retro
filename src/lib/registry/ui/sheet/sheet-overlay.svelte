<script lang="ts">
  import { cn } from '#lib/utils.ts';
  import { Dialog as SheetPrimitive } from 'bits-ui';

  // Intentional exception to the no-opacity rule: the overlay is a see-through, blurred backdrop (`neoretro-overlay`).
  let { ref = $bindable(null), class: className, ...restProps }: SheetPrimitive.OverlayProps = $props();
</script>

<SheetPrimitive.Overlay bind:ref data-slot="sheet-overlay" class={cn('neoretro-overlay', className)} {...restProps} />
