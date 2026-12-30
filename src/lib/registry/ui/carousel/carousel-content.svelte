<script lang="ts">
  import { cn, type WithElementRef } from '#lib/utils.ts';
  import emblaCarouselSvelte from 'embla-carousel-svelte';
  import { fromAction } from 'svelte/attachments';
  import type { HTMLAttributes } from 'svelte/elements';

  import { getEmblaContext } from './context.ts';

  let {
    ref = $bindable(null),
    class: className,
    children,
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLDivElement>> = $props();

  const emblaCtx = getEmblaContext('<Carousel.Content/>');
</script>

<div
  data-slot="carousel-content"
  class="w-full overflow-hidden"
  {@attach fromAction(emblaCarouselSvelte, () => ({
    options: {
      container: '[data-embla-container]',
      slides: '[data-embla-slide]',
      ...emblaCtx.options,
      axis: emblaCtx.orientation === 'horizontal' ? ('x' as const) : ('y' as const),
    },
    plugins: emblaCtx.plugins,
  }))}
  {...{ onemblaInit: emblaCtx.onInit }}
>
  <div
    bind:this={ref}
    class={cn(
      'flex flex-1',
      emblaCtx.orientation === 'horizontal'
        ? '-ml-4 touch-pan-y touch-pinch-zoom'
        : '-mt-4 touch-pan-x touch-pinch-zoom flex-col',
      className,
    )}
    data-embla-container=""
    {...restProps}
  >
    {@render children?.()}
  </div>
</div>
