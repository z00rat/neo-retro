<script lang="ts">
  import GripVerticalIcon from '@lucide/svelte/icons/grip-vertical';
  import { cn, type WithoutChildrenOrChild } from '#lib/utils.ts';
  import * as ResizablePrimitive from 'paneforge';

  let {
    ref = $bindable(null),
    class: className,
    withHandle = false,
    ...restProps
  }: WithoutChildrenOrChild<ResizablePrimitive.PaneResizerProps> & {
    withHandle?: boolean;
  } = $props();
</script>

<ResizablePrimitive.PaneResizer
  bind:ref
  data-slot="resizable-handle"
  class={cn(
    'neoretro-focus neoretro-border after:inset-y-0 after:w-1 data-[direction=vertical]:after:left-0 data-[direction=vertical]:after:h-1 data-[direction=vertical]:after:translate-x-0 before:inset-y-0 before:w-3 data-[direction=vertical]:before:left-0 data-[direction=vertical]:before:h-3 data-[direction=vertical]:before:translate-x-0 relative flex w-px items-center justify-center border before:absolute before:left-1/2 before:-translate-x-1/2 after:absolute after:left-1/2 after:-translate-x-1/2 data-[direction=vertical]:h-px data-[direction=vertical]:w-full data-[direction=vertical]:before:w-full data-[direction=vertical]:before:-translate-y-1/2 data-[direction=vertical]:after:w-full data-[direction=vertical]:after:-translate-y-1/2 [&[data-direction=vertical]>div]:rotate-90',
    className,
  )}
  {...restProps}
>
  {#if withHandle}
    <div class="h-4 w-3 neoretro-border bg-border z-10 flex shrink-0 items-center justify-center">
      <GripVerticalIcon class="size-2.5 text-white" />
    </div>
  {/if}
</ResizablePrimitive.PaneResizer>
