<script lang="ts">
  import ArrowDownIcon from '@lucide/svelte/icons/arrow-down';
  import ArrowRightIcon from '@lucide/svelte/icons/arrow-right';
  import { Button, type Props } from '#lib/registry/ui/button/index.ts';
  import { cn, type Color } from '#lib/utils.ts';
  import type { WithoutChildren } from 'bits-ui';
  import { getContext } from 'svelte';

  import { getEmblaContext } from './context.ts';

  let {
    ref = $bindable(null),
    size = 'icon',
    class: className,
    ...restProps
  }: Omit<WithoutChildren<Props>, 'color'> = $props();

  const emblaCtx = getEmblaContext('<Carousel.Next/>');
  const getColor = getContext<() => Color>('carouselColor');
</script>

<Button
  data-slot="carousel-next"
  color={getColor()}
  {size}
  disabled={!emblaCtx.canScrollNext}
  onclick={emblaCtx.scrollNext}
  bind:ref
  class={cn('shrink-0', className)}
  {...restProps}
>
  {#if emblaCtx.orientation === 'horizontal'}
    <ArrowRightIcon class="size-4" />
  {:else}
    <ArrowDownIcon class="size-4" />
  {/if}
  <span class="sr-only">Next slide</span>
</Button>
