<script lang="ts">
  import { cn, type WithElementRef } from '#lib/utils.ts';
  import type { HTMLAttributes } from 'svelte/elements';

  let {
    ref = $bindable(null),
    class: className,
    children,
    ...props
  }: WithElementRef<HTMLAttributes<HTMLDivElement>> = $props();
</script>

<div
  bind:this={ref}
  data-slot="input-group"
  role="group"
  class={cn(
    'group/input-group h-10 neoretro-shadow rounded neoretro-border bg-background text-foreground relative flex w-full items-center transition-[color,box-shadow] outline-none has-[>textarea]:h-auto',
    // Variants based on alignment.
    'has-[>[data-align=inline-start]]:[&>input]:ps-2',
    'has-[>[data-align=inline-end]]:[&>input]:pe-2',
    'has-[>[data-align=block-start]]:[&>input]:pb-3 has-[>[data-align=block-start]]:h-auto has-[>[data-align=block-start]]:flex-col',
    'has-[>[data-align=block-end]]:[&>input]:pt-3 has-[>[data-align=block-end]]:h-auto has-[>[data-align=block-end]]:flex-col',
    'has-[>[data-align=inline-start]]:[&>textarea]:ps-2',
    'has-[>[data-align=inline-end]]:[&>textarea]:pe-2',
    // Error state.
    'has-[[data-slot][aria-invalid=true]]:border-red',
    // Disabled control: the whole box looks disabled, not just the inner field.
    'has-[[data-slot=input-group-control]:disabled]:neoretro-disable',
    // Focus ring is drawn on the box, not the inner control.
    'has-[[data-slot=input-group-control]:focus-visible]:outline-ring has-[[data-slot=input-group-control]:focus-visible]:z-10 has-[[data-slot=input-group-control]:focus-visible]:outline-4 has-[[data-slot=input-group-control]:focus-visible]:outline-offset-2 has-[[data-slot=input-group-control]:focus-visible]:outline-solid',
    className,
  )}
  {...props}
>
  {@render children?.()}
</div>
